import type { Handle } from "@sveltejs/kit";

import { localeFromPath } from "$lib/i18n";

export const handle: Handle = async ({ event, resolve }) => {
    const lang = localeFromPath(event.url.pathname);
    return resolve(event, {
        transformPageChunk: ({ html }) => html.replace("%lang%", lang),
    });
};
