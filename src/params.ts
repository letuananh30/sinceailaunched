import { defineParams } from "@sveltejs/kit/params";

import { defaultLocale, isLocale } from "#lib/i18n.js";

/** Only non-default locales get a URL prefix; Vietnamese is served from the root. */
export const params = defineParams({
    lang: (param) => (isLocale(param) && param !== defaultLocale ? param : undefined),
});
