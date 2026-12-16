import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// Google's ad and consent hosts, needed only once AdSense is switched on in src/lib/config.ts.
const GOOGLE_ADS = [
    "https://pagead2.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://*.google.com",
    "https://*.gstatic.com",
    "https://fundingchoicesmessages.google.com",
];

/** @type {import('@sveltejs/kit').Config} */
const config = {
    preprocess: vitePreprocess(),
    kit: {
        adapter: adapter({
            pages: "build",
            assets: "build",
            fallback: "404.html",
            strict: true,
        }),
        prerender: {
            entries: ["*", "/en/", "/rss.xml", "/en/rss.xml", "/sitemap.xml", "/ads.txt"],
            handleMissingId: "warn",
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
                "frame-src": GOOGLE_ADS,
                "worker-src": ["self", "blob:"],
                "form-action": ["self", "https://buttondown.com"],
                "base-uri": ["self"],
                "object-src": ["none"],
                "upgrade-insecure-requests": true,
            },
        },
    },
};

export default config;
