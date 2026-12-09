import type { APIRoute } from 'astro';
import { getPaletteItems } from '../lib/palette';

export const prerender = true;

/**
 * The Ctrl+K destination list, served once as a static file instead of being
 * inlined into every page. The palette fetches it the first time it opens.
 */
export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await getPaletteItems()), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
    },
  });
