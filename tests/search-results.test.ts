// Run with: npm test
// Rules S2–S5 of docs/flows/search.md
import assert from "node:assert/strict";
import { test } from "node:test";

import { pickResults } from "../src/lib/search-results.ts";

const history = { url: "/posts/lich-su-tri-tue-nhan-tao/", lang: "vi" as const, meta: { key: "ai-history" } };
const historyEn = { url: "/en/posts/ai-history/", lang: "en" as const, meta: { key: "ai-history" } };
const prompts = { url: "/posts/clear-prompts-three-habits/", lang: "vi" as const, meta: { key: "clear-prompts" } };
const enOnly = { url: "/en/posts/agents-at-work/", lang: "en" as const, meta: { key: "agents" } };
const urls = (found: (typeof history | typeof enOnly)[]) => pickResults(found, "vi", 20).map((r) => r.url);

test("S5: a post found twice is listed once", () => {
    // The same index loaded twice returns every post twice (bug of 19 Dec 2026)
    assert.deepEqual(urls([history, prompts, history, prompts]), [history.url, prompts.url]);
});

test("S3: a post that exists only in the other language is listed", () => {
    assert.deepEqual(urls([history, enOnly]), [history.url, enOnly.url]);
});

test("S4: a post in both languages is listed once, in the page's language", () => {
    assert.deepEqual(urls([historyEn, history]), [history.url]);
});
