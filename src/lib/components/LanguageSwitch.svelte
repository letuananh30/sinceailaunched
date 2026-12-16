<script lang="ts">
    import { type Locale, localeBadge, localeName, locales, t } from "#lib/i18n.js";
    import type { Alternates } from "#lib/types.js";

    let { lang, alternates }: { lang: Locale; alternates: Alternates } = $props();
</script>

<!-- Only languages this page exists in are links; a missing translation says so instead of leading nowhere -->
<div class="join" role="group" aria-label="Language">
    {#each locales as code (code)}
        {#if code === lang}
            <span class="join-item btn btn-sm btn-primary pointer-events-none" aria-current="true" lang={code}
                >{localeBadge[code]}</span>
        {:else if alternates[code]}
            <a
                href={alternates[code]}
                hreflang={code}
                lang={code}
                class="join-item btn btn-sm btn-ghost"
                title={localeName[code]}
                data-sveltekit-reload>{localeBadge[code]}</a>
        {:else}
            <span
                class="join-item btn btn-sm btn-ghost btn-disabled"
                aria-disabled="true"
                title={t(lang, "noTranslation", { lang: localeName[code] })}>{localeBadge[code]}</span>
        {/if}
    {/each}
</div>
