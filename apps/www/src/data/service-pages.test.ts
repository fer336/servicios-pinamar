import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { intermediaryHeadline, intermediarySteps, intermediaryText } from './partner-copy.ts';
import { servicePages } from './service-pages.ts';

const wwwRoot = fileURLToPath(new URL('../../', import.meta.url));
const selfPath = fileURLToPath(import.meta.url);

// S1: the three new trade pages exist.
const slugs = servicePages.map((service) => service.slug as string);
for (const slug of ['herreria', 'durlock', 'carpinteria', 'electricidad']) {
  assert.ok(slugs.includes(slug), `missing service page: ${slug}`);
}

// S6: herrería covers the user's list of works.
const herreria = servicePages.find((service) => service.slug === 'herreria');
const herreriaText = JSON.stringify(herreria).toLowerCase();
for (const term of ['rejas', 'perfil c', 'caño estructural', 'frentes', 'portones corredizos', 'elevadizos', 'parrillas', 'carteles']) {
  assert.ok(herreriaText.includes(term), `herrería page must mention "${term}"`);
}

// S9: no personal gas credential block remains on any service page.
for (const service of servicePages) {
  assert.equal('credential' in service, false, `${service.slug} still publishes a personal credential`);
}

// S7: the home states the intermediary model.
const home = readFileSync(join(wwwRoot, 'src/pages/index.astro'), 'utf8');
assert.equal(intermediaryHeadline, 'Menos llamados, más soluciones.');
assert.equal(intermediaryText, 'Centralizamos la consulta, el presupuesto y la coordinación. El profesional se ocupa de lo suyo.');
assert.deepEqual(intermediarySteps.map((step) => step.title), ['Consultás', 'Verificamos y conectamos', 'El profesional trabaja y responde por su trabajo']);
assert.ok(home.includes('{intermediaryHeadline}') && home.includes('{intermediaryText}'), 'home must render the intermediary band');
// The warranty belongs to the professional, never to Servicios Pinamar.
assert.equal(/garantizamos/i.test(home + JSON.stringify(intermediarySteps)), false);

// S1: llms.txt lists the new pages.
const llms = readFileSync(join(wwwRoot, 'public/llms.txt'), 'utf8');
for (const slug of ['herreria', 'durlock', 'carpinteria']) {
  assert.ok(llms.includes(`/servicios/${slug}/`), `llms.txt must list /servicios/${slug}/`);
}

// S8 + S9: no architect mention and no personal credential anywhere in the site sources.
const textExtensions = new Set(['.ts', '.tsx', '.js', '.astro', '.css', '.json', '.txt', '.md', '.svg', '.html']);
const skipDirs = new Set(['vendor', 'node_modules']);
const forbidden = [/soliz/i, /7040/, /3316-SG/i, /arquitect/i];

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return skipDirs.has(name) ? [] : walk(path);
    return textExtensions.has(extname(name)) ? [path] : [];
  });

const offenders = [...walk(join(wwwRoot, 'src')), ...walk(join(wwwRoot, 'public'))]
  .filter((path) => path !== selfPath)
  .flatMap((path) => {
    const source = readFileSync(path, 'utf8');
    return forbidden.filter((pattern) => pattern.test(source)).map((pattern) => `${path.slice(wwwRoot.length)} ${pattern}`);
  });
assert.deepEqual(offenders, []);

// SEO: Pinamar first. The primary keyword "<service> en Pinamar" opens the title and the H1, Pinamar appears in the
// first words of the description, the lead's first sentence is about Pinamar only, and the other zones (Cariló,
// Valeria del Mar, Ostende and the rest of the coast) come after it.
const otherZones = /Cariló|Valeria|Ostende/;
for (const service of servicePages) {
  const { slug, title, h1, description, lead } = service as { slug: string; title: string; h1: string; description: string; lead: string };
  assert.match(title.slice(0, 40), /en Pinamar/, `${slug}: title must lead with "... en Pinamar"`);
  assert.ok(title.length <= 70, `${slug}: title too long (${title.length})`);
  assert.equal(otherZones.test(title), false, `${slug}: title is Pinamar only`);
  assert.match(h1, /en Pinamar/, `${slug}: H1 must say "en Pinamar"`);
  assert.equal(otherZones.test(h1), false, `${slug}: H1 is Pinamar only`);
  assert.match(description.slice(0, 60), /Pinamar/, `${slug}: description must name Pinamar first`);
  assert.ok(description.length <= 165, `${slug}: description too long (${description.length})`);
  const [firstSentence, ...rest] = lead.split(/(?<=\.)\s/);
  assert.match(firstSentence, /Pinamar/, `${slug}: lead must open with Pinamar`);
  assert.equal(otherZones.test(firstSentence), false, `${slug}: other zones go after the first sentence`);
  assert.match(rest.join(' '), /Cariló, Valeria del Mar y Ostende\.$/, `${slug}: lead must close with the rest of the coverage`);
  // seo-geo-servicios S3: coverage is exactly the four zones, never an open-ended "resto de la costa".
  assert.equal(/resto de la costa/.test(lead), false, `${slug}: lead must not claim coverage beyond the four zones`);
}

// Services the professionals do not offer: no automated/electric gates and no plastic-wood decks anywhere on the site.
const notOffered = /autom[aá]tic|automatiz|el[eé]ctric[oa]s? o autom|motor del port|instalaci[oó]n del motor|madera pl[aá]stica|wpc/i;
for (const page of servicePages) {
  assert.equal(notOffered.test(JSON.stringify(page)), false, `${page.slug}: mentions a service that is not offered`);
}
assert.equal(notOffered.test(readFileSync(join(wwwRoot, 'src/pages/index.astro'), 'utf8')), false, 'home mentions a service that is not offered');
assert.equal(notOffered.test(readFileSync(join(wwwRoot, 'public/llms.txt'), 'utf8')), false, 'llms.txt mentions a service that is not offered');

// Confirmed by the user: "si hacemos fumigación de mosquitos, destapaciones".
const pageBySlug = (slug: string) => servicePages.find((page) => page.slug === slug)!;
for (const [slug, term, section] of [['plomeria', /destapaci/i, 'destapaciones'], ['fumigaciones', /mosquito/i, 'mosquitos']] as const) {
  const page = pageBySlug(slug) as any;
  for (const field of ['title', 'description', 'h1', 'lead'] as const) assert.match(page[field], term, `${slug}: ${field} must name ${section}`);
  assert.ok(page.sections?.some((entry: { slug: string }) => entry.slug === section), `${slug}: missing section ${section}`);
  assert.ok(page.faqs.some(([question]: [string]) => term.test(question)), `${slug}: missing faq about ${section}`);
}
const homeSource = readFileSync(join(wwwRoot, 'src/pages/index.astro'), 'utf8');
assert.match(homeSource, /destapaci/i, 'home must mention destapaciones');
assert.match(homeSource, /mosquito/i, 'home must mention mosquitos');

// Electricidad: only "domiciliaria" and "obras nuevas", no detail and no license claim.
const electricidad = servicePages.find((page) => page.slug === 'electricidad') as any;
for (const field of ['title', 'description', 'h1', 'lead'] as const) {
  assert.match(electricidad[field], /domiciliaria/i, `electricidad: ${field} must say domiciliaria`);
  assert.match(electricidad[field], /obras nuevas/i, `electricidad: ${field} must say obras nuevas`);
}
assert.equal(/matricul/i.test(JSON.stringify(electricidad)), false, 'electricidad: no license claim');
assert.match(homeSource, /\/servicios\/electricidad\//, 'home must link electricidad');

// Movimientos de suelo: only the works the user confirmed ("Nivelación y relleno, Limpieza de terreno").
const suelo = servicePages.find((page) => page.slug === 'movimientos-de-suelo') as any;
assert.ok(suelo, 'missing service page: movimientos-de-suelo');
const sueloText = JSON.stringify(suelo).toLowerCase();
for (const term of ['nivelación', 'relleno', 'limpieza de terreno', 'pala mecánica']) {
  assert.ok(sueloText.includes(term), `movimientos-de-suelo must mention "${term}"`);
}
assert.equal(/excava|zanj|escombro|precio|\$/i.test(JSON.stringify(suelo)), false, 'movimientos-de-suelo: no unconfirmed works and no prices');
assert.ok(llms.includes('/servicios/movimientos-de-suelo/'), 'llms.txt must list /servicios/movimientos-de-suelo/');
assert.match(homeSource, /\/servicios\/movimientos-de-suelo\//, 'home must link movimientos de suelo');

console.log('service-pages.test.ts: ok');

// seo-geo-servicios S2: the new services show their own image, not the generic 3D poster.
for (const slug of ['herreria', 'durlock', 'electricidad', 'carpinteria', 'movimientos-de-suelo']) {
  const service = servicePages.find((page) => page.slug === slug) as { image: string; imageAlt: string };
  assert.equal(service.image, `/images/servicio-${slug}.webp`, `${slug}: must use its own image`);
  assert.ok(statSync(join(wwwRoot, 'public', service.image)).isFile(), `${slug}: image file missing`);
  assert.equal(/3D/.test(service.imageAlt), false, `${slug}: alt still describes the 3D poster`);
  assert.ok(home.includes(`image: '/images/servicio-${slug}.webp'`), `${slug}: home card must use its own image`);
}
