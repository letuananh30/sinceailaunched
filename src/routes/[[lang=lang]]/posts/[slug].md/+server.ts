import { error } from "@sveltejs/kit";

import type { EntryGenerator, RequestHandler } from "./$types";

import { defaultLocale, type Locale } from "#lib/i18n.js";
import { findPostBySlug, getAllPosts } from "#lib/server/content.js";
import { postMarkdown } from "#lib/server/markdown-export.js";

export const prerender = true;

/** One file per published translation, next to its page: /posts/<slug>.md, /en/posts/<slug>.md */
export const entries: EntryGenerator = () =>
    getAllPosts().flatMap((post) =>
        Object.values(post.translations).map((tr) => ({
            slug: tr.slug,
            ...(tr.lang === defaultLocale ? {} : { lang: tr.lang }),
        })),
    );

export const GET: RequestHandler = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const post = findPostBySlug(lang, params.slug);
    if (!post) error(404, "Post not found");
    return new Response(postMarkdown(post, lang), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
