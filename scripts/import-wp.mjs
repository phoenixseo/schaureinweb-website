#!/usr/bin/env node
/**
 * Einmaliger Import des WordPress-Exports (Directorist, Post-Type at_biz_dir) in die
 * Content Collections: src/content/{eintraege,branchen,orte}.
 *
 * Quelle: original/api/listings.json (gitignoriert).
 * Danach sind die Dateien unter src/content die Quelle.
 *
 * Aufruf: npm run import
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Nach Phase 2 (29.12.2026) ist src/content die Quelle. Der Import ueberschreibt die
// Handpruefung -> nur noch mit --force (oder wenn der Ordner leer ist).
if (!process.argv.includes('--force') && existsSync(join(root, 'src', 'content', 'eintraege'))) {
  const existing = readdirSync(join(root, 'src', 'content', 'eintraege'));
  if (existing.length > 0) {
    console.error('Abbruch: src/content ist bereits befuellt und ab 29.12.2026 die Quelle.');
    console.error('Der Import wuerde die 23/23-Handpruefung ueberschreiben. Nur mit --force: npm run import -- --force');
    process.exit(1);
  }
}
const api = join(root, 'original', 'api');
const contentDir = join(root, 'src', 'content');

// ---------- Branchenraster (abgestimmt 29.12.2026, Konzept §12) ----------
const BRANCHEN = [
  { slug: 'gastronomie-lebensmittel', name: 'Gastronomie & Lebensmittel', reihenfolge: 10, beschreibung: 'Restaurants, Catering, Großhandel und Lebensmittel.' },
  { slug: 'dienstleistungen', name: 'Dienstleistungen', reihenfolge: 20, beschreibung: 'Agenturen, Umzüge und Services für Unternehmen und Privatleute.' },
  { slug: 'handwerk-industrie', name: 'Handwerk & Industrie', reihenfolge: 30, beschreibung: 'Holzbau, Metallbau, Verpackung und Druck.' },
  { slug: 'freizeit-bildung', name: 'Freizeit & Bildung', reihenfolge: 40, beschreibung: 'Sportvereine, Tanzschule und Verlag.' },
  { slug: 'recht-finanzen', name: 'Recht & Finanzen', reihenfolge: 50, beschreibung: 'Kanzleien und Sozietäten.' },
  { slug: 'einkaufen', name: 'Einkaufen', reihenfolge: 60, beschreibung: 'Einzelhandel und Spezialitäten.' },
];

const ZUORDNUNG = {
  'gastronomie-lebensmittel': [
    'green-lovers-catering', 'green-lovers-rathaus-hamburg', 'green-lovers-hafencity-hamburg',
    'restaurant-diavolo-luebeck', 'gaststaette-erlenhof', 'st-obst-gemuese-grosshandel', 'gastro-michel',
  ],
  'dienstleistungen': ['phoenixseo', 'urban-ps', 'dock11', 'common-smartcard-e-v', 'umzug-mega-aktiv'],
  'handwerk-industrie': ['bgmrg', 'soyer-holzbau', 'de-pack-gmbh-co-kg', 'brohl-copy-und-print-gmbh'],
  'freizeit-bildung': ['palais-de-la-danse', 'fc-huefingen-e-v', 'springer-verlag-gmbh'],
  'recht-finanzen': ['sozietaet-schmidt-et-schmidt', 'kanzlei-gietemann'],
  'einkaufen': ['freddys-gartenbedarf', 'jc-olivenoel'],
};

// ---------- Orte (Städte; Region = Bundesland/Kanton, Land = ISO-Code) ----------
const ORTE = [
  { slug: 'bad-duerrheim', name: 'Bad Dürrheim', region: 'Baden-Württemberg', land: 'DE' },
  { slug: 'berlin', name: 'Berlin', region: 'Berlin', land: 'DE' },
  { slug: 'ebersberg', name: 'Ebersberg', region: 'Bayern', land: 'DE' },
  { slug: 'hamburg', name: 'Hamburg', region: 'Hamburg', land: 'DE' },
  { slug: 'heidelberg', name: 'Heidelberg', region: 'Baden-Württemberg', land: 'DE' },
  { slug: 'huefingen', name: 'Hüfingen', region: 'Baden-Württemberg', land: 'DE' },
  { slug: 'kaiserslautern', name: 'Kaiserslautern', region: 'Rheinland-Pfalz', land: 'DE' },
  { slug: 'luebeck', name: 'Lübeck', region: 'Schleswig-Holstein', land: 'DE' },
  { slug: 'pocking', name: 'Pocking', region: 'Bayern', land: 'DE' },
  { slug: 'siegen', name: 'Siegen', region: 'Nordrhein-Westfalen', land: 'DE' },
  { slug: 'vaterstetten', name: 'Vaterstetten', region: 'Bayern', land: 'DE' },
  { slug: 'villingen-schwenningen', name: 'Villingen-Schwenningen', region: 'Baden-Württemberg', land: 'DE' },
  { slug: 'wettenberg', name: 'Wettenberg', region: 'Hessen', land: 'DE' },
];

// ---------- Adresszerlegung (Konzept §4) ----------
const STATES = new Set([
  'Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen',
  'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz',
  'Saarland', 'Sachsen', 'Sachsen-Anhalt', 'Schleswig-Holstein', 'Thüringen',
]);
const LAENDER = { 'Deutschland': 'DE', 'Österreich': 'AT', 'Schweiz': 'CH' };
const COUNTY_RE = /^(Landkreis |Kreis |Verwaltungsgemeinschaft |Verwaltungsverband |Schwarzwald-Baar-Kreis|.*-Kreis$)/;

function decodeEntities(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;|&#039;/g, "'").replace(/&nbsp;/g, ' ');
}

function htmlToText(html) {
  return decodeEntities(
    String(html ?? '')
      .replace(/<\s*br\s*\/?>/gi, '\n')
      .replace(/<\/\s*p\s*>/gi, '\n\n')
      .replace(/<\s*li[^>]*>/gi, '\n- ')
      .replace(/<[^>]+>/g, ''),
  ).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function parseAddress(raw, ortName) {
  const parts = String(raw).split(',').map((s) => s.trim()).filter(Boolean);
  const landName = parts.pop();
  const land = LAENDER[landName] ?? landName;
  let plz = '';
  if (/^\d{5}$/.test(parts[parts.length - 1] ?? '')) plz = parts.pop();
  while (COUNTY_RE.test(parts[parts.length - 1] ?? '')) parts.pop();
  let region = '';
  if (STATES.has(parts[parts.length - 1] ?? '') && parts[parts.length - 1] !== ortName) region = parts.pop();
  while (COUNTY_RE.test(parts[parts.length - 1] ?? '')) parts.pop();
  const city = parts.pop();
  if (city !== ortName) throw new Error(`Ortsname passt nicht: "${city}" != "${ortName}" (${raw})`);

  // Rest: [Name?] [Nr?] Straße [Ortsteil …]
  const rest = parts.slice();
  let number = '';
  if (rest.length > 0 && /^\d+[a-zA-Z]?$/.test(rest[0])) {
    number = rest.shift();
  } else if (rest.length >= 3 && /^\d+[a-zA-Z]?$/.test(rest[1])) {
    rest.shift(); // Firmenname (z. B. "Green Lovers")
    number = rest.shift();
  }
  let strasse = rest.shift() ?? '';
  if (number && !/\d/.test(strasse)) strasse = `${strasse} ${number}`.trim();
  // Ortsteile etc. nur übernehmen, wenn sie zur Auffindbarkeit nötig sind
  const zusatz = rest.filter((t) => /^(Gewerbegebiet|Gebäude|Haus)\b/.test(t)).join(', ');
  return { strasse, zusatz, plz, land, region };
}

function kurztextFrom(text) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= 160) return t;
  const m = t.match(/^(.{30,160}?[.!?])\s/);
  if (m) return m[1];
  let cut = t.slice(0, 160);
  cut = cut.slice(0, cut.lastIndexOf(' '));
  return cut.replace(/[,;:]+$/, '') + ' …';
}

// ---------- YAML-Schreiber (Strings als JSON-Literal, gültiges YAML) ----------
const q = (s) => JSON.stringify(String(s));
function frontmatter(obj, indent = '') {
  let out = '';
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null || v === '') continue;
    if (Array.isArray(v)) {
      if (v.length === 0) continue;
      out += `${indent}${k}: [${v.map((x) => q(x)).join(', ')}]\n`;
    } else if (v instanceof Date) {
      out += `${indent}${k}: ${q(v.toISOString().slice(0, 10))}\n`;
    } else if (typeof v === 'object') {
      out += `${indent}${k}:\n${frontmatter(v, indent + '  ')}`;
    } else if (typeof v === 'number' || typeof v === 'boolean') {
      out += `${indent}${k}: ${v}\n`;
    } else {
      out += `${indent}${k}: ${q(v)}\n`;
    }
  }
  return out;
}

// ---------- Import ----------
const listings = JSON.parse(readFileSync(join(api, 'listings.json'), 'utf8'));

// Slugs aus dem Export
const bySlug = new Map(listings.map((l) => [l.slug, l]));
for (const [branch, slugs] of Object.entries(ZUORDNUNG)) {
  for (const s of slugs) if (!bySlug.has(s)) throw new Error(`Unbekannter Eintrag in ZUORDNUNG: ${s} (${branch})`);
}
const allAssigned = Object.values(ZUORDNUNG).flat();
for (const l of listings) {
  const n = allAssigned.filter((s) => s === l.slug).length;
  if (n !== 1) throw new Error(`Eintrag ${l.slug} ist ${n}× einer Branche zugeordnet (erwartet 1)`);
}

// Ordner leeren und neu schreiben
for (const sub of ['eintraege', 'branchen', 'orte']) {
  mkdirSync(join(contentDir, sub), { recursive: true });
  rmSync(join(contentDir, sub), { recursive: true, force: true });
  mkdirSync(join(contentDir, sub), { recursive: true });
}

for (const b of BRANCHEN) {
  writeFileSync(join(contentDir, 'branchen', `${b.slug}.json`), JSON.stringify(b, null, 2) + '\n');
}
for (const o of ORTE) {
  writeFileSync(join(contentDir, 'orte', `${o.slug}.json`), JSON.stringify(o, null, 2) + '\n');
}

const ortByName = new Map(ORTE.map((o) => [o.name, o]));
const branchOf = new Map();
for (const [branch, slugs] of Object.entries(ZUORDNUNG)) for (const s of slugs) branchOf.set(s, branch);

let count = 0;
for (const l of listings) {
  const meta = l.meta ?? {};
  const first = (k) => (Array.isArray(meta[k]) ? String(meta[k][0] ?? '') : String(meta[k] ?? '')).trim();
  const ortName = l.locs.map((x) => decodeEntities(x)).find((x) => ortByName.has(x));
  if (!ortName) throw new Error(`Kein bekannter Ort in locs von ${l.slug}: ${l.locs.join('; ')}`);
  const ort = ortByName.get(ortName);

  const adr = parseAddress(decodeEntities(first('_address')), ortName);
  if (adr.land !== ort.land) throw new Error(`Land-Konflikt bei ${l.slug}: ${adr.land} vs. ${ort.land}`);

  const title = decodeEntities(l.title).trim();
  let body = htmlToText(l.content);
  if (body === title) body = ''; // nur der Name als "Inhalt" -> leerer Text
  const kurztext = kurztextFrom(body || title);
  const telefon = first('_phone').replace(/\s+/g, ' ');
  const email = first('_email');
  const website = first('_website');
  const lat = Number(first('_manual_lat'));
  const lng = Number(first('_manual_lng'));
  const tags = (l.tags ?? []).map((t) => decodeEntities(t)).filter(Boolean);

  const fm = {
    name: title,
    branchen: [branchOf.get(l.slug)],
    ort: ort.slug,
    adresse: {
      strasse: adr.strasse,
      zusatz: adr.zusatz,
      plz: adr.plz,
    },
    lat: Number.isFinite(lat) ? lat : undefined,
    lng: Number.isFinite(lng) ? lng : undefined,
    telefon: telefon || undefined,
    email: email || undefined,
    website: website || undefined,
    tags,
    status: 'aktiv',
    kurztext,
    stand: '2026-12-29',
  };
  // Adresse muss eine Straße haben
  if (!adr.strasse) delete fm.adresse;

  const md = `---\n${frontmatter(fm)}---\n\n${body}\n`;
  writeFileSync(join(contentDir, 'eintraege', `${l.slug}.md`), md);
  count++;
}

console.log(`importiert: ${count} Einträge, ${BRANCHEN.length} Branchen, ${ORTE.length} Orte`);
