import type { APIRoute } from 'astro';
import { aktiveEintraege, alleBranchen, alleOrte } from '../lib/data';

const base = 'https://schaureinweb.de';

/** Sitemap: nur aktive Einträge, nur belegte Branchen und Orte, nur indexierbare Seiten. */
export const GET: APIRoute = async () => {
  const [eintraege, branchen, orte] = await Promise.all([aktiveEintraege(), alleBranchen(), alleOrte()]);
  const paths: string[] = ['/', '/verzeichnis/', '/branchen/', '/orte/', '/apps/', '/impressum/', '/datenschutz/'];
  const usedB = new Set(eintraege.flatMap((e) => e.data.branchen));
  const usedO = new Set(eintraege.map((e) => e.data.ort).filter((x): x is string => Boolean(x)));
  for (const b of branchen) if (usedB.has(b.id)) paths.push(`/branchen/${b.id}/`);
  for (const o of orte) if (usedO.has(o.id)) paths.push(`/orte/${o.id}/`);
  for (const e of eintraege) paths.push(`/verzeichnis/${e.id}/`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
