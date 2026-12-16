import type { ParamMatcher } from "@sveltejs/kit";

import { defaultLocale, isLocale } from "$lib/i18n";

/** Only non-default locales get a URL prefix; Vietnamese is served from the root. */
export const match: ParamMatcher = (param) => isLocale(param) && param !== defaultLocale;
