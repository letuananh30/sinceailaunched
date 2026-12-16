<script lang="ts">
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);

    const ISSUES_URL = "https://github.com/letuananh30/sinceailaunched/issues";
    let licenseUrl = $derived(`https://creativecommons.org/licenses/by-nd/4.0/${lang === "vi" ? "deed.vi" : ""}`);

    // Only what the site actually does; both languages side by side so neither drifts from the other
    const copy = {
        intro: {
            vi: "Since AI Launched là trang phân tích độc lập về cách dùng AI cho đúng: làm việc với AI, lập trình với AI, dùng AI an toàn, và những gì AI đang thay đổi. Bài viết bằng tiếng Việt, nhiều bài có bản tiếng Anh.",
            en: "Since AI Launched is an independent publication about using AI well: working with AI, coding with AI, using AI safely, and what AI is changing. It is written in Vietnamese, with English versions of many articles.",
        },
        howTitle: { vi: "Cách chúng tôi viết", en: "How we write" },
        how: {
            vi: [
                "Mỗi bài mở đầu bằng phần “Ý nghĩa với bạn”: tối đa ba điều bài viết thay đổi với người đọc.",
                "Nguồn tham khảo cuối bài chỉ gồm những trang chúng tôi đã mở và đọc. Khi một nhận định có nguồn, số trong ngoặc như [1] dẫn thẳng tới nguồn đó.",
                "Ngày đăng, và ngày cập nhật nếu bài đã được sửa, nằm ngay dưới tiêu đề.",
            ],
            en: [
                "Every article opens with “What it means for you”: at most three things it changes for the reader.",
                "The sources at the end of an article are only pages we have opened and read. When a claim has a source, a number in brackets such as [1] links straight to it.",
                "The publication date, and the update date when an article has been revised, sit right under the title.",
            ],
        },
        fixTitle: { vi: "Báo sai sót", en: "Report a mistake" },
        fix: {
            vi: "Thấy một nhận định sai hoặc một nguồn không khớp? Hãy mở một issue trên GitHub của trang, kèm đường dẫn bài viết.",
            en: "Found a wrong claim or a source that does not match? Open an issue on the site's GitHub, with the link to the article.",
        },
        fixLink: { vi: "Mở issue trên GitHub", en: "Open an issue on GitHub" },
        licenseTitle: { vi: "Giấy phép", en: "Licence" },
    };
</script>

<Seo {lang} title={t(lang, "about")} description={copy.intro[lang]} alternates={data.alternates} />

<div class="container max-w-3xl py-8">
    <h1 class="mb-4 text-3xl font-bold md:text-4xl">{t(lang, "about")}</h1>
    <p class="text-base-content/80 text-lg leading-relaxed md:text-xl">{copy.intro[lang]}</p>

    <section class="mt-10" aria-labelledby="how-heading">
        <h2 id="how-heading" class="text-2xl">{copy.howTitle[lang]}</h2>
        <ul class="mt-4 list-disc space-y-3 ps-5 leading-relaxed">
            {#each copy.how[lang] as line (line)}<li>{line}</li>{/each}
        </ul>
    </section>

    <section class="mt-10" aria-labelledby="fix-heading">
        <h2 id="fix-heading" class="text-2xl">{copy.fixTitle[lang]}</h2>
        <p class="mt-4 leading-relaxed">{copy.fix[lang]}</p>
        <a
            href={ISSUES_URL}
            class="link-mark mt-3 inline-flex items-center gap-1 font-medium"
            rel="noopener noreferrer"
        >
            {copy.fixLink[lang]}
            <span class="iconify lucide--arrow-up-right size-4" aria-hidden="true"></span>
        </a>
    </section>

    <section class="mt-10" aria-labelledby="license-heading">
        <h2 id="license-heading" class="text-2xl">{copy.licenseTitle[lang]}</h2>
        <p class="mt-4 leading-relaxed">
            {#each t(lang, "licenseNote", { license: "\u0000" }).split("\u0000") as part, index (index)}
                {#if index > 0}<a class="link-mark" rel="license" href={licenseUrl}>CC BY-ND 4.0</a>{/if}{part}
            {/each}
        </p>
    </section>
</div>
