# Schaureinweb — Verzeichnis-Website (Astro)

Neubau von schaureinweb.de: Verzeichnis nach **Branche** und **Ort** + Apps-Übersicht auf die
Web-Apps unter apps.schaureinweb.de.

- Konzept & Bauplan: `vault/vault_devel/projects/schaureinweb-website/index.md`
- Review (Elefant-Goldfish): `…/index-review-20261229.md`

## Befehle

```bash
npm install
npm run import    # einmalig: original/api/listings.json → src/content/{eintraege,branchen,orte}
npm run build     # 51 Seiten nach dist/
node scripts/gate-check.mjs   # Analytics-Gate + Sitemap prüfen
npm run dev
```

`original/` ist gitignoriert (WP-Export + Medien, nur als Importquelle).

## Aufbau

- `src/content.config.ts` — drei Collections mit Zod (`eintraege`, `branchen`, `orte`)
- `src/content/` — die Inhalte (nach Phase 2 die Quelle)
- `src/pages/` — Start, `/verzeichnis/`, `/branchen/`, `/orte/`, `/apps/`, `/impressum/`, `/datenschutz/`
- `src/lib/data.ts` — Collection-Helfer (nur aktive Einträge für Listen)
- `src/data/site.ts` — Site-Texte, App-Liste, Länder-Codes
- `scripts/import-wp.mjs` — Import + Adresszerlegung (Vorschlag; Phase 2 prüft 23/23 von Hand)

## Status

Phase 1 (Gerüst), 2 (Content-Abgleich) und 3 (Redirects, Sitemap, GA4-Gate) fertig. Offen: GSC-Verify
(Token von Frank), Phase 4: Go-live (Apps-Ordner bleibt, rsync mit `--exclude 'apps.schaureinweb.de/'` — siehe Konzept §9).
