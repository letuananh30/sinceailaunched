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
    <Breadcrumbs items={data.breadcrumbs} {lang} />

    <div class="mt-6 gap-12 lg:grid lg:grid-cols-[minmax(0,70ch)_16rem]">
        <!-- Only post bodies are indexed for search; summary and top-level category feed results and filters -->
        <article data-pagefind-body data-pagefind-meta="key:{data.postKey}">
            <span hidden data-pagefind-filter="category">{data.topCategory}</span>
            <header class="mb-8">
                <h1 class="text-3xl leading-tight font-bold text-balance md:text-4xl">{post.title}</h1>
                <p class="text-base-content/70 mt-4 text-lg md:text-xl" data-pagefind-meta="summary">{post.summary}</p>
                <p class="text-base-content/70 mt-4 text-sm" data-pagefind-ignore>
                    {#if post.author}{t(lang, "author")} {post.author} ·{/if}
                    {t(lang, "published")} <time datetime={post.date}>{formatDate(post.date)}</time>
                    {#if post.updated}
                        · {t(lang, "updated")} <time datetime={post.updated}>{formatDate(post.updated)}</time>
                    {/if}
                    · {t(lang, "minutesRead", { n: post.readingMinutes })}
                </p>
            </header>

            {#if post.takeaways.length}
                <section class="bg-base-200 border-primary mb-8 rounded-e-box border-s-4 p-5" aria-labelledby="takeaways-heading">
                    <h2 id="takeaways-heading" class="text-lg">{t(lang, "takeaways")}</h2>
                    <ul class="mt-2 list-disc space-y-1.5 ps-5">
                        {#each post.takeaways as takeaway (takeaway)}<li>{takeaway}</li>{/each}
                    </ul>
                </section>
            {/if}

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

            {#if post.sources.length}
                <section class="border-base-300 mt-10 border-t pt-6" aria-labelledby="sources-heading" data-pagefind-ignore>
                    <h2 id="sources-heading" class="text-lg">{t(lang, "sources")}</h2>
                    <ol class="mt-3 list-decimal space-y-2 ps-5 text-sm">
                        {#each post.sources as source (source.url)}
                            <li>
                                <a href={source.url} class="link-mark" target="_blank" rel="noopener noreferrer">{source.title}</a>
                                <span class="text-secondary">· {source.publisher}</span>
                            </li>
                        {/each}
                    </ol>
                </section>
            {/if}

            {#if data.tags.length}
                <div class="mt-8 flex flex-wrap items-center gap-2" data-pagefind-ignore>
                    <span class="text-base-content/60 text-sm">{t(lang, "tags")}:</span>
                    {#each data.tags as tag (tag.id)}
                        <a href={tag.url} class="bg-base-200 hover:bg-primary hover:text-primary-content rounded-full px-3 py-1 text-sm transition-colors">#{tag.label}</a>
                    {/each}
                </div>
            {/if}

            {#if data.next}
                <section class="mt-10" aria-labelledby="next-heading" data-pagefind-ignore>
                    <h2 id="next-heading" class="mb-4 text-2xl">{t(lang, "readNext")}</h2>
                    <PostCard item={data.next} {lang} />
                </section>
            {/if}

            <div class="mt-10 empty:hidden"><Newsletter {lang} /></div>
        </article>

        <aside class="hidden lg:block">
            <div class="sticky top-24 space-y-6">
                {#if showToc}
                    <nav aria-label={t(lang, "toc")}>
                        <p class="text-base-content/60 mb-2 text-xs font-semibold tracking-wide uppercase">{t(lang, "toc")}</p>
                        <ul class="space-y-1.5 text-sm">
                            {#each post.toc as entry (entry.id)}
                                <li class={entry.depth === 3 ? "ps-3" : ""}>
                                    <a class="hover:link-mark" href="#{entry.id}">{entry.text}</a>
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
