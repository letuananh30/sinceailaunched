<script lang="ts">
    import AdSlot from "#lib/components/AdSlot.svelte";
    import Breadcrumbs from "#lib/components/Breadcrumbs.svelte";
    import Newsletter from "#lib/components/Newsletter.svelte";
    import PostCard from "#lib/components/PostCard.svelte";
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);
    let post = $derived(data.post);

    const TOC_MIN_HEADINGS = 3;
    let showToc = $derived(post.toc.length >= TOC_MIN_HEADINGS);

    const formatDate = (iso: string) =>
        new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "long" }).format(
            new Date(`${iso}T00:00:00Z`),
        );
</script>

<Seo
    {lang}
    title={post.title}
    description={post.summary}
    alternates={data.alternates}
    type="article"
    jsonLd={data.jsonLd}
    image={data.ogImage} />

<div class="container py-8">
    <Breadcrumbs items={data.breadcrumbs} />

    <div class="mt-6 gap-12 lg:grid lg:grid-cols-[minmax(0,70ch)_16rem]">
        <!-- Only post bodies are indexed for search; summary and top-level category feed results and filters -->
        <article data-pagefind-body data-pagefind-meta="key:{data.postKey}">
            <span hidden data-pagefind-filter="category">{data.topCategory}</span>
            <header class="mb-8">
                <h1 class="text-3xl leading-tight font-bold md:text-4xl">{post.title}</h1>
                <p class="text-base-content/70 mt-4 text-lg md:text-xl" data-pagefind-meta="summary">{post.summary}</p>
                <p class="text-base-content/50 mt-4 text-sm" data-pagefind-ignore>
                    {t(lang, "published")} <time datetime={post.date}>{formatDate(post.date)}</time>
                    {#if post.updated}
                        · {t(lang, "updated")} <time datetime={post.updated}>{formatDate(post.updated)}</time>
                    {/if}
                    · {t(lang, "minutesRead", { n: post.readingMinutes })}
                </p>
            </header>

            {#if showToc}
                <details class="border-base-300 rounded-box mb-8 border p-4 lg:hidden" data-pagefind-ignore>
                    <summary class="cursor-pointer font-medium">{t(lang, "toc")}</summary>
                    <ul class="mt-2 space-y-1 text-sm">
                        {#each post.toc as entry (entry.id)}
                            <li class={entry.depth === 3 ? "ps-4" : ""}><a class="link" href="#{entry.id}">{entry.text}</a></li>
                        {/each}
                    </ul>
                </details>
            {/if}

            <div class="article-body">
                <!-- eslint-disable-next-line svelte/no-at-html-tags -- rendered from our own Markdown at build time -->
                {@html post.bodyBefore}
                {#if post.bodyAfter}
                    <AdSlot {lang} placement="inArticle" />
                    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
                    {@html post.bodyAfter}
                {/if}
            </div>

            {#if data.tags.length}
                <div class="mt-10 flex flex-wrap items-center gap-2">
                    <span class="text-base-content/60 text-sm">{t(lang, "tags")}:</span>
                    {#each data.tags as tag (tag.id)}
                        <a href={tag.url} class="badge badge-outline hover:badge-primary">#{tag.label}</a>
                    {/each}
                </div>
            {/if}

            <div class="mt-10">
                <Newsletter {lang} />
            </div>
        </article>

        <aside class="hidden lg:block">
            <div class="sticky top-24 space-y-6">
                {#if showToc}
                    <nav aria-label={t(lang, "toc")}>
                        <p class="text-base-content/60 mb-2 text-xs font-semibold tracking-wide uppercase">{t(lang, "toc")}</p>
                        <ul class="space-y-1.5 text-sm">
                            {#each post.toc as entry (entry.id)}
                                <li class={entry.depth === 3 ? "ps-3" : ""}>
                                    <a class="hover:text-primary" href="#{entry.id}">{entry.text}</a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                {/if}
                <AdSlot {lang} placement="sidebar" height={600} />
            </div>
        </aside>
    </div>

    {#if data.related.length}
        <section class="mt-16" aria-labelledby="related-heading">
            <h2 id="related-heading" class="mb-4 text-xl font-semibold">{t(lang, "related")}</h2>
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {#each data.related as item (item.key)}
                    <PostCard {item} {lang} />
                {/each}
            </div>
        </section>
    {/if}
</div>
