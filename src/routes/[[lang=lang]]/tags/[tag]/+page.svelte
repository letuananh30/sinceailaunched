<script lang="ts">
    import Breadcrumbs from "#lib/components/Breadcrumbs.svelte";
    import PostCard from "#lib/components/PostCard.svelte";
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);
    let title = $derived(t(lang, "tagTitle", { tag: data.name }));
</script>

<Seo
    {lang}
    {title}
    description={`${title} · ${t(lang, "postsCount", { n: data.items.length })}`}
    alternates={data.alternates}
    noindex={!data.indexable} />

<div class="container py-8">
    <Breadcrumbs items={data.breadcrumbs} {lang} />
    <h1 class="mt-3 mb-1 text-3xl font-bold">#{data.name}</h1>
    <p class="text-base-content/70 mb-6 text-sm">{t(lang, "postsCount", { n: data.items.length })}</p>
    {#if data.items.length}
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {#each data.items as item (item.key)}
                <PostCard {item} {lang} />
            {/each}
        </div>
    {:else}
        <div class="border-base-300 rounded-box border border-dashed p-8 text-center">
            <p class="text-base-content/70">{t(lang, "noPostsYet")}</p>
        </div>
    {/if}
</div>
