import type { Locale } from "#lib/i18n.js";

export type CategoryNode = {
    id: string;
    label: Record<Locale, string>;
    depth: number;
    /** URL path below /category/, e.g. "work/jobs/hiring" */
    path: string;
    /** Ancestor ids from the top level down, excluding this node */
    ancestors: string[];
    children: CategoryNode[];
};

/** Where a claim in a post can be checked. */
export type Source = { title: string; publisher: string; url: string };

export type TocEntry = { id: string; text: string; depth: number };

export type PostTranslation = {
    lang: Locale;
    slug: string;
    title: string;
    summary: string;
    url: string;
    readingMinutes: number;
    bodyBefore: string;
    bodyAfter: string;
    toc: TocEntry[];
    /** The post's main points, at most three, shown at the top as its highlight; empty when not written */
    takeaways: string[];
    /** The body as Markdown for the download, with images and site links as full URLs */
    markdown: string;
};

/** A post as shown in a list, already resolved for the page language. */
export type ListItem = {
    key: string;
    /** Language the title and summary are written in; differs from the page when no translation exists */
    contentLang: Locale;
    title: string;
    summary: string;
    url: string;
    date: string;
    readingMinutes: number;
    takeaways: string[];
    /** topLabel names the top-level category the filters use; absent when the post sits directly in it */
    category: { id: string; label: string; topLabel?: string; url: string };
    /** Category ids from the top level down to the post's own category */
    categoryPath: string[];
    tagIds: string[];
};

/** Menu node with labels already in the page language. */
export type NavNode = { id: string; label: string; url: string; children: NavNode[] };

export type FilterOption = { id: string; label: string };

export type Alternates = Partial<Record<Locale, string>>;
