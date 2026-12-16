<script lang="ts">
    import { type Locale, t } from "#lib/i18n.js";
    import type { FilterOption } from "#lib/types.js";

    type Props = {
        options: (FilterOption & { count?: number })[];
        selected: string | null;
        lang: Locale;
        onpick: (id: string | null) => void;
    };
    let { options, selected, lang, onpick }: Props = $props();

    let chips = $derived([{ id: null, label: t(lang, "all"), count: undefined }, ...options]);
</script>

<!-- One line that swipes sideways on a phone, so the filters never push the posts down -->
<div
    class="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
    role="group"
    aria-label={t(lang, "filter")}
>
    {#each chips as chip (chip.id)}
        {@const active = selected === chip.id}
        <button
            type="button"
            class={`btn h-10 shrink-0 px-4 text-sm font-medium sm:h-9 ${active ? "btn-neutral" : "btn-quiet"}`}
            aria-pressed={active}
            onclick={() => onpick(chip.id)}
        >
            {chip.label}
            {#if chip.count !== undefined}<span class="text-xs font-normal opacity-75">{chip.count}</span>{/if}
        </button>
    {/each}
</div>
