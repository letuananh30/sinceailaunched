import { Marked, type Tokens } from "marked";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

import categoriesSource from "../../content/categories.yml?raw";
import tagsSource from "../../content/tags.yml?raw";
import { type Locale, locales, localize, siteUrl, t } from "#lib/i18n.js";
import { cleanHtml, findViolations, linkProblem } from "#lib/server/sanitize.js";
import type { CategoryNode, ListItem, PostTranslation, Source, TocEntry } from "#lib/types.js";

/* ---------- Schemas: a broken content file fails the build with a readable message ---------- */

export const labelSchema = z.object({ vi: z.string().min(1), en: z.string().min(1) });
const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase ASCII words joined by '-'");

type RawCategory = { id: string; slug: string; label: Record<Locale, string>; children?: RawCategory[] };
const categorySchema: z.ZodType<RawCategory> = z.lazy(() =>
    z.object({
        id: slugSchema,
        slug: slugSchema,
        label: labelSchema,
        children: z.array(categorySchema).optional(),
    }),
);
const tagSchema = z.object({ id: slugSchema, label: labelSchema });

/** Editors write empty optional fields as "" or null; treat both as absent. */
export const optional = <T extends z.ZodType>(schema: T) =>
    z.preprocess((v) => (v === "" || v === null ? undefined : v), schema.optional());

export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD");

const sourceSchema = z.object({
    title: z.string().min(1),
    publisher: z.string().min(1),
    url: z
        .string()
        .regex(/^https:\/\/[^\s]+$/, "source url must start with https://")
        .superRefine((url, ctx) => {
            const problem = linkProblem(url);
            if (problem) ctx.addIssue({ code: "custom", message: `source url: ${problem}` });
        }),
});

/** Fields shared by every language file of a post; they must be identical across files. */
const sharedSchema = z.object({
    key: slugSchema,
    category: z.string(),
    tags: z.preprocess((v) => v ?? [], z.array(z.string())),
    date: isoDate,
    updated: optional(isoDate),
    featured: z.preprocess((v) => v ?? false, z.boolean()),
    featuredOrder: optional(z.number().int()),
    draft: z.preprocess((v) => v ?? false, z.boolean()),
    author: optional(z.string()),
    sources: z.preprocess((v) => v ?? [], z.array(sourceSchema)),
});
const SHARED_FIELDS = Object.keys(sharedSchema.shape) as (keyof z.infer<typeof sharedSchema>)[];

/** A language file with an empty title is an untranslated placeholder. */
const translationSchema = z.object({
    title: z.string().min(5),
    slug: slugSchema,
    summary: z.string().min(40, "summary is too short (min 40)").max(200, "summary is too long (max 200)"),
    takeaways: z.preprocess((v) => v ?? [], z.array(z.string().min(1)).max(3, "at most 3 takeaways")),
});

const MAX_CATEGORY_DEPTH = 3;

export const fail = (file: string, message: string): never => {
    throw new Error(`[content] ${file}: ${message}`);
};

export const parseWith = <T>(schema: z.ZodType<T>, value: unknown, file: string): T => {
    const result = schema.safeParse(value);
    if (!result.success) {
        fail(file, result.error.issues.map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`).join("; "));
    }
    return result.data as T;
};

/* ---------- Categories ---------- */

const categoryTree: CategoryNode[] = [];
const categoryById = new Map<string, CategoryNode>();

const buildCategories = (raws: RawCategory[], parent: CategoryNode | null, into: CategoryNode[]) => {
    for (const raw of raws) {
        const depth = parent ? parent.depth + 1 : 1;
        if (depth > MAX_CATEGORY_DEPTH) fail("categories.yml", `'${raw.id}' is deeper than ${MAX_CATEGORY_DEPTH} levels`);
        if (categoryById.has(raw.id)) fail("categories.yml", `duplicate category id '${raw.id}'`);
        const node: CategoryNode = {
            id: raw.id,
            label: raw.label,
            depth,
            path: parent ? `${parent.path}/${raw.slug}` : raw.slug,
            ancestors: parent ? [...parent.ancestors, parent.id] : [],
            children: [],
        };
        categoryById.set(node.id, node);
        into.push(node);
        if (raw.children) buildCategories(raw.children, node, node.children);
    }
};
buildCategories(parseWith(z.array(categorySchema), parseYaml(categoriesSource), "categories.yml"), null, categoryTree);

/* ---------- Tags ---------- */

const tags = parseWith(z.array(tagSchema), parseYaml(tagsSource), "tags.yml");
const tagById = new Map(tags.map((tag) => [tag.id, tag]));
for (const tag of tags) {
    if (categoryById.has(tag.id)) fail("tags.yml", `tag '${tag.id}' reuses a category id; pick a different name`);
}

/* ---------- Markdown ---------- */

const AD_MARKER = "<!--ad-slot-->";
const AD_AFTER_PARAGRAPH = 3;

const headingId = (text: string) =>
    text
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const escapeHtml = (text: string) =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** "[2]" in the body points at the second entry of the post's sources, so a claim shows where it can be checked. */
const citations = (sourceCount: number, file: string) => ({
    name: "citation",
    level: "inline" as const,
    start: (src: string) => /\[\d/.exec(src)?.index,
    tokenizer(src: string) {
        // Not a Markdown link: "[2](url)", "[2][ref]" and "[2]: url" stay as they are
        const match = /^\[(\d{1,2})\](?![([:])/.exec(src);
        if (!match) return undefined;
        const n = Number(match[1]);
        if (n < 1 || n > sourceCount) {
            fail(file, `citation [${n}] has no matching entry in sources (the post lists ${sourceCount})`);
        }
        return { type: "citation", raw: match[0], n };
    },
    renderer: (token: Tokens.Generic) => `<sup><a href="#source-${token.n}">[${token.n}]</a></sup>`,
});

/** Images saved next to a post (Obsidian: "Same folder as current file"); Vite copies each into the build. */
const POST_IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "avif"];
const postImages: Record<string, string> = import.meta.glob(
    "/src/content/posts/*/*.{png,jpg,jpeg,gif,webp,avif,PNG,JPG,JPEG,GIF,WEBP,AVIF}",
    { query: "?url", import: "default", eager: true },
);

/** A relative image path ("chart.png", "./chart.png") names a file in the post's own folder. */
const resolvePostImage = (href: string, key: string, file: string): string => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) return href;
    let name: string;
    try {
        name = decodeURIComponent(href).replace(/^\.\//, "");
    } catch {
        return fail(file, `image path '${href}' is not valid`);
    }
    if (/[\\/]/.test(name)) return fail(file, `image '${name}' must sit in the post's own folder, posts/${key}/`);
    const ext = name.split(".").pop()!.toLowerCase();
    if (!POST_IMAGE_EXTENSIONS.includes(ext)) {
        return fail(file, `image '${name}': only ${POST_IMAGE_EXTENSIONS.join(", ")} images can be used`);
    }
    return postImages[`/src/content/posts/${key}/${name}`] ?? fail(file, `image '${name}' not found in posts/${key}/`);
};

/** Obsidian's own embed syntax; the site only understands Markdown images. Code is left out of the check. */
const hasWikiEmbed = (source: string) =>
    /!\[\[[^\]\n]+\]\]/.test(source.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, ""));

const renderMarkdown = (source: string, file: string, key: string, lang: Locale, sourceCount: number) => {
    if (hasWikiEmbed(source)) {
        fail(
            file,
            "![[...]] is Obsidian's own image syntax: turn off Settings → Files and links → Use [[Wikilinks]], then insert the image again",
        );
    }
    const toc: TocEntry[] = [];
    let paragraphs = 0;
    const marked = new Marked({
        extensions: [citations(sourceCount, file)],
        walkTokens(token) {
            if (token.type === "image") token.href = resolvePostImage(token.href, key, file);
        },
        renderer: {
            // A ```prompt block is text to paste into a chatbot: boxed and labelled, never styled as a quote.
            // /js/article.js adds the Copy button.
            code(token: Tokens.Code) {
                if (token.lang !== "prompt") return false;
                return `<figure><figcaption>${escapeHtml(t(lang, "prompt"))}</figcaption><pre><code class="language-prompt">${escapeHtml(token.text)}</code></pre></figure>\n`;
            },
            heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
                const html = this.parser.parseInline(token.tokens);
                const id = headingId(token.text);
                if (token.depth === 2 || token.depth === 3) toc.push({ id, text: token.text, depth: token.depth });
                return `<h${token.depth} id="${id}">${html}</h${token.depth}>\n`;
            },
            paragraph(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Paragraph) {
                paragraphs += 1;
                const html = `<p>${this.parser.parseInline(token.tokens)}</p>\n`;
                return paragraphs === AD_AFTER_PARAGRAPH ? html + AD_MARKER : html;
            },
        },
    });
    const html = marked.parse(source, { async: false }) as string;
    const violations = findViolations(html.replace(AD_MARKER, ""));
    if (violations.length) fail(file, `unsafe HTML in the body: ${violations.join("; ")}`);
    const [before, after = ""] = html.split(AD_MARKER);
    return { bodyBefore: cleanHtml(before), bodyAfter: cleanHtml(after), toc };
};

/**
 * The body as readers download it (/posts/<slug>.md): post images, site links and links within the page become
 * full URLs, so the file still works away from the site. Citations stay "[n]", matching the numbered sources at
 * the end of the file.
 */
const portableMarkdown = (source: string, key: string, file: string, sourceCount: number, pageUrl: string) => {
    const marked = new Marked({ extensions: [citations(sourceCount, file)] });
    const swaps = new Map<string, string>();
    marked.walkTokens(marked.lexer(source), (token) => {
        if (token.type !== "image" && token.type !== "link") return;
        const typed = /\]\(\s*<?([^\s)>]+)/.exec(token.raw)?.[1];
        if (!typed) return;
        const url =
            token.type === "image" ? resolvePostImage(typed, key, file) : typed.startsWith("#") ? `${pageUrl}${typed}` : typed;
        if (url.startsWith("/")) swaps.set(token.raw, token.raw.replace(typed, `${siteUrl}${url}`));
    });
    let out = source;
    for (const [raw, absolute] of swaps) out = out.split(raw).join(absolute);
    return out;
};

/** Words per minute; Vietnamese syllables are space-separated, so a word count works for both languages. */
const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));

const splitFrontmatter = (raw: string, file: string) => {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
    if (!match) fail(file, "missing '---' frontmatter block");
    return { data: parseYaml(match![1]) as unknown, body: match![2] };
};

/* ---------- Posts ---------- */

export type Post = {
    key: string;
    categoryId: string;
    tagIds: string[];
    date: string;
    updated?: string;
    featured: boolean;
    featuredOrder?: number;
    author?: string;
    sources: Source[];
    translations: Partial<Record<Locale, PostTranslation>>;
};

/** Each post is a folder holding index.vi.md and/or index.en.md. */
const postFiles = import.meta.glob("/src/content/posts/*/index.*.md", { query: "?raw", import: "default", eager: true });

export const postUrl = (lang: Locale, slug: string) => localize(lang, `/posts/${slug}/`);
export const categoryUrl = (lang: Locale, node: CategoryNode) => localize(lang, `/category/${node.path}/`);
export const tagUrl = (lang: Locale, tagId: string) => localize(lang, `/tags/${tagId}/`);

const posts: Post[] = [];
const slugsSeen = new Map<string, string>();

const filesByKey = new Map<string, Map<Locale, string>>();
for (const [path, raw] of Object.entries(postFiles)) {
    const [, key, name] = /\/posts\/([^/]+)\/(index\.[^/]+\.md)$/.exec(path)!;
    const lang = name.split(".")[1];
    if (!(locales as readonly string[]).includes(lang)) fail(`posts/${key}/${name}`, `unknown language '${lang}'`);
    if (!filesByKey.has(key)) filesByKey.set(key, new Map());
    filesByKey.get(key)!.set(lang as Locale, raw as string);
}

for (const [key, files] of filesByKey) {
    let shared: z.infer<typeof sharedSchema> | undefined;
    let sharedFrom = "";
    const translations: Post["translations"] = {};

    for (const lang of locales) {
        const raw = files.get(lang);
        if (raw === undefined) continue;
        const file = `posts/${key}/index.${lang}.md`;
        const { data, body } = splitFrontmatter(raw, file);
        const fm = (data ?? {}) as Record<string, unknown>;

        const own = parseWith(sharedSchema, fm, file);
        if (own.key !== key) fail(file, `key '${own.key}' must match the folder name '${key}'`);
        if (!shared) {
            shared = own;
            sharedFrom = file;
        } else {
            for (const field of SHARED_FIELDS) {
                if (JSON.stringify(own[field]) !== JSON.stringify(shared[field])) {
                    fail(file, `'${field}' differs from ${sharedFrom}; shared fields must be the same in every language`);
                }
            }
        }

        // An empty title marks a language that is not written yet.
        if (typeof fm.title !== "string" || fm.title.trim() === "") continue;
        const tr = parseWith(translationSchema, fm, file);
        const seenIn = slugsSeen.get(`${lang}:${tr.slug}`);
        if (seenIn) fail(file, `slug '${tr.slug}' is already used by ${seenIn}`);
        slugsSeen.set(`${lang}:${tr.slug}`, file);
        translations[lang] = {
            lang,
            slug: tr.slug,
            title: tr.title,
            summary: tr.summary,
            url: postUrl(lang, tr.slug),
            readingMinutes: readingMinutes(body),
            takeaways: tr.takeaways,
            ...renderMarkdown(body, file, key, lang, own.sources.length),
            markdown: portableMarkdown(body, key, file, own.sources.length, postUrl(lang, tr.slug)),
        };
    }

    const meta = shared!;
    if (meta.draft) continue;
    const file = sharedFrom;
    if (!categoryById.has(meta.category)) fail(file, `unknown category '${meta.category}' (see categories.yml)`);
    for (const tag of meta.tags) if (!tagById.has(tag)) fail(file, `unknown tag '${tag}' (see tags.yml)`);
    if (Object.keys(translations).length === 0) fail(`posts/${key}`, "needs a title in at least one language");

    posts.push({
        key,
        categoryId: meta.category,
        tagIds: meta.tags,
        date: meta.date,
        updated: meta.updated,
        featured: meta.featured,
        featuredOrder: meta.featuredOrder,
        author: meta.author,
        sources: meta.sources,
        translations,
    });
}

posts.sort((a, b) => b.date.localeCompare(a.date));

/* ---------- Queries used by routes ---------- */

export const getCategoryTree = () => categoryTree;
export const getCategory = (id: string) => categoryById.get(id);
export const findCategoryByPath = (path: string) => [...categoryById.values()].find((node) => node.path === path);
export const getTag = (id: string) => tagById.get(id);
export const getAllCategories = () => [...categoryById.values()];
export const getAllTags = () => tags;
export const getAllPosts = () => posts;

/** The category chain from the top level down to the given node. */
export const categoryTrail = (id: string) => {
    const node = categoryById.get(id);
    if (!node) return [];
    return [...node.ancestors.map((a) => categoryById.get(a)!), node];
};

/**
 * Category and tag pages are built even when empty, so links never break, but an empty one is kept
 * out of search: noindex on the page and no sitemap entry. Both read these, so they cannot disagree.
 */
export const categoryHasPosts = (id: string) =>
    posts.some((post) => categoryTrail(post.categoryId).some((node) => node.id === id));
export const tagHasPosts = (id: string) => posts.some((post) => post.tagIds.includes(id));

/** Content in the page language when it exists, otherwise the other language with a badge. */
export const toListItem = (post: Post, lang: Locale): ListItem => {
    const own = post.translations[lang];
    const shown = own ?? Object.values(post.translations)[0]!;
    const category = categoryById.get(post.categoryId)!;
    const top = category.ancestors.length ? categoryById.get(category.ancestors[0]) : undefined;
    return {
        key: post.key,
        contentLang: shown.lang,
        title: shown.title,
        summary: shown.summary,
        url: shown.url,
        date: post.date,
        readingMinutes: shown.readingMinutes,
        takeaways: shown.takeaways,
        category: {
            id: category.id,
            label: category.label[lang],
            topLabel: top?.label[lang],
            url: categoryUrl(lang, category),
        },
        categoryPath: [...category.ancestors, category.id],
        tagIds: post.tagIds,
    };
};

export const findPostBySlug = (lang: Locale, slug: string) =>
    posts.find((post) => post.translations[lang]?.slug === slug);

/** Posts the reader can read in the page language come first, then the closest in topic. */
export const relatedPosts = (post: Post, lang: Locale, limit = 4) => {
    const readable = (other: Post) => (other.translations[lang] ? 1 : 0);
    const sameBranch = (other: Post) => {
        const a = categoryById.get(post.categoryId)!;
        const b = categoryById.get(other.categoryId)!;
        const topA = a.ancestors[0] ?? a.id;
        const topB = b.ancestors[0] ?? b.id;
        return topA === topB;
    };
    const score = (other: Post) =>
        (other.categoryId === post.categoryId ? 3 : sameBranch(other) ? 1 : 0) +
        other.tagIds.filter((t) => post.tagIds.includes(t)).length;
    return posts
        .filter((other) => other.key !== post.key)
        .map((other) => ({ other, s: score(other) }))
        .filter(({ s }) => s > 0)
        .sort((x, y) => readable(y.other) - readable(x.other) || y.s - x.s || y.other.date.localeCompare(x.other.date))
        .slice(0, limit)
        .map(({ other }) => toListItem(other, lang));
};

/** Every URL a page exists at, per language, for hreflang and the sitemap. */
export const postAlternates = (post: Post) =>
    Object.fromEntries(Object.values(post.translations).map((tr) => [tr.lang, tr.url])) as Partial<
        Record<Locale, string>
    >;
