<script>
  import Seo from '#lib/components/Seo.svelte';
  import { ogImageUrl } from '#lib/config.js';

  let { data } = $props();
  const { story, chapters, lang } = data;
</script>

<Seo title={story.title} description={story.description} image={ogImageUrl(story.thumbnailId)} />

<div class="layout">
  <h1>{story.title}</h1>
  <p>{story.description}</p>
  
  <h2>Capítulos</h2>
  <ul>
    {#each chapters as chapter}
      <li><a href="/stories/{story.slug}/{chapter.slug}">{chapter.title}</a></li>
    {/each}
  </ul>
</div>
