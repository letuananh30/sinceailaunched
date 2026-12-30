import type { LayoutServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, t } from "#lib/i18n.js";
import { categoryUrl, getCategoryTree } from "#lib/server/content.js";
import type { CategoryNode, NavNode } from "#lib/types.js";

const toNav = (node: CategoryNode, lang: Locale): NavNode => ({
    id: node.id,
    label: node.label[lang],
    url: categoryUrl(lang, node),
    children: node.children.map((child) => toNav(child, lang)),
});

export const load: LayoutServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const feed: NavNode = { id: "feed", label: t(lang, "feed"), url: localize(lang, "/feed/"), children: [] };
    return { lang, nav: [...getCategoryTree().map((node) => toNav(node, lang)), feed] };
};
