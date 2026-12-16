<script lang="ts">
    import { page } from "$app/state";
    import { localeFromPath, localize, t } from "#lib/i18n.js";

    let lang = $derived(localeFromPath(page.url.pathname));
</script>

<svelte:head><title>{page.status} | Since AI Launched</title></svelte:head>

<div class="container py-24 text-center">
    <p class="text-primary text-6xl font-bold">{page.status}</p>
    <h1 class="mt-4 text-2xl font-semibold">{t(lang, "notFound")}</h1>
    <a href={localize(lang, "/")} class="btn btn-primary mt-8" data-sveltekit-reload>{t(lang, "backHome")}</a>
</div>
