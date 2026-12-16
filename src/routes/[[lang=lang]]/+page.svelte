<script lang="ts">
    import { onMount } from "svelte";

    import FilterablePostList from "#lib/components/FilterablePostList.svelte";
    import Newsletter from "#lib/components/Newsletter.svelte";
    import PostCard from "#lib/components/PostCard.svelte";
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);

    // The number is baked in at build time for crawlers, then refreshed for the reader's own clock.
    let days = $state(data.daysSinceLaunch);
    onMount(() => {
        days = Math.floor((Date.now() - Date.UTC(2022, 10, 30)) / 86_400_000);
    });
</script>

<Seo {lang} title="Since AI Launched" description={t(lang, "tagline")} alternates={data.alternates} />

<section class="border-base-300 border-b">
    <div class="container py-10 md:py-14">
        <p class="text-primary text-5xl font-bold tabular-nums md:text-6xl">
            {days.toLocaleString(lang === "vi" ? "vi-VN" : "en-US")}
        </p>
        <p class="text-base-content/70 mt-1">{t(lang, "daysSince")}</p>
        <h1 class="mt-6 max-w-2xl text-2xl font-semibold md:text-3xl">{t(lang, "tagline")}</h1>
    </div>
</section>

<div class="container space-y-14 py-10">
    <section aria-labelledby="featured-heading">
        <h2 id="featured-heading" class="mb-4 text-xl font-semibold">{t(lang, "featured")}</h2>
        <div class="grid gap-4 md:grid-cols-2">
            {#each data.featured as item (item.key)}
                <PostCard {item} {lang} size="lg" />
            {/each}
        </div>
    </section>

    <section aria-labelledby="latest-heading">
        <h2 id="latest-heading" class="mb-4 text-xl font-semibold">{t(lang, "latest")}</h2>
        <FilterablePostList items={data.latest} options={data.filterOptions} {lang} />
    </section>

    <section aria-labelledby="topics-heading">
        <h2 id="topics-heading" class="mb-4 text-xl font-semibold">{t(lang, "topics")}</h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {#each data.topics as topic (topic.id)}
                <a href={topic.url} class="border-base-300 hover:border-primary/40 rounded-box border p-5 transition-colors">
                    <div class="flex items-baseline justify-between">
                        <span class="font-semibold">{topic.label}</span>
                        <span class="text-base-content/60 text-sm">{t(lang, "postsCount", { n: topic.count })}</span>
                    </div>
                    <p class="text-base-content/60 mt-1 text-sm">{topic.children.join(" · ")}</p>
                </a>
            {/each}
        </div>
    </section>

    <Newsletter {lang} />
</div>
