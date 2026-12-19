import assert from 'node:assert/strict';
import { businessSameAs, pageGraph } from './page-schema.ts';

const siteUrl = 'https://www.serviciospinamar.com/';
const business = `${siteUrl}#localbusiness`;

// Every page publishes a WebSite + WebPage entity graph tied to the business,
// so AI search can attribute the page to Servicios Pinamar.
const [website, page] = pageGraph({
  url: `${siteUrl}servicios/pintura/`,
  title: 'Pintores en Pinamar',
  description: 'Pintura interior y exterior.'
});

assert.equal(website['@type'], 'WebSite');
assert.equal(website['@id'], `${siteUrl}#website`);
assert.equal(website.url, siteUrl);
assert.equal(website.inLanguage, 'es-AR');
assert.deepEqual(website.publisher, { '@id': business });

assert.equal(page['@type'], 'WebPage');
assert.equal(page['@id'], `${siteUrl}servicios/pintura/#webpage`);
assert.equal(page.url, `${siteUrl}servicios/pintura/`);
assert.equal(page.name, 'Pintores en Pinamar');
assert.equal(page.description, 'Pintura interior y exterior.');
assert.deepEqual(page.isPartOf, { '@id': `${siteUrl}#website` });
assert.deepEqual(page.about, { '@id': business });

// The freshness signal reuses the honest sitemap date (page-dates.ts).
assert.equal(page.dateModified, '2026-12-08');

// A page without a known date publishes no dateModified rather than inventing one.
const [, unknown] = pageGraph({ url: `${siteUrl}no-existe/`, title: 'x', description: 'y' });
assert.equal('dateModified' in unknown, false);

// The business links its verified Google Business Profile (stable kgmid URL, no tracking params).
assert.deepEqual(businessSameAs, ['https://www.google.com/search?kgmid=/g/11z_3zs7ch']);

console.log('page-schema: ok');
