import { error } from "@sveltejs/kit";

import type { EntryGenerator, PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, siteUrl, t } from "#lib/i18n.js";
import {
    categoryTrail,
    categoryUrl,
    findPostBySlug,
    getAllPosts,
    getTag,
    postAlternates,
    relatedPosts,
    tagUrl,
} from "#lib/server/content.js";

/** Every published translation is built even if no page links to it (vite.config.ts relies on this). */
export const entries: EntryGenerator = () =>
    getAllPosts().flatMap((post) =>
        Object.values(post.translations).map((tr) => ({
            slug: tr.slug,
            ...(tr.lang === defaultLocale ? {} : { lang: tr.lang }),
        })),
    );

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const post = findPostBySlug(lang, params.slug);
    if (!post) error(404, "Post not found");
    const tr = post.translations[lang]!;
    const trail = categoryTrail(post.categoryId);
    const organization = { "@type": "Organization", name: "Since AI Launched", url: siteUrl };

    return {
        post: {
            title: tr.title,
            summary: tr.summary,
            bodyBefore: tr.bodyBefore,
            bodyAfter: tr.bodyAfter,
            toc: tr.toc,
            readingMinutes: tr.readingMinutes,
            date: post.date,
            updated: post.updated,
            author: post.author,
            sources: post.sources,
            takeaways: tr.takeaways,
            // The same post as one Markdown file, built by ../[slug].md/+server.ts
            markdown: { url: tr.url.replace(/\/$/, ".md"), file: `${tr.slug}.md` },
        },
        postKey: post.key,
        topCategory: trail[0].id,
        ogImage: `/og/${post.key}/${lang}.png`,
        tags: post.tagIds.map((id) => ({ id, label: getTag(id)!.label[lang], url: tagUrl(lang, id) })),
        breadcrumbs: [
            { label: t(lang, "home"), url: localize(lang, "/") },
            ...trail.map((node) => ({ label: node.label[lang], url: categoryUrl(lang, node) })),
            { label: tr.title, url: tr.url },
        ],
        readNext: relatedPosts(post, lang, 3),
        alternates: postAlternates(post),
        jsonLd: {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: tr.title,
            description: tr.summary,
            inLanguage: lang,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            mainEntityOfPage: `${siteUrl}${tr.url}`,
            image: `${siteUrl}/og/${post.key}/${lang}.png`,
            publisher: organization,
            author: post.author ? { "@type": "Person", name: post.author } : organization,
            ...(post.sources.length ? { citation: post.sources.map((source) => source.url) } : {}),
            license: "https://creativecommons.org/licenses/by-nd/4.0/",
            copyrightHolder: { "@type": "Organization", name: "Since AI Launched" },
        },
    };
};
