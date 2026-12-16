import type { PageServerLoad } from "./$types";

import { localize, locales } from "#lib/i18n.js";

export const load: PageServerLoad = () => ({
    alternates: Object.fromEntries(locales.map((code) => [code, localize(code, "/about/")])),
});
