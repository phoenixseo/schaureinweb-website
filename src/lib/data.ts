import { getCollection, type CollectionEntry } from 'astro:content';

export type Eintrag = CollectionEntry<'eintraege'>;
export type Branche = CollectionEntry<'branchen'>;
export type Ort = CollectionEntry<'orte'>;

/** Alle Einträge außer archivierte (enthalten auch Entwürfe – für Seitenbau). */
export async function sichtbareEintraege(): Promise<Eintrag[]> {
  const all = await getCollection('eintraege', (e) => e.data.status !== 'archiviert');
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name, 'de'));
}

/** Nur aktive Einträge (Listen, Zählungen, Index). */
export async function aktiveEintraege(): Promise<Eintrag[]> {
  const all = await getCollection('eintraege', (e) => e.data.status === 'aktiv');
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name, 'de'));
}

export async function alleBranchen(): Promise<Branche[]> {
  const all = await getCollection('branchen');
  return all.sort((a, b) => a.data.reihenfolge - b.data.reihenfolge || a.data.name.localeCompare(b.data.name, 'de'));
}

export async function alleOrte(): Promise<Ort[]> {
  const all = await getCollection('orte');
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name, 'de'));
}
