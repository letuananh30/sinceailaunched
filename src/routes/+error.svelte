<script lang="ts">
    import { page } from "$app/state";
    import Logo from "#lib/components/Logo.svelte";
    import { localeFromPath, localize, t } from "#lib/i18n.js";

    let lang = $derived(localeFromPath(page.url.pathname));
</script>

<svelte:head><title>{page.status} | Since AI Launched</title></svelte:head>

<header class="border-base-300 border-b">
    <div class="container flex h-16 items-center">
        <a href={localize(lang, "/")} aria-label={t(lang, "home")} data-sveltekit-reload><Logo /></a>
    </div>
</header>
<main class="container py-24 text-center">
    <p class="font-serif text-6xl font-bold"><span class="bg-primary text-primary-content rounded-xl px-4">{page.status}</span></p>
    <h1 class="mt-4 text-2xl font-semibold">{t(lang, "notFound")}</h1>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href={localize(lang, "/")} class="btn btn-neutral" data-sveltekit-reload>{t(lang, "backHome")}</a>
        <a href={localize(lang, "/search/")} class="btn btn-quiet" data-sveltekit-reload>
            <span class="iconify lucide--search size-4.5"></span>{t(lang, "search")}
        </a>
    </div>
</main>
