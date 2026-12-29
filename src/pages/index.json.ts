import type { APIRoute } from 'astro';
import { aktiveEintraege, alleBranchen, alleOrte } from '../lib/data';

/** Suchindex: nur aktive Einträge. */
export const GET: APIRoute = async () => {
  const [eintraege, branchen, orte] = await Promise.all([aktiveEintraege(), alleBranchen(), alleOrte()]);
  const bName = new Map(branchen.map((b) => [b.id, b.data.name]));
  const o = new Map(orte.map((x) => [x.id, x.data]));
  const data = eintraege.map((e) => ({
    name: e.data.name,
    slug: e.id,
    kurztext: e.data.kurztext,
    branchen: e.data.branchen.map((id) => ({ slug: id, name: bName.get(id) ?? id })),
    ort: e.data.ort
      ? {
          slug: e.data.ort,
          name: o.get(e.data.ort)?.name ?? e.data.ort,
          region: o.get(e.data.ort)?.region ?? null,
          land: o.get(e.data.ort)?.land ?? null,
        }
      : null,
    url: `/verzeichnis/${e.id}/`,
  }));
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
