import { error } from "@sveltejs/kit";

import type { PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales, t } from "#lib/i18n.js";
import {
    categoryHasPosts,
    categoryTrail,
    categoryUrl,
    findCategoryByPath,
    getAllPosts,
    toListItem,
} from "#lib/server/content.js";

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const node = findCategoryByPath(params.path.replace(/\/$/, ""));
    if (!node) error(404, "Category not found");

    const items = getAllPosts()
        .map((post) => toListItem(post, lang))
        .filter((item) => item.categoryPath.includes(node.id));

    return {
        name: node.label[lang],
        depth: node.depth,
        items,
        indexable: categoryHasPosts(node.id),
        filterOptions: node.children.map((child) => ({ id: child.id, label: child.label[lang] })),
        breadcrumbs: [
            { label: t(lang, "home"), url: localize(lang, "/") },
            ...categoryTrail(node.id).map((n) => ({ label: n.label[lang], url: categoryUrl(lang, n) })),
        ],
        alternates: Object.fromEntries(locales.map((code) => [code, categoryUrl(code, node)])),
    };
};
