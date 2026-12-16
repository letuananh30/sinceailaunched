<script lang="ts">
    import Breadcrumbs from "#lib/components/Breadcrumbs.svelte";
    import FilterablePostList from "#lib/components/FilterablePostList.svelte";
    import Seo from "#lib/components/Seo.svelte";
    import { t } from "#lib/i18n.js";

    let { data } = $props();
    let lang = $derived(data.lang);
</script>

<Seo
    {lang}
    title={data.name}
    description={t(lang, "categoryPosts", { name: data.name })}
    alternates={data.alternates}
    noindex={!data.indexable} />

<div class="container py-8">
    <Breadcrumbs items={data.breadcrumbs} {lang} />
    <h1 class="mt-3 mb-6 text-3xl font-bold">{data.name}</h1>
    <!-- Every post is in the HTML so crawlers reach it; chips narrow to the next level down -->
    <FilterablePostList items={data.items} options={data.filterOptions} {lang} pageSize={1000} />
</div>
