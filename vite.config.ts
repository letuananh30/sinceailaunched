import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

import { pagefindDev } from "./vite-plugin-pagefind-dev.ts";

// Google's ad and consent hosts, needed only once AdSense is switched on in src/lib/config.ts.
const GOOGLE_ADS = [
    "https://pagead2.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://*.google.com",
    "https://*.gstatic.com",
    "https://fundingchoicesmessages.google.com",
] as const;

export default defineConfig({
    plugins: [
        sveltekit({
            preprocess: vitePreprocess(),
            adapter: adapter({
                pages: "build",
                assets: "build",
                fallback: "404.html",
                strict: true,
            }),
            prerender: {
                entries: ["*", "/en/", "/rss.xml", "/en/rss.xml", "/sitemap.xml", "/ads.txt"],
                handleMissingId: "warn",
                // With no posts, the post route has nothing to build. It is the only
                // route allowed to go unseen: its entries() list every post, so it is unseen only when there are none.
                handleUnseenRoutes: ({ routes, message }) => {
                    if (routes.some((route) => route !== "/[[lang=lang]]/posts/[slug]")) throw new Error(message);
                },
            },
            // Sent as a <meta> tag (GitHub Pages cannot set headers). SvelteKit adds hashes for its own
            // inline bootstrap script, so every other script must be a file from an allowed host.
            csp: {
                mode: "hash",
                directives: {
                    "default-src": ["self"],
                    "script-src": ["self", "wasm-unsafe-eval", ...GOOGLE_ADS],
                    "style-src": ["self", "unsafe-inline"],
                    "img-src": ["self", "data:", "https:"],
                    "font-src": ["self"],
                    "connect-src": ["self", ...GOOGLE_ADS],
                    "frame-src": [...GOOGLE_ADS],
                    "worker-src": ["self", "blob:"],
                    "form-action": ["self", "https://buttondown.com"],
                    "base-uri": ["self"],
                    "object-src": ["none"],
                    "upgrade-insecure-requests": true,
                },
            },
        }),
        tailwindcss(),
        pagefindDev(),
    ],
    build: {
        // A small image next to a post would be inlined as a data: URL, which the article checks refuse
        // (src/lib/server/sanitize.ts); keep post images as files. Other assets keep Vite's default.
        assetsInlineLimit: (filePath) => (/[\\/]src[\\/]content[\\/]posts[\\/]/.test(filePath) ? false : undefined),
    },
});
