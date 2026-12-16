<script lang="ts">
    import { afterNavigate } from "$app/navigation";
    import { page } from "$app/state";
    import Footer from "#lib/components/Footer.svelte";
    import MobileNav from "#lib/components/MobileNav.svelte";
    import Topbar from "#lib/components/Topbar.svelte";
    import { adsEnabled, config } from "#lib/config.js";
    import { localeName, t } from "#lib/i18n.js";
    import type { Alternates } from "#lib/types.js";

    let { data, children } = $props();

    let alternates = $derived((page.data.alternates ?? {}) as Alternates);

    afterNavigate(({ type, shallow }) => {
        // The drawer is a plain checkbox, so a client-side page change would leave it covering the new page
        const drawer = document.getElementById("nav-drawer") as HTMLInputElement | null;
        if (drawer && type !== "enter" && !shallow) drawer.checked = false;
        // Shallow URL updates (filters, search query) keep the same page and its translations
        if (type !== "enter" && !shallow) (window as Window & { salLangHint?: () => void }).salLangHint?.();
    });
</script>

<svelte:head>
    {#if adsEnabled()}
        <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={config.adsense.client}"
            crossorigin="anonymous"></script>
        <!-- Fills the ad units; works on article pages that ship no app JS -->
        <script src="/js/ads.js" defer></script>
    {/if}
</svelte:head>

<!-- First stop for keyboard users: past the menu, whose panels hold dozens of links -->
<a
    href="#main"
    class="btn btn-neutral fixed start-4 top-3 z-[60] -translate-y-20 focus:translate-y-0"
    >{t(data.lang, "skipToContent")}</a>

<div class="drawer">
    <!-- The menu button only exists below lg, so the checkbox it toggles leaves the tab order there too;
         its focus ring is drawn on the button (daisyUI .drawer-button) -->
    <input id="nav-drawer" type="checkbox" class="drawer-toggle lg:hidden" autocomplete="off" aria-label={t(data.lang, "menu")} />
    <div class="drawer-content flex min-h-screen flex-col">
        <Topbar lang={data.lang} nav={data.nav} {alternates} />
        <!-- Filled by /js/lang-hint.js when the reader's browser prefers a language this page also exists in.
             It floats over the bottom edge, so appearing after load never pushes the page down. -->
        <div
            id="lang-hint"
            hidden
            data-texts={JSON.stringify({
                vi: { text: t("vi", "langHint"), open: t("vi", "langHintOpen"), dismiss: t("vi", "dismiss") },
                en: { text: t("en", "langHint"), open: t("en", "langHintOpen"), dismiss: t("en", "dismiss") },
            })}
            data-names={JSON.stringify(localeName)}
            class="border-base-300 bg-base-100 fixed inset-x-0 bottom-0 z-40 border-t shadow-lg">
        </div>
        <main id="main" tabindex="-1" class="flex-1 outline-none">
            {@render children()}
        </main>
        <Footer lang={data.lang} />
    </div>
    <div class="drawer-side z-50">
        <label for="nav-drawer" aria-label={t(data.lang, "closeMenu")} class="drawer-overlay"></label>
        <MobileNav lang={data.lang} nav={data.nav} {alternates} />
    </div>
</div>
