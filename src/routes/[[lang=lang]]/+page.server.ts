import type { PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales } from "#lib/i18n.js";
import { categoryUrl, getAllPosts, getCategoryTree, toListItem } from "#lib/server/content.js";

// The Dartmouth proposal of 31 Aug 1955, the first text to name "artificial intelligence"
const AI_NAMED = Date.UTC(1955, 7, 31);

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    const posts = getAllPosts();

    // Picks are the page's front window: only posts readable in its language; the rest still show under Latest
    const featured = posts
        .filter((post) => post.featured && post.translations[lang])
        .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
        .slice(0, 4)
        .map((post) => toListItem(post, lang));

    // Every post: the list leaves out the featured ones itself, so filter counts stay complete
    const latest = posts.map((post) => toListItem(post, lang));

    const topics = getCategoryTree().map((node) => ({
        id: node.id,
        label: node.label[lang],
        url: categoryUrl(lang, node),
        count: latest.filter((item) => item.categoryPath.includes(node.id)).length,
        children: node.children.map((child) => child.label[lang]),
    }));

    return {
        featured,
        latest,
        topics,
        filterOptions: topics.map(({ id, label }) => ({ id, label })),
        aiNamed: AI_NAMED,
        daysSinceAiNamed: Math.floor((Date.now() - AI_NAMED) / 86_400_000),
        alternates: Object.fromEntries(locales.map((code) => [code, localize(code, "/")])),
    };
};
