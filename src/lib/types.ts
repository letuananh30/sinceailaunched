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
    category: { id: string; label: string; url: string };
    /** Category ids from the top level down to the post's own category */
    categoryPath: string[];
    tagIds: string[];
};

/** Menu node with labels already in the page language. */
export type NavNode = { id: string; label: string; url: string; children: NavNode[] };

export type FilterOption = { id: string; label: string };

export type Alternates = Partial<Record<Locale, string>>;
