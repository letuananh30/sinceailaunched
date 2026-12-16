import type { RequestHandler } from "./$types";

import { adsEnabled, config } from "#lib/config.js";

export const prerender = true;

/** Authorizes Google to sell ads on this domain; AdSense checks it at /ads.txt. */
export const GET: RequestHandler = () => {
    const body = adsEnabled()
        ? `google.com, ${config.adsense.client.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`
        : "# AdSense is not configured yet (src/lib/config.ts).\n";
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
