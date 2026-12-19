import { type Locale, siteUrl, t } from "#lib/i18n.js";
import type { Post } from "#lib/server/content.js";

/** The licence named in the site footer; the file carries it so a copy shared on stays within CC BY-ND. */
const LICENSE_URL: Record<Locale, string> = {
    vi: "https://creativecommons.org/licenses/by-nd/4.0/deed.vi",
    en: "https://creativecommons.org/licenses/by-nd/4.0/",
};

const formatDate = (iso: string, lang: Locale) =>
    new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "long" }).format(new Date(`${iso}T00:00:00Z`));

/** A post as one Markdown file: what readers read on the page, plus where it comes from and under which licence. */
export function postMarkdown(post: Post, lang: Locale): string {
    const tr = post.translations[lang]!;
    const byline = [
        post.author ? `${t(lang, "author")} ${post.author}` : "",
        `${t(lang, "published")} ${formatDate(post.date, lang)}`,
        post.updated ? `${t(lang, "updated")} ${formatDate(post.updated, lang)}` : "",
    ]
        .filter(Boolean)
        .join(" · ");
    const license = t(lang, "licenseNote", { license: `[CC BY-ND 4.0](${LICENSE_URL[lang]})` });
    const sections = [
        `# ${tr.title}`,
        tr.summary,
        // Two trailing spaces keep these on separate lines in a single paragraph
        [`${t(lang, "originalAt")}: ${siteUrl}${tr.url}`, byline, license].join("  \n"),
        tr.takeaways.length ? `## ${t(lang, "takeaways")}\n\n${tr.takeaways.map((item) => `- ${item}`).join("\n")}` : "",
        tr.markdown.trim(),
        post.sources.length
            ? `## ${t(lang, "sources")}\n\n${post.sources.map((s, i) => `${i + 1}. [${s.title}](${s.url}) · ${s.publisher}`).join("\n")}`
            : "",
    ];
    return `${sections.filter(Boolean).join("\n\n")}\n`;
}
