<script lang="ts">
    import { onMount } from "svelte";

    import { goto } from "$app/navigation";
    import FilterChips from "#lib/components/FilterChips.svelte";
    import Seo from "#lib/components/Seo.svelte";
    import { type Locale, localeFromPath, locales, t, writtenIn } from "#lib/i18n.js";
    // Pagefind splits Vietnamese loosely; this keeps only results that really hold the query
    import { keepMatches } from "#lib/search-match.js";

    let { data } = $props();
    let lang = $derived(data.lang);

    type PagefindResult = { url: string; excerpt: string; content: string; meta: { title?: string; summary?: string; key?: string } };
    type Pagefind = {
        options: (o: Record<string, unknown>) => Promise<void>;
        init: () => Promise<void>;
        mergeIndex: (path: string, o: Record<string, unknown>) => Promise<void>;
        debouncedSearch: (
            q: string,
            o: Record<string, unknown>,
            ms: number,
        ) => Promise<{ results: { data: () => Promise<PagefindResult> }[] } | null>;
    };

    const MAX_RESULTS = 20;
    const POST_PATH = /^(\/[a-z]{2})?\/posts\//;
    let pagefind: Pagefind | null = null;
    let unavailable = $state(false);
    let query = $state("");
    let category = $state<string | null>(null);
    let results = $state<(PagefindResult & { lang: Locale })[]>([]);
    let searched = $state(false);

    onMount(async () => {
        const params = new URL(window.location.href).searchParams;
        query = params.get("q") ?? "";
        category = params.get("category");
        if (!data.hasPosts) return;
        try {
            // Built by `pagefind --site build`; absent in `vite dev`, so the import is resolved at runtime.
            const bundle = "/pagefind/pagefind.js";
            pagefind = (await import(/* @vite-ignore */ bundle)) as Pagefind;
            await pagefind.options({ excerptLength: 24 });
            await pagefind.init();
            // Posts without a translation are still findable, marked with their language like in lists.
            // Pagefind skips a merge whose path equals the primary one, so the same bundle is named by full URL.
            for (const other of locales.filter((code) => code !== lang)) {
                await pagefind.mergeIndex(`${window.location.origin}/pagefind/`, { language: other });
            }
        } catch {
            unavailable = true;
            return;
        }
        if (query) run();
    });

    const run = async () => {
        if (!pagefind) return;
        const url = new URL(window.location.href);
        if (query) url.searchParams.set("q", query);
        else url.searchParams.delete("q");
        if (category) url.searchParams.set("category", category);
        else url.searchParams.delete("category");
        goto(url, { shallow: true, replace: true, reset: false, state: {} });

        if (!query.trim()) {
            results = [];
            searched = false;
            return;
        }
        const search = await pagefind.debouncedSearch(
            query,
            { filters: category ? { category } : {} },
            200,
        );
        if (!search) return; // superseded by a newer keystroke
        const found = await Promise.all(search.results.slice(0, MAX_RESULTS * 2).map((r) => r.data()));
        const matched = keepMatches(found, query)
            .map((r) => {
                const path = new URL(r.url, window.location.origin).pathname;
                return { ...r, url: path, lang: localeFromPath(path) };
            })
            // With no post on the site Pagefind finds no data-pagefind-body and indexes every page instead
            .filter((r) => POST_PATH.test(r.url));
        // Same rule as the lists: the other language only shows when the post has no version in this one.
        const ownKeys = new Set(matched.filter((r) => r.lang === lang).map((r) => r.meta.key));
        results = matched.filter((r) => r.lang === lang || !ownKeys.has(r.meta.key)).slice(0, MAX_RESULTS);
        searched = true;
    };

    const pick = (id: string | null) => {
        category = id;
        run();
    };
</script>

<Seo {lang} title={t(lang, "search")} description={t(lang, "searchPlaceholder")} alternates={data.alternates} noindex />

<div class="container max-w-3xl py-8">
    <h1 class="mb-4 text-3xl font-bold">{t(lang, "search")}</h1>

    {#if !data.hasPosts}
        <p class="text-base-content/70">{t(lang, "noPostsYet")}</p>
    {:else if unavailable}
        <p class="alert">{t(lang, "searchUnavailable")}</p>
    {:else}
        <label class="input input-lg w-full">
            <span class="iconify lucide--search size-5 opacity-60"></span>
            <!-- svelte-ignore a11y_autofocus -->
            <input
                type="search"
                bind:value={query}
                oninput={run}
                placeholder={t(lang, "searchPlaceholder")}
                aria-label={t(lang, "search")}
                autofocus />
        </label>
        <p class="text-base-content/60 mt-2 text-sm">{t(lang, "searchHint")}</p>

        <div class="mt-4">
            <FilterChips options={data.categories} selected={category} {lang} onpick={pick} />
        </div>

        <div class="mt-6" aria-live="polite">
            {#if searched && results.length === 0}
                <p class="text-base-content/70">{t(lang, "searchNoResults", { q: query })}</p>
            {:else if searched}
                <p class="text-base-content/60 mb-3 text-sm">{t(lang, "postsCount", { n: results.length })}</p>
                <ul class="space-y-3">
                    {#each results as result (result.url)}
                        <li class="border-base-300 rounded-box border p-4">
                            <a href={result.url} class="hover:link-mark font-serif text-lg font-bold" lang={result.lang} data-sveltekit-reload>
                                {result.meta.title}
                            </a>
                            {#if result.lang !== lang}
                                <span class="text-base-content/80 ms-1 inline-flex items-center gap-1 text-xs font-medium">
                                    <span class="iconify lucide--languages size-3.5" aria-hidden="true"></span>{writtenIn[lang][result.lang]}
                                </span>
                            {/if}
                            <!-- eslint-disable-next-line svelte/no-at-html-tags -- excerpt comes from our own index, with <mark> highlights -->
                            <p class="text-base-content/70 [&_mark]:bg-primary/25 [&_mark]:text-base-content [&_mark]:rounded-sm mt-1 text-sm" lang={result.lang}>{@html result.excerpt}</p>
                        </li>
                    {/each}
                </ul>
            {/if}
        </div>
    {/if}
</div>
