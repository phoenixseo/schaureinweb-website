export const siteName = 'SchaureinWeb';

/** GA4-Datenstrom „Verzeichnis“ (Frank, 29.12.2026). Leer = kein Banner/kein Tracking. */
export const ga4Id = 'G-NYXW3KNPK8';
export const siteUrl = 'https://schaureinweb.de';
export const siteDescription =
  'SchaureinWeb zeigt Dienstleister und Firmen nach Branche und Ort – und hat praktische Web-Tools gleich daneben.';

export interface AppInfo {
  slug: string;
  name: string;
  icon: string;
  text: string;
}

/** Die neun Web-Apps unter apps.schaureinweb.de (Stand 29.12.2026). */
export const apps: AppInfo[] = [
  { slug: 'firmenname', name: 'Firmennamen Generator', icon: '✨', text: 'Generiere kreative und einzigartige Firmennamen für dein Business.' },
  { slug: 'whatsmyip', name: 'Meine IP-Adresse', icon: '📡', text: 'Zeigt deine aktuelle öffentliche IP-Adresse an.' },
  { slug: 'sleepcalculator', name: 'Schlafrechner', icon: '😴', text: 'Berechnet optimale Schlaf- und Aufwachzeiten für maximale Erholung.' },
  { slug: 'dog_age_calculator', name: 'Hundealtersrechner', icon: '🐶', text: 'Berechnet das Alter deines Hundes in Menschenjahren – abhängig von der Größe.' },
  { slug: 'phone_number_generator', name: 'Telefonnummern Generator', icon: '📱', text: 'Generiert zufällige Telefonnummern für Testzwecke.' },
  { slug: 'notenrechner', name: 'Notenrechner', icon: '🎓', text: 'Berechnet deinen Notendurchschnitt (GPA, Punkte oder Schulnoten).' },
  { slug: 'unit_converter', name: 'Einheiten-Umrechner', icon: '🔄', text: 'Wandelt Werte zwischen verschiedenen Einheiten um.' },
  { slug: 'elf_name_generator', name: 'Elf Name Generator', icon: '🧝', text: 'Generiert einzigartige Elfen-Namen für Rollenspiel-Charaktere, Geschichten und Spiele.' },
  { slug: 'word_unscrambler', name: 'Word Unscrambler', icon: '🔤', text: 'Findet alle Wörter, die sich aus deinen Buchstaben bilden lassen – für Scrabble, Wordle und mehr.' },
];

export const appBase = 'https://apps.schaureinweb.de/';

/** Ländernamen zu ISO 3166-1 alpha-2. Weitere Länder hier ergänzen. */
export const laender: Record<string, string> = {
  DE: 'Deutschland',
  AT: 'Österreich',
  CH: 'Schweiz',
  NL: 'Niederlande',
  BE: 'Belgien',
  LU: 'Luxemburg',
  FR: 'Frankreich',
  IT: 'Italien',
  ES: 'Spanien',
  PL: 'Polen',
  DK: 'Dänemark',
  CZ: 'Tschechien',
  GB: 'Vereinigtes Königreich',
  US: 'Vereinigte Staaten',
};

export function landName(code: string): string {
  return laender[code] ?? code;
}

/** 2026-12-29 -> 29.12.2026 */
export function formatDatum(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}
