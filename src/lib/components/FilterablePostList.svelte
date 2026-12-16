<script lang="ts">
    import { onMount } from "svelte";

    import PostCard from "./PostCard.svelte";
    import { goto } from "$app/navigation";
    import { type Locale, t } from "#lib/i18n.js";
    import type { FilterOption, ListItem } from "#lib/types.js";

    type Props = { items: ListItem[]; options: FilterOption[]; lang: Locale; pageSize?: number };
    let { items, options, lang, pageSize = 6 }: Props = $props();

    const PARAM = "category";
    let selected = $state<string | null>(null);
    let shown = $state(pageSize);

    let filtered = $derived(selected ? items.filter((item) => item.categoryPath.includes(selected!)) : items);
    let visible = $derived(filtered.slice(0, shown));

    // Query params cannot be read while prerendering, so the filter is restored from the URL after load.
    onMount(() => {
        const fromUrl = new URL(window.location.href).searchParams.get(PARAM);
        if (fromUrl && options.some((o) => o.id === fromUrl)) selected = fromUrl;
    });

    const choose = (id: string | null) => {
        selected = id;
        shown = pageSize;
        const url = new URL(window.location.href);
        if (id) url.searchParams.set(PARAM, id);
        else url.searchParams.delete(PARAM);
        // Shallow: updates the address bar for sharing without reloading data or moving focus/scroll
        goto(url, { shallow: true, replace: true, reset: false, state: {} });
    };
</script>

{#if options.length}
    <div class="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter">
        <button
            type="button"
            class={`btn btn-sm rounded-full ${selected === null ? "btn-primary" : "btn-outline"}`}
            aria-pressed={selected === null}
            onclick={() => choose(null)}>{t(lang, "all")}</button>
        {#each options as option (option.id)}
            <button
                type="button"
                class={`btn btn-sm rounded-full ${selected === option.id ? "btn-primary" : "btn-outline"}`}
                aria-pressed={selected === option.id}
                onclick={() => choose(option.id)}>{option.label}</button>
        {/each}
        <span class="text-base-content/60 ms-auto text-sm" aria-live="polite"
            >{t(lang, "postsCount", { n: filtered.length })}</span>
    </div>
{/if}

{#if filtered.length === 0}
    <div class="border-base-300 rounded-box border border-dashed p-8 text-center">
        <p class="text-base-content/70">{t(lang, "emptyFilter")}</p>
        <button type="button" class="btn btn-sm btn-ghost mt-3" onclick={() => choose(null)}
            >{t(lang, "clearFilter")}</button>
    </div>
{:else}
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each visible as item (item.key)}
            <PostCard {item} {lang} />
        {/each}
    </div>
    {#if filtered.length > shown}
        <div class="mt-6 text-center">
            <button type="button" class="btn btn-outline" onclick={() => (shown += pageSize)}>
                {t(lang, "seeAll")} ({filtered.length - shown})
            </button>
        </div>
    {/if}
{/if}
