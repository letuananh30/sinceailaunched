<script lang="ts">
    import Logo from "./Logo.svelte";
    import { type Locale, localize, t } from "#lib/i18n.js";

    let { lang }: { lang: Locale } = $props();

    let licenseUrl = $derived(`https://creativecommons.org/licenses/by-nd/4.0/${lang === "vi" ? "deed.vi" : ""}`);
</script>

<footer class="border-base-300 mt-16 border-t">
    <div class="text-base-content/70 container flex flex-col gap-2 py-8 text-sm sm:flex-row sm:items-center">
        <Logo />
        <p class="sm:ms-4">{t(lang, "tagline")}</p>
        <div class="flex gap-4 sm:ms-auto">
            <a class="link" href={localize(lang, "/about/")}>{t(lang, "about")}</a>
            <a class="link" href={localize(lang, "/rss.xml")} data-sveltekit-reload>RSS</a>
        </div>
    </div>
    <div class="text-base-content/60 container pb-8 text-xs">
        © {new Date().getFullYear()} Since AI Launched.
        {#each t(lang, "licenseNote", { license: "\u0000" }).split("\u0000") as part, index (index)}
            {#if index > 0}<a class="link" rel="license" href={licenseUrl}>CC BY-ND 4.0</a>{/if}{part}
        {/each}
    </div>
</footer>
