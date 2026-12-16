<script lang="ts">
    import Logo from "./Logo.svelte";
    import { type Locale, localize, t } from "#lib/i18n.js";
    import type { NavNode } from "#lib/types.js";

    let { lang, nav }: { lang: Locale; nav: NavNode[] } = $props();
</script>

<!-- Drawer with up to three collapsible levels; works without client-side JS -->
<aside class="bg-base-100 min-h-full w-80 max-w-[85vw] p-4">
    <div class="mb-4 flex items-center justify-between">
        <a href={localize(lang, "/")}><Logo /></a>
        <label for="nav-drawer" class="btn btn-ghost btn-square" aria-label={t(lang, "closeMenu")}>
            <span class="iconify lucide--x size-5"></span>
        </label>
    </div>
    <ul class="menu w-full p-0">
        {#each nav as top (top.id)}
            <li>
                {#if top.children.length}
                    <details>
                        <summary class="font-medium">{top.label}</summary>
                        <ul>
                            <li><a href={top.url}>{t(lang, "seeAll")}</a></li>
                            {#each top.children as mid (mid.id)}
                                <li>
                                    {#if mid.children.length}
                                        <details>
                                            <summary>{mid.label}</summary>
                                            <ul>
                                                <li><a href={mid.url}>{t(lang, "seeAll")}</a></li>
                                                {#each mid.children as leaf (leaf.id)}
                                                    <li><a href={leaf.url}>{leaf.label}</a></li>
                                                {/each}
                                            </ul>
                                        </details>
                                    {:else}
                                        <a href={mid.url}>{mid.label}</a>
                                    {/if}
                                </li>
                            {/each}
                        </ul>
                    </details>
                {:else}
                    <a href={top.url} class="font-medium">{top.label}</a>
                {/if}
            </li>
        {/each}
    </ul>
</aside>
