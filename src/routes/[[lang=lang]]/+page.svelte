<script lang="ts">
    import { onMount } from "svelte";

    import FilterablePostList from "#lib/components/FilterablePostList.svelte";
    import Newsletter from "#lib/components/Newsletter.svelte";
    import PostCard from "#lib/components/PostCard.svelte";
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);
    let [lead, ...others] = $derived(data.featured);

    // The number is baked in at build time for crawlers, then refreshed for the reader's own clock.
    let days = $state(data.daysSinceLaunch);
    onMount(() => {
        days = Math.floor((Date.now() - Date.UTC(2022, 10, 30)) / 86_400_000);
    });
</script>

<Seo {lang} title="Since AI Launched" description={t(lang, "tagline")} alternates={data.alternates} />

<!-- One short band: what the site is about, then straight to the posts -->
<section>
    <div class="container flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-10">
        <h1 class="max-w-2xl text-3xl leading-tight text-balance md:text-4xl">{t(lang, "tagline")}</h1>
        <p class="flex shrink-0 items-center gap-3">
            <span class="bg-primary text-primary-content rounded-xl px-3 font-serif text-3xl font-bold tabular-nums md:text-4xl">{days.toLocaleString(lang === "vi" ? "vi-VN" : "en-US")}</span>
            <span class="text-secondary max-w-44 text-sm">{t(lang, "daysSince")}</span>
        </p>
    </div>
</section>

<div class="container space-y-14 py-8">
    {#if lead}
        <section aria-labelledby="featured-heading">
            <h2 id="featured-heading" class="mb-6 text-2xl md:text-3xl">{t(lang, "featured")}</h2>
            <div class="grid gap-4 lg:grid-cols-3">
                <div class="lg:col-span-2"><PostCard item={lead} {lang} size="lead" /></div>
                <div class="grid gap-4 sm:max-lg:grid-cols-3">
                    {#each others as item (item.key)}
                        <PostCard {item} {lang} size="sm" />
                    {/each}
                </div>
            </div>
        </section>
    {/if}

    <section aria-labelledby="latest-heading">
        <h2 id="latest-heading" class="mb-6 text-2xl md:text-3xl">{t(lang, "latest")}</h2>
        <FilterablePostList items={data.latest} options={data.filterOptions} {lang} shownAbove={data.featured.map((item) => item.key)} />
    </section>

    <section aria-labelledby="topics-heading">
        <h2 id="topics-heading" class="mb-6 text-2xl md:text-3xl">{t(lang, "topics")}</h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {#each data.topics as topic (topic.id)}
                <a href={topic.url} class="group bg-base-200 hover:bg-base-300 rounded-box p-6 transition-colors">
                    <div class="flex items-baseline justify-between">
                        <span class="group-hover:link-mark font-serif text-lg font-bold">{topic.label}</span>
                        <span class="text-base-content/60 text-sm">{t(lang, "postsCount", { n: topic.count })}</span>
                    </div>
                    <p class="text-secondary mt-1 text-sm">{topic.children.join(" · ")}</p>
                </a>
            {/each}
        </div>
    </section>

    <Newsletter {lang} />
</div>
