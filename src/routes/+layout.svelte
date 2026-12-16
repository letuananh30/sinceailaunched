<script lang="ts">
    import "@fontsource/be-vietnam-pro/400.css";
    import "@fontsource/be-vietnam-pro/500.css";
    import "@fontsource/be-vietnam-pro/600.css";
    import "@fontsource/be-vietnam-pro/700.css";
    import "@fontsource/noto-serif/700.css";
    import latin400 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-400-normal.woff2?url";
    import latin600 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-600-normal.woff2?url";
    import vi400 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-400-normal.woff2?url";
    import vi600 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-600-normal.woff2?url";
    import serifLatin700 from "@fontsource/noto-serif/files/noto-serif-latin-700-normal.woff2?url";
    import serifVi700 from "@fontsource/noto-serif/files/noto-serif-vietnamese-700-normal.woff2?url";
    import "#lib/styles/app.css";

    let { children } = $props();

    // Body text, interface labels and serif headlines: fetched with the HTML instead of after the CSS is parsed.
    const preloadFonts = [latin400, vi400, latin600, vi600, serifLatin700, serifVi700];
</script>

<svelte:head>
    {#each preloadFonts as href (href)}
        <link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" {href} />
    {/each}
</svelte:head>

{@render children()}
