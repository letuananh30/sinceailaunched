<script lang="ts">
    import { siteUrl } from "#lib/i18n.js";
    import { jsonLdScript } from "#lib/json-ld.js";

    let { items }: { items: { label: string; url: string }[] } = $props();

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

<!-- On small screens only the first and last crumbs stay visible -->
<nav class="breadcrumbs text-base-content/60 py-0 text-sm" aria-label="Breadcrumb">
    <ul>
        {#each items as item, index (item.url)}
            <li class={index > 0 && index < items.length - 1 ? "max-sm:hidden" : ""}>
                {#if index < items.length - 1}
                    <a href={item.url}>{item.label}</a>
                {:else}
                    <span aria-current="page">{item.label}</span>
                {/if}
            </li>
        {/each}
    </ul>
</nav>
