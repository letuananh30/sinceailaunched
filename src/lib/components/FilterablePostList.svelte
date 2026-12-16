<script lang="ts">
    import { onMount } from "svelte";

    import FilterChips from "./FilterChips.svelte";
    import PostCard from "./PostCard.svelte";
    import { goto } from "$app/navigation";
    import { type Locale, t } from "#lib/i18n.js";
    import type { FilterOption, ListItem } from "#lib/types.js";

    type Props = {
        items: ListItem[];
        options: FilterOption[];
        lang: Locale;
        pageSize?: number;
        /** Keys already shown elsewhere on the page; left out until the reader picks a filter */
        shownAbove?: string[];
    };
    let { items, options, lang, pageSize = 6, shownAbove = [] }: Props = $props();

    const PARAM = "category";
    let selected = $state<string | null>(null);
    let shown = $state(pageSize);

    let filtered = $derived(
        selected
            ? items.filter((item) => item.categoryPath.includes(selected!))
            : items.filter((item) => !shownAbove.includes(item.key)),
    );
    // A choice that leads to an empty list is not offered
    let choices = $derived(
        options
            .map((option) => ({
                ...option,
                count: items.filter((item) => item.categoryPath.includes(option.id)).length,
            }))
            .filter(({ count }) => count > 0),
    );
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

{#if choices.length}
    <div class="mb-5">
        <FilterChips options={choices} {selected} {lang} onpick={choose} />
        <p class="sr-only" aria-live="polite">{selected ? t(lang, "postsCount", { n: filtered.length }) : ""}</p>
    </div>
{/if}

{#if filtered.length === 0}
    <div class="border-base-300 rounded-box border border-dashed p-8 text-center">
        <!-- With no filter on there is nothing to clear: the section simply has no posts yet -->
        <p class="text-base-content/70">{t(lang, selected ? "emptyFilter" : "noPostsYet")}</p>
        {#if selected}
            <button type="button" class="btn btn-quiet mt-3" onclick={() => choose(null)}>
                {t(lang, "clearFilter")}
            </button>
        {/if}
    </div>
{:else}
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each visible as item (item.key)}
            <PostCard {item} {lang} />
        {/each}
    </div>
    {#if filtered.length > shown}
        <div class="mt-6 text-center">
            <button type="button" class="btn btn-quiet" onclick={() => (shown += pageSize)}>
                {t(lang, "showMore", { n: Math.min(pageSize, filtered.length - shown) })}
            </button>
        </div>
    {/if}
{/if}
