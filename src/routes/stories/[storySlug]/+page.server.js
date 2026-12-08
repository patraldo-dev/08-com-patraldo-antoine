import { error } from '@sveltejs/kit';
import { CF_IMAGES_ACCOUNT_HASH } from '#lib/config.js';
import { env } from 'cloudflare:workers';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, cookies }) {
  const { storySlug } = params;

  const preferredLanguage = cookies.get('preferredLanguage') || 'es';

  // Binding is `stories_db` in wrangler.jsonc. Columns mirror what admin/stories/create writes:
  // stories(id, title, slug) and story_chapters(story_id, title, slug, order_index, artwork_id).
  const storyDb = env?.stories_db;
  const artworksDb = env?.ARTWORKS_DB;
  if (!storyDb || !artworksDb) throw error(503, 'Database connection unavailable');

  try {
    const story = await storyDb.prepare(`
      SELECT id, title, slug, created_at
      FROM stories
      WHERE slug = ?
    `)
      .bind(storySlug)
      .first();

    if (!story) {
      throw error(404, 'Story not found');
    }

    // Fetch chapters for this story
    const chaptersResult = await storyDb.prepare(`
      SELECT sc.id, sc.slug, sc.title, sc.order_index, sc.artwork_id
      FROM story_chapters sc
      WHERE sc.story_id = ?
      ORDER BY sc.order_index ASC
    `)
      .bind(story.id)
      .all();

    const chapters = chaptersResult.results || [];

    // Intro + cover come from the artwork linked to the first chapter, same as the stories index
    const firstArtworkId = chapters[0]?.artwork_id;
    const artwork = firstArtworkId
      ? await artworksDb.prepare(`
          SELECT title, display_name, story_intro, image_id, year
          FROM artworks
          WHERE id = ?
        `)
          .bind(firstArtworkId)
          .first()
      : null;

    return {
      story: {
        ...story,
        description: artwork?.story_intro || '',
        year: artwork?.year ?? null,
        thumbnailId: artwork?.image_id ?? null,
        thumbnailUrl: artwork?.image_id
          ? `https://imagedelivery.net/${CF_IMAGES_ACCOUNT_HASH}/${artwork.image_id}/gallery`
          : null
      },
      chapters,
      preferredLanguage
    };
  } catch (/** @type {any} */ err) {
    if (err.status === 404) throw err;
    console.error('Error loading story:', err);
    throw error(500, 'Failed to load story');
  }
}
