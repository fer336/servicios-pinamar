import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { legalHolder } from './legal-holder.ts';

// Meta Business Verification matches the site against the ARCA registration,
// so the holder data must be filled in and shown on every page and legal page.
assert.equal(legalHolder.name, 'Cassera Fernando Ariel');
assert.equal(legalHolder.cuit, '23-35946257-3');
assert.equal(legalHolder.address, 'Corbeta Belfast 1422, Valeria del Mar (7167), Provincia de Buenos Aires, Argentina');
assert.equal(legalHolder.email, 'info@serviciospinamar.com');

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

// The shared footer keeps the contact email but never shows the holder's
// personal name, CUIT or home address; those stay on the legal pages only.
const footer = read('../components/Footer.astro');
assert.equal(/legalHolder\.(name|cuit|address)/.test(footer), false);
assert.equal(footer.includes('Corbeta Belfast'), false);
assert.match(footer, /mailto:\$\{legalHolder\.email\}/);

// Legal and contact pages identify the holder instead of a generic "Pinamar" domicile.
const legalNotice = read('../pages/aviso-legal/index.astro');
assert.match(legalNotice, /legalHolder\.name/);
assert.match(legalNotice, /legalHolder\.cuit/);
assert.equal(legalNotice.includes('con domicilio en Pinamar, Provincia de Buenos Aires'), false);

const privacy = read('../pages/privacidad/index.astro');
assert.match(privacy, /legalHolder\.email/);
assert.equal(privacy.includes('exclusivamente a través de WhatsApp'), false);

assert.match(read('../pages/contacto/index.astro'), /mailto:\$\{legalHolder\.email\}/);

// The LocalBusiness schema carries the same identity.
const layout = read('../layouts/BaseLayout.astro');
assert.match(layout, /legalName: legalHolder\.name/);
assert.match(layout, /taxID: legalHolder\.cuit/);
assert.match(layout, /email: legalHolder\.email/);
