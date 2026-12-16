// Run with: npm test  (Node's built-in test runner, TypeScript types stripped by Node)
import assert from "node:assert/strict";
import { test } from "node:test";

import { cleanHtml, findViolations } from "../src/lib/server/sanitize.ts";

const attacks: [string, string][] = [
    ["script tag", "<script>alert(1)</script>"],
    ["event handler", '<img src="x" onerror="alert(1)">'],
    ["javascript link", '<a href="javascript:alert(1)">x</a>'],
    ["obfuscated scheme", '<a href="JaVa&#x09;ScRiPt:alert(1)">x</a>'],
    ["data link", '<a href="data:text/html;base64,PHNjcmlwdD4=">x</a>'],
    ["data image", '<img src="data:image/svg+xml;base64,PHN2Zz4=">'],
    ["iframe", '<iframe src="https://evil.example"></iframe>'],
    ["inline style", '<p style="position:fixed;inset:0">x</p>'],
    ["svg onload", '<svg onload="alert(1)"></svg>'],
    ["form", '<form action="https://evil.example"><input type="password"></form>'],
    ["meta refresh", '<meta http-equiv="refresh" content="0;url=https://evil.example">'],
    ["object", '<object data="https://evil.example/x.swf"></object>'],
];

for (const [name, html] of attacks) {
    test(`blocks ${name}`, () => {
        assert.ok(findViolations(html).length > 0, "the build must fail on this input");
        const cleaned = cleanHtml(html).toLowerCase();
        for (const bad of ["<script", "onerror", "onload", "javascript:", "data:", "<iframe", "style=", "<svg", "<form", "<meta", "<object"]) {
            assert.ok(!cleaned.includes(bad), `cleaned output still contains ${bad}: ${cleaned}`);
        }
    });
}

test("keeps normal article markup", () => {
    const html =
        '<h2 id="a">T</h2><p><strong>b</strong> <a href="/posts/x/">in</a> <a href="https://example.com">out</a></p>' +
        '<table><thead><tr><th align="left">h</th></tr></thead><tbody><tr><td>c</td></tr></tbody></table>' +
        '<pre><code class="language-ts">x</code></pre><blockquote><p>q</p></blockquote><img src="/images/uploads/a.png" alt="a">';
    assert.deepEqual(findViolations(html), []);
    const cleaned = cleanHtml(html);
    assert.ok(cleaned.includes('rel="noopener noreferrer nofollow"'), "external links get rel");
    assert.ok(cleaned.includes('<a href="/posts/x/">'), "internal links stay untouched");
    assert.ok(cleaned.includes('class="language-ts"'));
});

test("a look-alike domain is treated as external", () => {
    const cleaned = cleanHtml(
        '<a href="https://sinceailaunched.com.evil.example/x">a</a><a href="https://sinceailaunched.com/posts/x/">b</a>',
    );
    assert.ok(cleaned.includes('href="https://sinceailaunched.com.evil.example/x" rel="noopener noreferrer nofollow"'));
    assert.ok(cleaned.includes('<a href="https://sinceailaunched.com/posts/x/">b</a>'));
});
