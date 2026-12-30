import { parse as parseYaml } from "yaml";
import { z } from "zod";

import feedSource from "../../content/feed/feed.yml?raw";
import { fail, isoDate, labelSchema, optional, parseWith } from "#lib/server/content.js";

const images: Record<string, string> = import.meta.glob("/src/content/feed/*.{png,jpg,jpeg,webp,avif}", {
    query: "?url",
    import: "default",
    eager: true,
});

const feedSchema = z.array(
    z
        .object({
            text: labelSchema,
            date: optional(isoDate),
            rows: optional(z.array(z.number().int().min(1).max(3))),
            photos: z.array(z.object({ file: z.string(), alt: labelSchema, tall: z.boolean().default(false) })).min(1),
        })
        .refine(
            ({ rows, photos }) =>
                rows ? rows.reduce((sum, count) => sum + count, 0) === photos.length : photos.length <= 3,
            { path: ["rows"], message: "must add up to the number of photos (required from 4 photos)" },
        ),
);

/** Every entry of My Feed in file order, its photos split into rows, each with its built URL. */
export const feed = parseWith(feedSchema, parseYaml(feedSource), "feed/feed.yml").map(
    ({ text, date, photos, rows = [photos.length] }) => {
        const rest = photos.map((photo) => ({
            ...photo,
            url:
                images[`/src/content/feed/${photo.file}`] ??
                fail("feed/feed.yml", `photo '${photo.file}' not found in feed/`),
        }));
        return { text, date, rows: rows.map((count) => rest.splice(0, count)) };
    },
);
