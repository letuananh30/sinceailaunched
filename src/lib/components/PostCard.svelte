<script lang="ts">
    import { type Locale, localeNameIn, t } from "#lib/i18n.js";
    import type { ListItem } from "#lib/types.js";

    let { item, lang, size = "md" }: { item: ListItem; lang: Locale; size?: "sm" | "md" | "lead" } = $props();

    let foreign = $derived(item.contentLang !== lang);
    // "lead" opens the page and carries the takeaways; "sm" sits beside it with the title only
    const TITLE_SIZE = { sm: "text-lg", md: "text-xl", lead: "text-2xl md:text-4xl" };
    let date = $derived(
        new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "medium" }).format(
            new Date(`${item.date}T00:00:00Z`),
        ),
    );
</script>

<!-- Danto-style card: soft grey block, pill category, serif headline; yellow only as hover underline -->
<article
    class="group bg-base-200 rounded-box flex h-full flex-col {size === 'sm'
        ? 'p-5'
        : size === 'lead'
          ? 'p-6 md:p-8'
          : 'p-6'}"
>
    <div class="text-base-content/60 mb-3 flex items-center gap-2 text-xs">
        <a
            href={item.category.url}
            class="bg-base-100 hover:bg-primary hover:text-primary-content rounded-full px-3 py-1 font-medium transition-colors"
        >
            {item.category.topLabel ? `${item.category.topLabel} › ` : ""}{item.category.label}
        </a>
        {#if foreign}
            <span title={t(lang, "noTranslation", { lang: localeNameIn[lang][lang] })}>
                {localeNameIn[lang][item.contentLang]}
            </span>
        {/if}
    </div>
    <h3 class={`leading-snug text-balance ${TITLE_SIZE[size]}`} lang={item.contentLang}>
        <a href={item.url} class="group-hover:link-mark" data-sveltekit-reload={foreign ? "" : undefined}>
            {item.title}
        </a>
    </h3>
    {#if size !== "sm"}
        <p
            class={`text-secondary leading-relaxed ${size === "lead" ? "mt-3" : "mt-2 line-clamp-3 text-sm"}`}
            lang={item.contentLang}
        >
            {item.summary}
        </p>
    {/if}
    {#if size === "lead" && item.takeaways.length}
        <div class="border-primary mt-6 border-s-4 ps-4" lang={item.contentLang}>
            <p class="text-sm font-semibold">{t(item.contentLang, "takeaways")}</p>
            <ul class="mt-2 list-disc space-y-1.5 ps-4">
                {#each item.takeaways as takeaway (takeaway)}<li>{takeaway}</li>{/each}
            </ul>
        </div>
    {/if}
    <p class="text-secondary mt-auto pt-4 text-xs">
        <time datetime={item.date}>{date}</time> · {t(lang, "minutesRead", { n: item.readingMinutes })}
    </p>
</article>
