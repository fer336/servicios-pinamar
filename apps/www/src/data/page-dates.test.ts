import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { blogPosts } from './blog-posts.ts';
import { lastmodFor } from './page-dates.ts';
import { servicePages } from './service-pages.ts';
import { zones } from './zones.ts';

// S1: every page in the sitemap carries an honest <lastmod>, so search engines
// know which pages changed. A new page without a date fails here.
const staticPaths = [
  '/', '/servicios/', '/zonas/', '/blog/', '/trabajos/', '/contacto/', '/nosotros/',
  '/aviso-legal/', '/privacidad/', '/terminos-y-condiciones/'
];
const paths = [
  ...staticPaths,
  ...servicePages.map((service) => `/servicios/${service.slug}/`),
  ...zones.map((zone) => `/zonas/${zone.slug}/`),
  ...blogPosts.map((post) => `/blog/${post.slug}/`)
];

for (const path of paths) {
  const date = lastmodFor(`https://www.serviciospinamar.com${path}`);
  assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/, `missing lastmod for ${path}`);
}

// A blog post's lastmod is its own update date, or its publication date.
for (const post of blogPosts) {
  assert.equal(lastmodFor(`https://www.serviciospinamar.com/blog/${post.slug}/`), post.updated ?? post.date);
}

// The sitemap integration uses these dates.
const config = readFileSync(fileURLToPath(new URL('../../astro.config.mjs', import.meta.url)), 'utf8');
assert.match(config, /lastmodFor/, 'astro.config.mjs must set lastmod through lastmodFor');

// S1: meta descriptions stay within the length Google shows (about 160 chars).
for (const service of servicePages) {
  assert.ok(service.description.length <= 160, `${service.slug}: description too long (${service.description.length})`);
}
for (const zone of zones) {
  assert.ok(zone.description.length <= 160, `zona ${zone.slug}: description too long (${zone.description.length})`);
}

console.log('page-dates: ok');
