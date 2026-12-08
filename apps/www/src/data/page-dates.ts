import { blogPosts } from './blog-posts.ts';

/**
 * Last meaningful content change of each page, used as <lastmod> in the sitemap.
 * Update a page's date when its copy changes; do not bump dates on unrelated deploys,
 * or search engines stop trusting the field. Blog posts use their own updated/date fields.
 */
const pageDates: Record<string, string> = {
  '/': '2026-12-08',
  '/servicios/': '2026-12-08',
  '/zonas/': '2026-12-08',
  '/blog/': '2026-11-20',
  '/trabajos/': '2026-12-08',
  '/contacto/': '2026-12-08',
  '/nosotros/': '2026-12-08',
  '/aviso-legal/': '2026-12-08',
  '/privacidad/': '2026-12-08',
  '/terminos-y-condiciones/': '2026-12-08',
  '/servicios/pintura/': '2026-12-08',
  '/servicios/hidrolavado/': '2026-12-08',
  '/servicios/gas/': '2026-12-08',
  '/servicios/electricidad/': '2026-12-08',
  '/servicios/plomeria/': '2026-12-08',
  '/servicios/planos/': '2026-12-08',
  '/servicios/fumigaciones/': '2026-12-08',
  '/servicios/jardineria/': '2026-12-08',
  '/servicios/herreria/': '2026-12-08',
  '/servicios/durlock/': '2026-12-08',
  '/servicios/carpinteria/': '2026-12-08',
  '/servicios/movimientos-de-suelo/': '2026-12-08',
  '/zonas/pinamar/': '2026-12-08',
  '/zonas/carilo/': '2026-12-08',
  '/zonas/valeria-del-mar/': '2026-12-08',
  '/zonas/ostende/': '2026-12-08'
};

for (const post of blogPosts) {
  pageDates[`/blog/${post.slug}/`] = post.updated ?? post.date;
}

/** Returns the YYYY-MM-DD lastmod for an absolute page URL, or undefined if unknown. */
export const lastmodFor = (url: string): string | undefined => pageDates[new URL(url).pathname];
