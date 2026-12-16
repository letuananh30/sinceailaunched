<script lang="ts">
    import { type Locale, localeBadge, localeName, t } from "#lib/i18n.js";
    import type { ListItem } from "#lib/types.js";

    let { item, lang, size = "md" }: { item: ListItem; lang: Locale; size?: "md" | "lg" } = $props();

    let foreign = $derived(item.contentLang !== lang);
    let date = $derived(
        new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "medium" }).format(
            new Date(`${item.date}T00:00:00Z`),
        ),
    );
</script>

<article class="group border-base-300 hover:border-primary/40 flex h-full flex-col rounded-box border p-5 transition-colors">
    <div class="text-base-content/60 mb-2 flex items-center gap-2 text-xs">
        <a href={item.category.url} class="hover:text-primary font-medium">{item.category.label}</a>
        {#if foreign}
            <span
                class="badge badge-outline badge-xs"
                title={t(lang, "noTranslation", { lang: localeName[lang] })}>{localeBadge[item.contentLang]}</span>
        {/if}
    </div>
    <h3 class={`font-semibold leading-snug ${size === "lg" ? "text-xl" : "text-lg"}`} lang={item.contentLang}>
        <a href={item.url} class="group-hover:text-primary transition-colors" data-sveltekit-reload={foreign ? "" : undefined}
            >{item.title}</a>
    </h3>
    <p class="text-base-content/70 mt-2 line-clamp-3 text-sm" lang={item.contentLang}>{item.summary}</p>
    <p class="text-base-content/50 mt-auto pt-4 text-xs">
        <time datetime={item.date}>{date}</time> · {t(lang, "minutesRead", { n: item.readingMinutes })}
    </p>
</article>
