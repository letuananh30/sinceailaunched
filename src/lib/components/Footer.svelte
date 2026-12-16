<script lang="ts">
    import Logo from "./Logo.svelte";
    import { type Locale, localeName, localeNameIn, locales, localize, t } from "#lib/i18n.js";
    import type { Alternates } from "#lib/types.js";

    let { lang, alternates }: { lang: Locale; alternates: Alternates } = $props();

    let licenseUrl = $derived(`https://creativecommons.org/licenses/by-nd/4.0/${lang === "vi" ? "deed.vi" : ""}`);

    // The other language, named in itself: this page's translation when there is one, otherwise its home page,
    // so the link never leads nowhere and says why when it cannot keep the reader on this page
    let other = $derived(locales.find((code) => code !== lang)!);
    // Pages without alternates (the error page) know nothing about translations, so they say nothing either
    let untranslated = $derived(Boolean(alternates[lang]) && !alternates[other]);
    let otherUrl = $derived(alternates[other] ?? localize(other, "/"));
</script>

<footer class="border-base-300 mt-16 border-t">
    <div class="text-base-content/70 container flex flex-col gap-2 py-8 text-sm sm:flex-row sm:items-center">
        <Logo />
        <p class="sm:ms-4">{t(lang, "tagline")}</p>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 sm:ms-auto">
            <a class="link" href={localize(lang, "/about/")}>{t(lang, "about")}</a>
            <a class="link" href={localize(lang, "/rss.xml")} data-sveltekit-reload>RSS</a>
            <!-- Full load so <html lang> and the whole layout switch language -->
            <span class="inline-flex items-center gap-1">
                <span class="iconify lucide--languages size-4" aria-hidden="true"></span>
                <a class="link" href={otherUrl} hreflang={other} lang={other} data-sveltekit-reload>
                    {localeName[other]}
                </a>
                {#if untranslated}
                    <span class="text-base-content/60 text-xs">
                        ({t(lang, "pageNoTranslation", { lang: localeNameIn[lang][other] })})
                    </span>
                {/if}
            </span>
            <!-- The label is the mode a click switches to; /js/theme.js handles the click on any [data-theme-toggle] -->
            <button type="button" data-theme-toggle class="link inline-flex items-center gap-1">
                <span class="iconify lucide--moon size-4 dark:hidden" aria-hidden="true"></span>
                <span class="iconify lucide--sun hidden size-4 dark:inline-block" aria-hidden="true"></span>
                <span class="dark:hidden">{t(lang, "darkMode")}</span>
                <span class="hidden dark:inline">{t(lang, "lightMode")}</span>
            </button>
        </div>
    </div>
    <div class="text-base-content/60 container pb-8 text-xs">
        © {new Date().getFullYear()} Since AI Launched.
        {#each t(lang, "licenseNote", { license: "\u0000" }).split("\u0000") as part, index (index)}
            {#if index > 0}<a class="link" rel="license" href={licenseUrl}>CC BY-ND 4.0</a>{/if}{part}
        {/each}
    </div>
</footer>
