<script lang="ts">
    import { type Locale, localeBadge, localeName, localeNameIn, locales, t } from "#lib/i18n.js";
    import type { Alternates } from "#lib/types.js";

    let { lang, alternates }: { lang: Locale; alternates: Alternates } = $props();
</script>

<!-- Only languages this page exists in are links; a missing translation says so instead of leading nowhere -->
<div class="bg-base-200 flex items-center rounded-full p-0.5" role="group" aria-label={t(lang, "language")}>
    {#each locales as code (code)}
        {#if code === lang}
            <span class="btn btn-neutral pointer-events-none h-9 min-w-10 px-2 text-xs" aria-current="true" lang={code}
                >{localeBadge[code]}</span>
        {:else if alternates[code]}
            <a
                href={alternates[code]}
                hreflang={code}
                lang={code}
                class="btn btn-ghost h-9 min-w-10 px-2 text-xs"
                title={localeName[code]}
                data-sveltekit-reload>{localeBadge[code]}</a>
        {:else}
            <span
                class="btn btn-ghost btn-disabled h-9 min-w-10 px-2 text-xs"
                aria-disabled="true"
                title={t(lang, "noTranslation", { lang: localeNameIn[lang][code] })}>{localeBadge[code]}</span>
        {/if}
    {/each}
</div>
