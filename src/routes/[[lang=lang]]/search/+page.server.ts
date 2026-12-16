import type { PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales } from "#lib/i18n.js";
import { getCategoryTree } from "#lib/server/content.js";

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    return {
        // Search filters use category ids, so results from both language indexes share one filter.
        categories: getCategoryTree().map((node) => ({ id: node.id, label: node.label[lang] })),
        alternates: Object.fromEntries(locales.map((code) => [code, localize(code, "/search/")])),
    };
};
