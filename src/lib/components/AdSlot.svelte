<script lang="ts">
    import { adsEnabled, config } from "#lib/config.js";
    import { type Locale, t } from "#lib/i18n.js";

    type Props = { lang: Locale; placement: keyof typeof config.adsense.slots; height?: number };
    let { lang, placement, height = 250 }: Props = $props();

    let slotId = $derived(config.adsense.slots[placement]);
    let live = $derived(adsEnabled() && slotId !== "");
</script>

<!-- The box keeps its size before the ad loads, so the text below never jumps (no layout shift).
     Nothing is drawn until an ad unit is configured: an empty ad box only interrupts reading. -->
{#if live}
    <aside
        data-pagefind-ignore
        class="not-prose border-base-300 bg-base-200/50 text-base-content/70 rounded-box my-8 flex flex-col items-stretch justify-center border border-dashed text-xs tracking-wide uppercase"
        style:min-height="{height}px"
        aria-label={t(lang, "ad")}
    >
        <span class="px-2 pt-1 text-[10px]">{t(lang, "ad")}</span>
        <ins
            class="adsbygoogle"
            style="display:block"
            style:min-height="{height - 20}px"
            data-ad-client={config.adsense.client}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
        ></ins>
    </aside>
{/if}
