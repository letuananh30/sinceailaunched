<script lang="ts">
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);
    let dateFormat = $derived(
        new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : "en-US", { dateStyle: "long", timeZone: "UTC" }),
    );
</script>

<Seo {lang} title={t(lang, "feedTitle")} description={t(lang, "feedIntro")} alternates={data.alternates} />

<div class="container grid gap-8 py-8 md:py-10 lg:grid-cols-[1fr_36rem] lg:gap-16 xl:grid-cols-[1fr_40rem]">
    <!-- The title stays beside the photos on wide screens, so the stream keeps one readable column -->
    <header class="lg:sticky lg:top-26 lg:self-start">
        <h1 class="text-4xl leading-tight text-balance lg:text-5xl xl:text-6xl">{t(lang, "feedTitle")}</h1>
        <p class="text-secondary mt-3 max-w-sm text-lg">{t(lang, "feedIntro")}</p>
    </header>

    <ul class="mx-auto w-full max-w-2xl space-y-14 lg:space-y-20">
        {#each data.entries as entry, i (entry.rows[0][0].url)}
            <li>
                <figure>
                    <!-- Widths follow the two shapes, so the photos of a row end up equally tall -->
                    <div class="rounded-box flex flex-col gap-1 overflow-hidden">
                        {#each entry.rows as row, r (r)}
                            <div class="flex gap-1">
                                {#each row as photo, j (photo.url)}
                                    <img
                                        src={photo.url}
                                        alt={photo.alt}
                                        class="bg-base-300 min-w-0 object-cover {photo.tall
                                            ? 'aspect-4/5 flex-8'
                                            : 'aspect-3/2 flex-15'}"
                                        loading={i + r === 0 ? "eager" : "lazy"}
                                        fetchpriority={i + r + j === 0 ? "high" : undefined}
                                        decoding="async"
                                    />
                                {/each}
                            </div>
                        {/each}
                    </div>
                    <figcaption class="mt-3">
                        {#if entry.date}
                            <time datetime={entry.date} class="text-secondary block text-sm">
                                {dateFormat.format(new Date(entry.date))}
                            </time>
                        {/if}
                        <p class="text-lg text-pretty">{entry.text}</p>
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</div>
