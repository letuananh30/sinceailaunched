import type { RequestHandler } from "./$types";

import { type Locale, localize, locales, siteUrl } from "#lib/i18n.js";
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

/**
 * One <url> per page and language. Translations are paired by the hreflang links every page carries in its
 * <head> (Seo.svelte); Google treats that and sitemap annotations as equivalent. Keeping xhtml:link out of
 * the sitemap also lets browsers show it as an XML tree: XHTML-namespaced elements make Chrome render it as text.
 */
const entry = (alternates: Alternates, lastmod?: string) =>
    Object.values(alternates)
        .map((path) => `  <url><loc>${siteUrl}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`)
        .join("\n");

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
    ].join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
