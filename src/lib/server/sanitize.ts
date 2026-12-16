import { Parser } from "htmlparser2";
import sanitizeHtml from "sanitize-html";

/**
 * Post bodies are Markdown, and Markdown lets raw HTML through. Anyone who can commit content
 * (by hand or through the CMS) could otherwise ship <script>, event handlers or javascript: links
 * to every reader. Two layers:
 *  1. findViolations: the build fails and names what is not allowed, so the author fixes the source.
 *  2. cleanHtml: whatever reaches the page is filtered through the same allowlist anyway.
 */

const ALLOWED_TAGS = [
    "p", "br", "hr", "h2", "h3", "h4", "h5", "h6",
    "strong", "b", "em", "i", "del", "s", "u", "mark", "sup", "sub", "kbd", "code", "pre",
    "blockquote", "ul", "ol", "li", "a", "img", "figure", "figcaption",
    "table", "thead", "tbody", "tfoot", "tr", "th", "td", "input",
];

const ALLOWED_ATTRIBUTES: Record<string, string[]> = {
    a: ["href", "title", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    h2: ["id"], h3: ["id"], h4: ["id"], h5: ["id"], h6: ["id"],
    code: ["class"],
    ol: ["start"],
    th: ["align"],
    td: ["align"],
    // GitHub-style task lists render as disabled checkboxes
    input: ["type", "checked", "disabled"],
};

const URL_ATTRIBUTES = new Set(["href", "src"]);
const ALLOWED_SCHEMES = ["http", "https", "mailto"];
/** No scheme at all: images are files on this site, so cleanHtml drops any other src. */
const IMAGE_SCHEMES: string[] = [];

/** Services that hide where a link goes; the reader cannot judge the destination before clicking. */
const URL_SHORTENERS = new Set([
    "bit.ly", "bitly.com", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "v.gd", "buff.ly",
    "rebrand.ly", "cutt.ly", "shorturl.at", "tiny.cc", "rb.gy", "s.id", "t.ly", "lnkd.in", "short.io",
]);

/**
 * Why a link in content may not be published, or null. Readers must be able to see where a link goes
 * and reach it over a safe connection. Relative links, in-page anchors and mailto: need no check here.
 */
export const linkProblem = (value: string): string | null => {
    const href = value.trim();
    if (href.startsWith("//")) return "protocol-relative link; write the full https:// address";
    if (!/^https?:\/\//i.test(href)) return null;
    let url: URL;
    try {
        url = new URL(href);
    } catch {
        return "malformed link";
    }
    if (url.protocol === "http:") return "insecure http:// link; use https://";
    const host = url.hostname.toLowerCase();
    if (URL_SHORTENERS.has(host)) return `shortened link (${host}) hides where it goes; link the real page`;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith("[")) return `link to a bare IP address (${host})`;
    // URL turns Unicode hosts into punycode, so look-alike letters ("gооgle" with Cyrillic o) land here too
    if (host.split(".").some((label) => label.startsWith("xn--"))) {
        return `internationalised domain (${host}) can imitate another site; link its ASCII domain`;
    }
    return null;
};

/** Images are uploaded to the site: an outside image lets its host see every reader (a tracking pixel). */
const imageProblem = (src: string) =>
    /^\/(?!\/)/.test(src.trim()) ? null : "image from outside the site; upload it through the CMS instead";

/** Relative paths, in-page anchors and the allowed schemes only; never javascript:, data:, vbscript: */
const isSafeUrl = (value: string, schemes: string[]) => {
    // Browsers ignore control characters and whitespace inside a scheme ("java\tscript:")
    const compact = value.replace(/[\u0000- \u007f-\u009f]/g, "").toLowerCase();
    const scheme = /^([a-z][a-z0-9+.-]*):/.exec(compact)?.[1];
    return scheme === undefined || schemes.includes(scheme);
};

export const findViolations = (html: string): string[] => {
    const found: string[] = [];
    const parser = new Parser(
        {
            onopentag(name, attributes) {
                if (!ALLOWED_TAGS.includes(name)) {
                    found.push(`<${name}> is not allowed`);
                    return;
                }
                for (const [attr, value] of Object.entries(attributes)) {
                    if (!(ALLOWED_ATTRIBUTES[name] ?? []).includes(attr)) {
                        found.push(`attribute '${attr}' on <${name}> is not allowed`);
                    } else if (URL_ATTRIBUTES.has(attr) && !isSafeUrl(value, ALLOWED_SCHEMES)) {
                        found.push(`unsafe ${attr} on <${name}>: ${value.slice(0, 60)}`);
                    } else if (name === "img" && attr === "src") {
                        const problem = imageProblem(value);
                        if (problem) found.push(`${problem}: ${value.slice(0, 60)}`);
                    } else if (name === "a" && attr === "href") {
                        const problem = linkProblem(value);
                        if (problem) found.push(`${problem}: ${value.slice(0, 60)}`);
                    }
                }
                if (name === "input" && attributes.type !== "checkbox") found.push("only checkbox <input> is allowed");
            },
        },
        { decodeEntities: true },
    );
    parser.write(html);
    parser.end();
    return [...new Set(found)];
};

const SITE_HOSTS = new Set(["sinceailaunched.com", "www.sinceailaunched.com"]);

/** Compares the parsed host, so "https://sinceailaunched.com.evil.example" counts as external. */
const isExternal = (href: string) => {
    if (!/^https?:\/\//i.test(href)) return false;
    try {
        return !SITE_HOSTS.has(new URL(href).hostname.toLowerCase());
    } catch {
        return true;
    }
};

export const cleanHtml = (html: string) =>
    sanitizeHtml(html, {
        allowedTags: ALLOWED_TAGS,
        allowedAttributes: ALLOWED_ATTRIBUTES,
        allowedSchemes: ALLOWED_SCHEMES,
        allowedSchemesByTag: { img: IMAGE_SCHEMES },
        allowProtocolRelative: false,
        allowedClasses: { code: [/^language-[\w-]+$/] },
        transformTags: {
            // External links open safely and pass no ranking credit to unknown sites
            a: (tagName, attribs) => {
                const external = isExternal(attribs.href ?? "");
                return { tagName, attribs: external ? { ...attribs, rel: "noopener noreferrer nofollow" } : attribs };
            },
            img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
            input: (tagName, attribs) => ({ tagName, attribs: { ...attribs, disabled: "" } }),
        },
    } as sanitizeHtml.IOptions);
