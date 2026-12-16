import type { RequestHandler } from "./$types";

import { defaultLocale, type Locale, localize, siteUrl, t } from "#lib/i18n.js";
import { getAllPosts } from "#lib/server/content.js";

export const prerender = true;

const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** One feed per language, holding only posts written in that language (the newsletter reads it). */
export const GET: RequestHandler = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const items = getAllPosts()
        .filter((post) => post.translations[lang])
        .slice(0, 30)
        .map((post) => {
            const tr = post.translations[lang]!;
            const url = `${siteUrl}${tr.url}`;
            return `<item><title>${escape(tr.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate><description>${escape(tr.summary)}</description></item>`;
        })
        .join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Since AI Launched</title><link>${siteUrl}${localize(lang, "/")}</link><description>${escape(t(lang, "tagline"))}</description><language>${lang}</language>${items}</channel></rss>`;
    return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
