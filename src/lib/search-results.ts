/**
 * Which Pagefind indexes the search page loads, and which results it lists.
 *
 * Pagefind answers a request for a language it has no index for with its largest index
 * (`findIndex` in pagefind.js 1.6). Merging such a language would load the page's own index a second
 * time and every post would come back twice, so only languages with an index of their own are merged.
 */

import type { Locale } from "#lib/i18n.js";

/**
 * Languages to merge next to the page's own index. `indexed` lists the languages in pagefind-entry.json.
 * When the page language has no index, Pagefind has already loaded the largest one in its place.
 */
export function languagesToMerge(indexed: readonly string[], pageLang: Locale, all: readonly Locale[]): Locale[] {
    if (!indexed.includes(pageLang)) return [];
    return all.filter((code) => code !== pageLang && indexed.includes(code));
}

type Listed = { url: string; lang: Locale; meta: { key?: string } };

/**
 * The results shown: each post once; a post in the page language as itself; a post that exists only in
 * the other language marked as such (the same rule as the post lists); at most `max` of them.
 */
export function pickResults<T extends Listed>(found: readonly T[], pageLang: Locale, max: number): T[] {
    const seen = new Set<string>();
    const unique = found.filter((result) => !seen.has(result.url) && seen.add(result.url));
    const ownKeys = new Set(unique.filter((result) => result.lang === pageLang).map((result) => result.meta.key));
    return unique.filter((result) => result.lang === pageLang || !ownKeys.has(result.meta.key)).slice(0, max);
}
