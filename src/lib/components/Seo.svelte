<script lang="ts">
    import { defaultLocale, type Locale, siteUrl } from "#lib/i18n.js";
    import { jsonLdScript } from "#lib/json-ld.js";
    import type { Alternates } from "#lib/types.js";

    type Props = {
        lang: Locale;
        title: string;
        description: string;
        alternates: Alternates;
        type?: "website" | "article";
        jsonLd?: Record<string, unknown>;
        /** Filtered or paged views point Google at the plain page */
        noindex?: boolean;
        /** Share image path; defaults to the site card for this language */
        image?: string;
    };

    let { lang, title, description, alternates, type = "website", jsonLd, noindex = false, image }: Props = $props();
    let imageUrl = $derived(`${siteUrl}${image ?? `/og/site/${lang}.png`}`);

    const abs = (path: string) => `${siteUrl}${path}`;
    let canonical = $derived(abs(alternates[lang] ?? "/"));
    let xDefault = $derived(alternates[defaultLocale] ?? alternates[lang]);
    let fullTitle = $derived(title === "Since AI Launched" ? title : `${title} | Since AI Launched`);
    let ldJson = $derived(jsonLd ? jsonLdScript(jsonLd) : "");
</script>

<svelte:head>
    <title>{fullTitle}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    {#if noindex}<meta name="robots" content="noindex, follow" />{/if}
    {#each Object.entries(alternates) as [code, path] (code)}
        <link rel="alternate" hreflang={code} href={abs(path!)} />
    {/each}
    {#if xDefault}<link rel="alternate" hreflang="x-default" href={abs(xDefault)} />{/if}
    <link rel="alternate" type="application/rss+xml" title="Since AI Launched" href={abs(lang === "vi" ? "/rss.xml" : `/${lang}/rss.xml`)} />
    <meta property="og:type" content={type} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:site_name" content="Since AI Launched" />
    <meta property="og:locale" content={lang === "vi" ? "vi_VN" : "en_US"} />
    <meta property="og:image" content={imageUrl} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content={imageUrl} />
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD built from our own content -->
    {@html ldJson}
</svelte:head>
