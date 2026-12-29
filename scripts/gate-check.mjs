#!/usr/bin/env node
/**
 * Prueft dist/ auf das Analytics-Consent-Gate und die Sitemap.
 * Aufruf: node scripts/gate-check.mjs
 */
import { readdirSync, statSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
if (!existsSync(dist)) { console.error('dist/ fehlt — erst npm run build'); process.exit(1); }

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const GA4 = readFileSync(join(process.cwd(), 'src/data/site.ts'), 'utf8').match(/ga4Id\s*=\s*'([^']+)'/)?.[1];
if (!GA4) { console.error('ga4Id nicht in src/data/site.ts gefunden'); process.exit(1); }

const html = walk(dist).filter((f) => f.endsWith('.html') && !f.endsWith('404.html'));
let fail = 0;
for (const f of html) {
  const h = readFileSync(f, 'utf8');
  const nid = h.split(GA4).length - 1;
  const ndefault = (h.match(/consent['"]?\s*,\s*['"]default/g) || []).length;
  const ngtm = h.split('GTM-').length - 1;
  const statLoad = (h.match(/<script[^>]+src=["']https:\/\/www\.googletagmanager/g) || []).length;
  const nDrop = h.split('dropAnalyticsCookies').length - 1;
  if (nid !== 1 || ndefault !== 1 || ngtm !== 0 || statLoad !== 0 || nDrop < 2) {
    fail++;
    console.log('FAIL', f.replace(dist, ''), { nid, ndefault, ngtm, statLoad, nDrop });
  }
}
console.log(`Gate: ${html.length} Seiten geprueft, ${fail} Fehler, ID ${GA4}`);

// Sitemap
const sm = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
const urls = (sm.match(/<loc>/g) || []).length;
const idx = readFileSync(join(dist, 'sitemap-index.xml'), 'utf8').includes('sitemap-0.xml');
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8').includes('sitemap-index.xml');
console.log(`Sitemap: ${urls} URLs, index=${idx}, robots=${robots}`);
process.exit(fail ? 1 : 0);
