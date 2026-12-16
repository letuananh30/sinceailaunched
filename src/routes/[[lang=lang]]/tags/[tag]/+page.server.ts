import { error } from "@sveltejs/kit";

import type { EntryGenerator, PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales, t } from "#lib/i18n.js";
import { getAllPosts, getAllTags, getTag, tagHasPosts, tagUrl, toListItem } from "#lib/server/content.js";

/** Every tag page is built, like every category page, so the sitemap never lists one that is missing. */
export const entries: EntryGenerator = () =>
    getAllTags().flatMap((tag) =>
        locales.map((lang) => ({ tag: tag.id, ...(lang === defaultLocale ? {} : { lang }) })),
    );

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const tag = getTag(params.tag);
    if (!tag) error(404, "Tag not found");

    return {
        name: tag.label[lang],
        items: getAllPosts()
            .filter((post) => post.tagIds.includes(tag.id))
            .map((post) => toListItem(post, lang)),
        indexable: tagHasPosts(tag.id),
        breadcrumbs: [
            { label: t(lang, "home"), url: localize(lang, "/") },
            { label: t(lang, "tagTitle", { tag: tag.label[lang] }), url: tagUrl(lang, tag.id) },
        ],
        alternates: Object.fromEntries(locales.map((code) => [code, tagUrl(code, tag.id)])),
    };
};
