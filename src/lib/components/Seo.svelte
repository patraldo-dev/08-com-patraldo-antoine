<script>
  import { page } from '$app/state';
  import { locale } from '#lib/i18n/index.js';
  import { SITE_NAME, SITE_ORIGIN, DEFAULT_OG_IMAGE } from '#lib/config.js';

  /**
   * Everything a page puts in <head>: <title>, description, canonical URL and the
   * Open Graph / Twitter tags behind link previews.
   *
   * Render exactly one per page, and do not also emit a <title> of your own: two
   * <svelte:head> titles fight over document.title.
   *
   * `image` may be a site-relative path or an absolute URL. Its dimensions are only
   * declared to crawlers when known: 1200×630 for the default card, or whatever is
   * passed in `imageWidth` / `imageHeight`. (`ogImageUrl()` in #lib/config crops a
   * Cloudflare Image to at most 1200×630 — smaller sources are not upscaled.)
   */
  let {
    title,
    description = '',
    image = DEFAULT_OG_IMAGE,
    imageAlt = '',
    imageWidth = '',
    imageHeight = '',
    noindex = false
  } = $props();

  // The page's own path, without query or hash, so filtered and tracking variants
  // all point at one URL.
  let canonical = $derived(SITE_ORIGIN + page.url.pathname);
  let resolvedImage = $derived(image || DEFAULT_OG_IMAGE);
  let imageUrl = $derived(new URL(resolvedImage, SITE_ORIGIN).href);
  let width = $derived(imageWidth || (resolvedImage === DEFAULT_OG_IMAGE ? '1200' : ''));
  let height = $derived(imageHeight || (resolvedImage === DEFAULT_OG_IMAGE ? '630' : ''));
  let ogLocale = $derived({ es: 'es_ES', en: 'en_US', fr: 'fr_FR' }[$locale]);
</script>

<svelte:head>
  <title>{title}</title>
  {#if description}
    <meta name="description" content={description} />
  {/if}
  <link rel="canonical" href={canonical} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {/if}

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content={ogLocale} />
  <meta property="og:title" content={title} />
  {#if description}
    <meta property="og:description" content={description} />
  {/if}
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={imageUrl} />
  {#if width && height}
    <meta property="og:image:width" content={width} />
    <meta property="og:image:height" content={height} />
  {/if}
  <meta property="og:image:alt" content={imageAlt || title} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  {#if description}
    <meta name="twitter:description" content={description} />
  {/if}
  <meta name="twitter:image" content={imageUrl} />
</svelte:head>
