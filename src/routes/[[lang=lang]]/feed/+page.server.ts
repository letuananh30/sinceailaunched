import type { PageServerLoad } from "./$types";

import { defaultLocale, type Locale, localize, locales } from "#lib/i18n.js";
import { feed } from "#lib/server/feed.js";

export const load: PageServerLoad = ({ params }) => {
    const lang = (params.lang ?? defaultLocale) as Locale;
    return {
        entries: feed.map(({ text, date, rows }) => ({
            text: text[lang],
            date,
            rows: rows.map((row) => row.map(({ url, tall, alt }) => ({ url, tall, alt: alt[lang] }))),
        })),
        alternates: Object.fromEntries(locales.map((code) => [code, localize(code, "/feed/")])),
    };
};
