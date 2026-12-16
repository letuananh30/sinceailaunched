import type { Handle } from "@sveltejs/kit/hooks";

import { localeFromPath } from "#lib/i18n.js";

export const handle: Handle = async ({ event, resolve }) => {
    const lang = localeFromPath(event.url.pathname);
    return resolve(event, {
        transformPageChunk: ({ html }) => html.replace("%lang%", lang),
    });
};
