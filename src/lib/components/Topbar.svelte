<script lang="ts">
    import LanguageSwitch from "./LanguageSwitch.svelte";
    import Logo from "./Logo.svelte";
    import { type Locale, localize, t } from "#lib/i18n.js";
    import type { Alternates, NavNode } from "#lib/types.js";

    let { lang, nav, alternates }: { lang: Locale; nav: NavNode[]; alternates: Alternates } = $props();
</script>

<header class="border-base-300 bg-base-100/95 sticky top-0 z-40 border-b backdrop-blur">
    <div class="relative container flex h-16 items-center gap-4">
        <label for="nav-drawer" class="btn btn-ghost btn-square btn-sm lg:hidden" aria-label={t(lang, "menu")}>
            <span class="iconify lucide--menu size-5"></span>
        </label>

        <a href={localize(lang, "/")} class="shrink-0" aria-label={t(lang, "home")}>
            <Logo />
        </a>

        <!-- Desktop mega menu: level 1 in the bar, levels 2 and 3 in one panel so no nested flyouts -->
        <nav class="hidden h-full lg:flex" aria-label="Categories">
            <ul class="flex h-full">
                {#each nav as top (top.id)}
                    <li class="mega-item flex h-full items-center">
                        <a
                            href={top.url}
                            class="hover:text-primary flex items-center gap-1 px-3 text-sm font-medium transition-colors">
                            {top.label}
                            {#if top.children.length}
                                <span class="iconify lucide--chevron-down size-3.5 opacity-60"></span>
                            {/if}
                        </a>
                        {#if top.children.length}
                            <div
                                class="mega-panel border-base-300 bg-base-100 invisible absolute inset-x-0 top-full translate-y-1 border-b opacity-0 shadow-lg transition-all duration-150">
                                <div class="container grid grid-cols-4 gap-x-8 gap-y-6 py-6">
                                    {#each top.children as mid (mid.id)}
                                        <div>
                                            <a
                                                href={mid.url}
                                                class="text-base-content/60 hover:text-primary text-xs font-semibold tracking-wide uppercase"
                                                >{mid.label}</a>
                                            {#if mid.children.length}
                                                <ul class="mt-2 space-y-1.5">
                                                    {#each mid.children as leaf (leaf.id)}
                                                        <li>
                                                            <a href={leaf.url} class="hover:text-primary text-sm"
                                                                >{leaf.label}</a>
                                                        </li>
                                                    {/each}
                                                </ul>
                                            {/if}
                                        </div>
                                    {/each}
                                    <div class="col-span-4">
                                        <a href={top.url} class="link link-primary text-sm">
                                            {t(lang, "seeAll")}: {top.label} →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        {/if}
                    </li>
                {/each}
            </ul>
        </nav>

        <div class="ms-auto flex items-center gap-1">
            <a
                href={localize(lang, "/search/")}
                class="btn btn-ghost btn-square btn-sm"
                aria-label={t(lang, "search")}
                title={t(lang, "search")}>
                <span class="iconify lucide--search size-4.5"></span>
            </a>
            <LanguageSwitch {lang} {alternates} />
            <button
                type="button"
                data-theme-toggle
                class="btn btn-ghost btn-square btn-sm"
                aria-label={t(lang, "toggleTheme")}
                title={t(lang, "toggleTheme")}>
                <span class="iconify lucide--sun-moon size-4.5"></span>
            </button>
        </div>
    </div>
</header>
