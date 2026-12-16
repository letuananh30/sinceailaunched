// Run with: npm test
import assert from "node:assert/strict";
import { test } from "node:test";

import { keepMatches } from "../src/lib/search-match.ts";

const posts = [
    { id: "tutor", content: "Học cùng AI: gia sư 24/7 hay chiếc nạng?" },
    { id: "cuts", content: "Cắt giảm vì AI, giải thích của công ty, giá cổ phiếu và việc sửa quy trình" },
    { id: "jobs", content: "Việc làm cho người mới ra trường" },
    { id: "work", content: "Lập trình viên làm việc khác đi" },
    { id: "price", content: "Giá thuê ngoài tăng, gia đình chịu chi phí" },
    { id: "en", content: "Do AI agents really save time at work?" },
];
const ids = (query: string) => keepMatches(posts, query).map((post) => post.id);

test("unaccented syllables no longer match unrelated words", () => {
    assert.deepEqual(ids("gia su"), ["tutor"]);
});

test("an accented query finds the same post", () => {
    assert.deepEqual(ids("gia sư"), ["tutor"]);
});

test("a tone typed by the reader is respected", () => {
    assert.deepEqual(ids("giá "), ["cuts", "price"]);
    assert.deepEqual(ids("gia "), ["tutor", "cuts", "price"]);
});

test("words next to each other beat words far apart", () => {
    assert.deepEqual(ids("viec lam"), ["jobs"]);
    assert.deepEqual(ids("lam viec"), ["work"]);
});

test("words far apart still match when no result has them side by side", () => {
    assert.deepEqual(ids("cat sua"), ["cuts"]);
});

test("the last word may be unfinished while typing", () => {
    assert.deepEqual(ids("agen"), ["en"]);
    assert.deepEqual(ids("agen "), []);
});

test("an empty query keeps everything", () => {
    assert.equal(keepMatches(posts, "  ").length, posts.length);
});
