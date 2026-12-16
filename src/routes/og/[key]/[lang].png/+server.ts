import { Resvg } from "@resvg/resvg-js";
import { error } from "@sveltejs/kit";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import satori from "satori";

import type { EntryGenerator, RequestHandler } from "./$types";

import { isLocale, locales, t } from "#lib/i18n.js";
import { categoryTrail, getAllPosts } from "#lib/server/content.js";

export const prerender = true;

const SITE_KEY = "site";

/** One image per post and language, plus one per language for pages that are not posts. */
export const entries: EntryGenerator = () => [
    ...locales.map((lang) => ({ key: SITE_KEY, lang })),
    ...getAllPosts().flatMap((post) =>
        Object.keys(post.translations).map((lang) => ({ key: post.key, lang })),
    ),
];

// Satori reads woff (not woff2); the Vietnamese subset holds the stacked diacritics.
const fontFile = (subset: string, weight: number) =>
    readFileSync(
        resolve("node_modules/@fontsource/be-vietnam-pro/files", `be-vietnam-pro-${subset}-${weight}-normal.woff`),
    );
// Each subset gets its own family name: Satori only falls back between differently named fonts.
const SUBSETS = ["vietnamese", "latin", "latin-ext"];
const FONT_STACK = SUBSETS.map((subset) => `BVP-${subset}`).join(", ");
const SERIF_STACK = SUBSETS.map((subset) => `Serif-${subset}`).join(", ");
const serifFile = (subset: string) =>
    readFileSync(resolve("node_modules/@fontsource/noto-serif/files", `noto-serif-${subset}-700-normal.woff`));
const fonts = [
    ...SUBSETS.flatMap((subset) =>
        [400, 700].map((weight) => ({
            name: `BVP-${subset}`,
            data: fontFile(subset, weight),
            weight: weight as 400 | 700,
            style: "normal" as const,
        })),
    ),
    // Headlines use Noto Serif Bold, like the site
    ...SUBSETS.map((subset) => ({
        name: `Serif-${subset}`,
        data: serifFile(subset),
        weight: 700 as const,
        style: "normal" as const,
    })),
];

type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
    type,
    props: { style, children },
});

export const GET: RequestHandler = async ({ params }) => {
    if (!isLocale(params.lang)) error(404, "Unknown language");
    const lang = params.lang;

    let kicker = "";
    let title = t(lang, "tagline");
    if (params.key !== SITE_KEY) {
        const post = getAllPosts().find((p) => p.key === params.key);
        const tr = post?.translations[lang];
        if (!post || !tr) error(404, "Post not found");
        kicker = categoryTrail(post.categoryId)
            .map((node) => node.label[lang])
            .join(" › ");
        title = tr.title;
    }

    const svg = await satori(
        el(
            "div",
            {
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                // Without this the padding is added to the 100% size and the right and bottom edges are cut off
                boxSizing: "border-box",
                padding: "72px",
                background: "#111111",
                color: "#f2f2f2",
                fontFamily: FONT_STACK,
            },
            [
                el("div", { display: "flex", fontSize: 34, fontWeight: 700 }, [
                    el("span", {}, "Since"),
                    el(
                        "span",
                        { background: "#f8ce5f", color: "#111111", borderRadius: "8px", padding: "0 10px", margin: "0 6px" },
                        "AI",
                    ),
                    el("span", {}, "Launched"),
                ]),
                el("div", { display: "flex", flexDirection: "column", gap: "20px" }, [
                    kicker ? el("div", { fontSize: 28, color: "#a3abb1" }, kicker) : el("div", {}, ""),
                    el("div", { fontFamily: SERIF_STACK, fontSize: title.length > 60 ? 56 : 66, fontWeight: 700, lineHeight: 1.15 }, title),
                ]),
                el("div", { fontSize: 26, color: "#a3abb1" }, "sinceailaunched.com"),
            ],
        ) as never,
        { width: 1200, height: 630, fonts },
    );

    const png = new Resvg(svg).render().asPng();
    return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
