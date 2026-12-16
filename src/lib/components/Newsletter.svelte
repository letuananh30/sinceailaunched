<script lang="ts">
    import { config, newsletterEnabled } from "#lib/config.js";
    import { type Locale, t } from "#lib/i18n.js";

    let { lang }: { lang: Locale } = $props();

    let action = $derived(
        `https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(config.newsletter.buttondownUsername)}`,
    );
</script>

<section class="not-prose bg-primary/5 border-primary/20 rounded-box border p-6" data-pagefind-ignore>
    <h2 class="flex items-center gap-2 text-lg font-semibold">
        <span class="iconify lucide--mail text-primary size-5"></span>{t(lang, "newsletterTitle")}
    </h2>
    <p class="text-base-content/70 mt-1">{t(lang, "newsletterBody")}</p>
    {#if newsletterEnabled()}
        <!-- A plain form post works without JS; Buttondown confirms in a new tab and by email (double opt-in) -->
        <form {action} method="post" target="_blank" class="mt-4 flex flex-col gap-2 sm:flex-row">
            <label class="input w-full sm:max-w-sm">
                <span class="sr-only">{t(lang, "newsletterEmail")}</span>
                <input type="email" name="email" required placeholder={t(lang, "newsletterEmail")} autocomplete="email" />
            </label>
            <input type="hidden" name="tag" value={lang} />
            <button type="submit" class="btn btn-primary">{t(lang, "newsletterSubmit")}</button>
        </form>
        <p class="text-base-content/50 mt-2 text-xs">{t(lang, "newsletterNote")}</p>
    {:else}
        <!-- No form until a provider is connected: a button that does nothing would mislead -->
        <p class="text-base-content/60 mt-2 text-sm">{t(lang, "newsletterSoon")}</p>
    {/if}
</section>
