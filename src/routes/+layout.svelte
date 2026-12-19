<script lang="ts">
    import "@fontsource/be-vietnam-pro/400.css";
    import "@fontsource/be-vietnam-pro/500.css";
    import "@fontsource/be-vietnam-pro/600.css";
    import "@fontsource/be-vietnam-pro/700.css";
    import "@fontsource-variable/literata/wght.css";
    import "@fontsource-variable/literata/wght-italic.css";
    import latin400 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-400-normal.woff2?url";
    import latin600 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-600-normal.woff2?url";
    import vi400 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-400-normal.woff2?url";
    import vi600 from "@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-600-normal.woff2?url";
    import serifLatin from "@fontsource-variable/literata/files/literata-latin-wght-normal.woff2?url";
    import serifVi from "@fontsource-variable/literata/files/literata-vietnamese-wght-normal.woff2?url";
    import "#lib/styles/app.css";

    let { children } = $props();

    // Interface labels, and the serif for headlines and article text (one variable file covers every weight):
    // fetched with the HTML instead of after the CSS is parsed. Italics load only on pages that use them.
    const preloadFonts = [latin400, vi400, latin600, vi600, serifLatin, serifVi];
</script>

<svelte:head>
    {#each preloadFonts as href (href)}
        <link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" {href} />
    {/each}
</svelte:head>

{@render children()}
