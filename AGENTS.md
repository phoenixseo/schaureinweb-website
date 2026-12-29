---
owner: phoenixseo
typ: privat
art: website
status: konzept
stand: 2026-12-29
---

# AGENTS.md — Schaureinweb (Verzeichnis + Apps)

Neubau von schaureinweb.de als Astro-Verzeichnis (Navigation Branche × Ort) mit Apps-Bereich.
**Konzept und Bauplan:** `vault/vault_devel/projects/schaureinweb-website/index.md` — dort steht alles
(Bestand, Datenmodell, IA, Redirects, Phasen). Erst nach Freigabe bauen.

## Material (hier im Ordner, gitignoriert)

`original/api/` — Export vom 29.12.2026: `listings.json` (23 Einträge mit Meta/Termen/Inhalt/Thumb),
`pages.json` (19), `posts.json` (3), `categories.json`, `locations.json`, `tags.json`, `media.json`,
`listings-rest.json`. `original/uploads/` — 34 Medien (7,9 MB).
Backup auf Hostinger: `~/backups/schaureinweb-de-2026-12-29.tar.gz` (161,6 MB),
`~/backups/schaureinweb-db-2026-12-29.sql.gz` (405 KB).

## Wichtig für den Umbau

- **Apps bleiben liegen, wo sie sind:** `public_html/apps.schaureinweb.de/` (29 MB, PHP) ist Docroot der
  Subdomain; Hostinger sichert nur `public_html`, auslagern ist dort nicht vorgesehen. Deshalb: vor dem
  ersten Deploy per SSH die WordPress-Dateien löschen (Liste siehe Vault-Dokument §9), Apps-Ordner stehen
  lassen; der Workflow deployt danach mit `rsync --delete --exclude 'apps.schaureinweb.de/'` und prüft per
  SSH/HTTP, dass die Subdomain weiter 200 liefert. `ads.txt` darf weg (kein Ertrag).
- Alte Eintrags-URLs bleiben `/verzeichnis/<slug>/`.
- Alte WordPress-Installation (Astra + Directorist) erst nach Live-Check entfernen, Backup vorher steht.

## Entschieden (29.12.2026)

Apps bleiben im public_html (Deploy nimmt sie aus) · **ads.txt wird gelöscht** · **eigener GA4-Datenstrom**
für schaureinweb.de (Mess-ID kommt von Frank) · **kein Featured mehr** (Feld und Block gestrichen) ·
**Adressformat einheitlich international**: `adresse.strasse/zusatz/plz` + `ort` mit `region` und
`land` (ISO 3166-1 alpha-2). Review-Befunde (29.12.2026) sind im Konzept eingearbeitet.

Raster abgestimmt 29.12.2026: 6 Sammelbranchen (§12) · „Eintrag vorschlagen“ entfällt ersatzlos.

## Stand

Phase 1 (Gerüst + Datenmodell) und Phase 2 (Content-Abgleich) gebaut. Phase 2 ist in
`docs/abgleich-2026-12-29.md` dokumentiert (22/23 Adressen gegen Kunden-Websites geprüft; Freddys bleibt
aktiv ohne Website-URL; 4 Logos in `public/logos/`; Umzug Mega Aktiv → Ratzeburg).
Phase 1, Commit `b5fa559`. `npm run import` erzeugt aus
`original/api/listings.json` die Content-Dateien (23 Einträge, 6 Branchen, 13 Orte);
`npm run build` baut 50 Seiten. Danach sind `src/content/**` die Quelle.
Astro-6-Seiten in `src/pages/`: Start, `/verzeichnis/` (Suche per JS), `/verzeichnis/<slug>/`,
`/branchen/` + `/branchen/<slug>/`, `/orte/` + `/orte/<slug>/`, `/apps/`, `/impressum/`,
`/datenschutz/`, `404`, `/index.json`.

## Stand Phase 3 (29.12.2026)

`.htaccess` (public/.htaccess), Sitemap (`sitemap-index.xml` → `sitemap-0.xml`, 50 URLs), robots.txt,
GA4 `G-NYXW3KNPK8` mit Consent-Gate (`srw-analytics`) und `outbound_click` auf `a.aussen` sind drin;
`node scripts/gate-check.mjs` prüft dist (50 Seiten, 0 Fehler). GSC-Verify braucht noch den Meta-Token von
Frank (in die GSC-Property eintragen).

## Stand Phase 4 (29.12.2026)

Live deployed: Repo `phoenixseo/schaureinweb-website`, Workflow `.github/workflows/deploy.yml`
(rsync `--delete` mit `--exclude apps.schaureinweb.de/ --exclude 'default.php*' --exclude '.private/'`),
Run `52557771200` success. apps.schaureinweb.de liefert 200, WordPress-Dateien sind weg. Der
Hostinger-Cache (LiteSpeed/hCDN) liefert für einige alte URLs noch die WP-Seite (age 13 h) — Frank
leert in hPanel; mit `?nc=<random>` ist alles korrekt.

## Offen

Hostinger-Cache leeren (Startseite und /verzeichnis/phoenixseo/ liefern noch Alt-WP, Stand 29.12.2026
18:00) · Sitemap in GSC einreichen: https://schaureinweb.de/sitemap-index.xml (GSC-Property ist seit
29.12.2026 über die Domain verifiziert, Frank). MeasureScale-Submit nicht möglich: Property `paused`
(Plan-Limit) bzw. `sc-domain:schaureinweb.de` nicht verbunden.
