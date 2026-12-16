<script lang="ts">
    import { type Locale, siteUrl, t } from "#lib/i18n.js";
    import { jsonLdScript } from "#lib/json-ld.js";

    let { items, lang }: { items: { label: string; url: string }[]; lang: Locale } = $props();

    let ldJson = $derived(
        jsonLdScript({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: items.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.label,
                item: `${siteUrl}${item.url}`,
            })),
        }),
    );
</script>

<svelte:head>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD built from our own content -->
    {@html ldJson}
</svelte:head>

<!-- On small screens the current page is left out: the headline right below says it, and a long title would be cut off -->
<nav class="breadcrumbs text-base-content/60 py-0 text-sm" aria-label={t(lang, "breadcrumb")}>
    <ul>
        {#each items as item, index (item.url)}
            <li class={index === items.length - 1 ? "max-sm:hidden" : ""}>
                {#if index < items.length - 1}
                    <a href={item.url}>{item.label}</a>
                {:else}
                    <span aria-current="page">{item.label}</span>
                {/if}
            </li>
        {/each}
    </ul>
</nav>
