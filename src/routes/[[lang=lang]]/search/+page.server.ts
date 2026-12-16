import type { PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales } from "#lib/i18n.js";
import { getAllPosts, getCategoryTree } from "#lib/server/content.js";

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    return {
        // With no post there is no search index to load (Pagefind then has nothing, or falls back to every page)
        hasPosts: getAllPosts().length > 0,
        // Search filters use category ids, so results from both language indexes share one filter.
        categories: getCategoryTree().map((node) => ({ id: node.id, label: node.label[lang] })),
        alternates: Object.fromEntries(locales.map((code) => [code, localize(code, "/search/")])),
    };
};
