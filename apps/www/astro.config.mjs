import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { lastmodFor } from './src/data/page-dates.ts';

export default defineConfig({
  site: 'https://www.serviciospinamar.com',
  integrations: [react(), sitemap({
    customPages: ['https://www.serviciospinamar.com/trabajos/'],
    // Honest per-page <lastmod> (src/data/page-dates.ts); pages without a date get none.
    serialize(item) {
      const lastmod = lastmodFor(item.url);
      return lastmod ? { ...item, lastmod } : item;
    }
  })],
  // Static build: all pages are prerendered at build time into dist/ (flat structure
  // served by nginx). /trabajos reads the API during the build via PUBLIC_API_BASE_URL
  // (defined in src/data/trabajos/api.ts): dev default http://localhost:8000,
  // production default https://cms.serviciospinamar.com.
  output: 'static',
});
