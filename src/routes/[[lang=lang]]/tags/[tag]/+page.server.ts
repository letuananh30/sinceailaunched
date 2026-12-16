import { error } from "@sveltejs/kit";

import type { PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales, t } from "#lib/i18n.js";
import { getAllPosts, getTag, tagUrl, toListItem } from "#lib/server/content.js";

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const tag = getTag(params.tag);
    if (!tag) error(404, "Tag not found");

    return {
        name: tag.label[lang],
        items: getAllPosts()
            .filter((post) => post.tagIds.includes(tag.id))
            .map((post) => toListItem(post, lang)),
        breadcrumbs: [
            { label: t(lang, "home"), url: localize(lang, "/") },
            { label: t(lang, "tagTitle", { tag: tag.label[lang] }), url: tagUrl(lang, tag.id) },
        ],
        alternates: Object.fromEntries(locales.map((code) => [code, tagUrl(code, tag.id)])),
    };
};
