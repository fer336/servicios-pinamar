import { lastmodFor } from './page-dates.ts';

const siteUrl = 'https://www.serviciospinamar.com/';
const businessRef = { '@id': `${siteUrl}#localbusiness` };
const websiteRef = { '@id': `${siteUrl}#website` };

/** Verified public profiles of the business (schema.org sameAs). Add only URLs the owner confirmed. */
export const businessSameAs = ['https://www.google.com/search?kgmid=/g/11z_3zs7ch'];

interface PageInput {
  url: string;
  title: string;
  description: string;
}

/**
 * WebSite + WebPage nodes for the page's JSON-LD graph. They tie every page to the
 * business entity, and dateModified reuses the honest sitemap date (page-dates.ts):
 * a page without a known date gets none instead of an invented one.
 */
export const pageGraph = ({ url, title, description }: PageInput) => {
  const dateModified = lastmodFor(url);
  return [
    {
      '@type': 'WebSite',
      ...websiteRef,
      url: siteUrl,
      name: 'Servicios Pinamar',
      inLanguage: 'es-AR',
      publisher: businessRef
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'es-AR',
      isPartOf: websiteRef,
      about: businessRef,
      ...(dateModified ? { dateModified } : {})
    }
  ] as const;
};
