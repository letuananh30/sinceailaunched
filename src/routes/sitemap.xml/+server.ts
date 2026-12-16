import type { RequestHandler } from "./$types";

import { defaultLocale, type Locale, localize, locales, siteUrl } from "#lib/i18n.js";
import {
    categoryHasPosts,
    categoryUrl,
    getAllCategories,
    getAllPosts,
    getAllTags,
    postAlternates,
    tagHasPosts,
    tagUrl,
} from "#lib/server/content.js";
import type { Alternates } from "#lib/types.js";

export const prerender = true;

/** Each URL lists its translations, so search engines pair the Vietnamese and English pages. */
const entry = (alternates: Alternates, lastmod?: string) =>
    Object.values(alternates)
        .map((path) => {
            const links = Object.entries(alternates)
                .map(([code, p]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${siteUrl}${p}"/>`)
                .join("");
            const xDefault = alternates[defaultLocale] ?? path;
            return `<url><loc>${siteUrl}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}${links}<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${xDefault}"/></url>`;
        })
        .join("");

const everyLocale = (toPath: (lang: Locale) => string) =>
    Object.fromEntries(locales.map((code) => [code, toPath(code)])) as Alternates;

export const GET: RequestHandler = () => {
    const urls = [
        entry(everyLocale((lang) => localize(lang, "/"))),
        entry(everyLocale((lang) => localize(lang, "/about/"))),
        // Empty category and tag pages exist but are noindex, so they stay out of the sitemap too
        ...getAllCategories()
            .filter((node) => categoryHasPosts(node.id))
            .map((node) => entry(everyLocale((lang) => categoryUrl(lang, node)))),
        ...getAllTags()
            .filter((tag) => tagHasPosts(tag.id))
            .map((tag) => entry(everyLocale((lang) => tagUrl(lang, tag.id)))),
        ...getAllPosts().map((post) => entry(postAlternates(post), post.updated ?? post.date)),
    ].join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
