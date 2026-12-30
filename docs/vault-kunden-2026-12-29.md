# Vault-Kundenübersicht → Verzeichnis (29.12.2026)

Quelle: `vault/vault_clients/kunden-uebersicht.md` (Stand 28.12.2026, 54 Einträge: 8 aktive Kunden,
28 ehemalige Kunden, 8 Partner, 9 Pro bono, 1 self).

## Ergebnis

- **54 Vault-Einträge** abgeglichen gegen den Verzeichnisbestand (23 Einträge vorher).
- **19** Vault-Einträge hatten schon einen Eintrag (BGMRG, Common Smartcard, DE-PACK, Dock11, FC Hüfingen,
  Freddys Gartenbedarf, Gastro-Michel, Green Lovers (3×), JC Bio Olivenöl, Kanzlei Gietemann,
  Palais de la Danse, PHOENIXSEO, Restaurant Diavolo, Soyer Holzbau, Sozietät Schmidt et Schmidt,
  Springer, ST Obst & Gemüse, Umzug Mega Aktiv, URBAN-PS) — unverändert.
- **35 neue Einträge** angelegt (34 aktiv, 1 entwurf/noindex), **11 neue Ortsseiten**.
- Zwei Bestands-Einträge stehen nicht in der Kundenübersicht: `brohl-copy-und-print-gmbh`,
  `gaststaette-erlenhof`.

## Übernommen (bekannte Daten)

Name, Ort, Branche (Vault-Branche → 6er-Raster), Website. Kurztexte aus der Website (Seitentitel) bzw.
aus der Vault-Branche; keine Marketingtexte erfunden.

Branchen-Mapping Vault → Verzeichnis:

| Vault-Branche | Verzeichnis-Branche |
|---|---|
| dienstleistung-b2b, dienstleistung-b2c, it-software-tech, gesundheit-medizin, immobilien-wohnen | dienstleistungen |
| handel-ecommerce | einkaufen |
| tourismus-gastronomie | gastronomie-lebensmittel; Freizeit/Tourismus (Finnlines, Kulturbüro) → freizeit-bildung |
| handwerk-bau, industrie-fertigung | handwerk-industrie |
| bildung-coaching | freizeit-bildung |
| (keine) | Gens der Allianz → freizeit-bildung (WoW-Gilde) |

## Lücken (später auffüllen)

- **Alle 35:** keine Straße, PLZ, Koordinaten, Telefonnummer, E-Mail.
- **Ohne Ort (4 aktiv + 1 entwurf):** PAV, UGE, Gens der Allianz, Simone B. Events,
  Johannes Christoph Moderegger. `ort` ist dafür im Schema optional geworden (Seitenkopf und Karten
  zeigen dann kein Orts-Badge, Titel ohne Ort).
- **Ohne Website (7 aktiv + 1 entwurf):** Einfach-Mitbringen, INNOVAZE MEDIA, Midifine Systems,
  Oliva4me, Wachholz Immobilien, Xerox Hamburg, Simone B. Events, Johannes Christoph Moderegger.
  Geprüft am 29.12.2026: `einfach-mitbringen.de` TLS-Fehler, `midifineshop.net`, `oliva4me.com`,
  `wachholz-immobilien.de`, `xerox-hamburg.de`, `vita-lernwerkstatt.de` kein DNS,
  `simonebevents.de` PHP-Fatal-Error, `innovaze-media.com` leitet auf telemann-medien.de um.
- **Website ergänzt, wo die Vault-Spalte „—" war, die Domain aber lebt:**
  Schwedenstube, Finnlines, PAV, Schlaadt, SIE (`aph-luebeck.de`), UGE.
- **Entwurf (noindex, nicht in Listen):** Johannes Christoph Moderegger — keine Website, keine Domain,
  kein Ort (Pro bono 2000).
- **Hinweis:** Wachholz Immobilien hat 2020 den Betrieb eingestellt (Vault-Notiz), steht als aktiver
  Eintrag ohne Website drin — bei Bedarf auf entwurf/archiviert stellen. Vault führt „Springer Nature"
  (Berlin, springernature.com); der Bestandseintrag heißt „Springer Verlag GmbH" (Heidelberg,
  springer.com) — nicht doppelt angelegt.

## Runde 1 — 29.12.2026: erste 10 Einträge ergänzt

Adresse, Koordinaten, Telefon, E-Mail, Kurztext und Langtext nachgetragen (Quelle: Impressum/Kontakt/
Über uns der jeweiligen Website, abgeglichen mit dem Netzwerk-Register von phoenixseo.de; Koordinaten
via Nominatim, 29.12.2026):

| Eintrag | Adresse | Telefon | E-Mail | Website | Logo |
|---|---|---|---|---|---|
| arbeitssicherheit-schoendienst | Ziegeleschle 1, 78183 Hüfingen | 0771 920 317 40 | info@as-schoendienst.de | ja | ja |
| balticsoft | Am Sonnenhang 5, 23730 Neustadt in Holstein | 04561 595 00 20 | office@balticsoft.de | ja | ja |
| ludwig-paehlke | Hammer Steindamm 3, 22089 Hamburg | 040 23 68 75 0 | info@ludwig-paehlke.de | ja | ja |
| schwedenstube | Lindenstraße 5a, 23558 Lübeck | 0160 93471928 | info@schwedenstube.de | ja | — |
| einfach-mitbringen | Über der Glonn 40, 85238 Petershausen | — | — | — | — |
| finnlines | Einsiedelstraße 43-45, 23554 Lübeck | 0451 1507 0 | info.de@finnlines.com | ja | ja |
| hanseatic-stock-publishing | Schönböckener Straße 28 d, 23556 Lübeck | 0451 98 90 1748 | — | ja | — |
| horizont-luebeck | Germanenweg 7, 23568 Lübeck | 0451 20207514 | info@luebeck-horizont.de | ja | — |
| hypersoft | Amtsstraße 9, 22143 Hamburg | 040 66905100 | info@hypersoft.de | ja | ja |
| innovaze-media | Friedrich-List-Straße 6, 70771 Leinfelden-Echterdingen | — | — | — | — |

- Branchenwechsel in Runde 1: Schwedenstube `einkaufen` → `freizeit-bildung` (Reiseportal),
  Hanseatic Stock Publishing `freizeit-bildung` → `recht-finanzen` (Investor Relations). Branchen-
  beschreibungen für `freizeit-bildung` und `recht-finanzen` entsprechend erweitert.
- Namen an Impressum angeglichen: „Arbeitssicherheit Schöndienst GmbH“ (vorher ohne GmbH).
- `horizont Lübeck` nutzt die aktuelle Website-Adresse Germanenweg 7 (Register führt noch Eschenburgstraße 15).
- Weiter offen bei diesen 10: Einfach-Mitbringen (Telefon/E-Mail/Website), INNOVAZE MEDIA
  (Telefon/E-Mail/Website, Insolvenz/Übernahme 2025 im Langtext vermerkt), Hanseatic (E-Mail).

## Runde 2 — 29.12.2026: Einträge 11–20 ergänzt

| Eintrag | Ort / Adresse | Telefon | E-Mail | Website | Logo |
|---|---|---|---|---|---|
| kulturbuero-hansestadt-luebeck | Schildstraße 12, 23539 Lübeck | 0451 122 4101 | kulturbuero@luebeck.de | luebeck.de/…/kulturbuero | ja (Stadtwappen) |
| midifine-systems | Hamburg, keine Adresse | 040 600 138 95 (aus Shop-Banner) | — | — | ja (Shop-Banner) |
| ms-reifencenter | Daimlerstraße 25, 23617 Stockelsdorf | 0451 20 990 42 | info@ms-reifencenter.de | ja | ja |
| oliva4me | Calle José Luis García 10, 28814 Daganzo de Arriba | — | — | — | — |
| pav | Hamburger Straße 6, 22952 Lütjensee (neu) | 04154 799 0 | info@pav.de | ja | — |
| schlaadt | Schwalbacher Straße 123, 65391 Lorch | 06726 803 0 | info@schlaadt.de | ja | ja |
| servicevalue | Dürener Straße 341, 50935 Köln | 0221 67 78 67 0 | info@servicevalue.de | ja | ja |
| sie-der-hansestadt-luebeck | Wattstraße 7, 23566 Lübeck | 0451 609 90 30 | info@aph-luebeck.de | aph-luebeck.de/de | — |
| uge | Anna-Ismair-Weg 4, 85646 Anzing (neu) | 089 92 86 13 90 | info@umzug-ganzeinfach.de | ja | — |
| vogel-advisors | Heubergredder 29 B, 22297 Hamburg | 0172 4031282 | ludwig.vogel@vogel-advisors.com (Register, nicht im Impressum) | ja | ja |

- Neue Orte: `luetjensee` (Lütjensee, Schleswig-Holstein), `anzing` (Anzing, Bayern).
- PAV ist laut eigenem Impressum Paul Albrechts Verlag GmbH in Lütjensee (nicht ohne Ort) – Ort, Adresse,
  Telefon und E-Mail nachgetragen. Name bleibt „PAV“.
- UGE: Einzelunternehmen Jürgen Chalon in Anzing; Website umzug-ganzeinfach.de ist das Portal
  „Umzug ganzeinfach“.
- Schlaadt → „Schlaadt GmbH“ (Impressum).
- Oliva4me: Koordinaten sind die Ortsmitte Daganzo de Arriba (Nominatim; Hausnummer nicht gefunden).
- Kulturbüro: Die Website der Stadt nennt die PLZ 23539 (Postfach-PLZ der Stadtverwaltung); Adresse so
  übernommen. Koordinaten zeigen auf die Schildstraße in der Innenstadt (23552).
- Midifine Systems: Telefonnummer aus dem Shop-Banner im Register-Logo (040 600 138 95), keine weitere
  Quelle; Website/Shop tot.
- Weiter offen: Midifine (Adresse, E-Mail), Oliva4me (Telefon, E-Mail, Website), kulturbuero (Website-Link
  ist die städtische Kulturbüro-Seite), PAV/Schlaadt/ServiceValue/SIE/UGE/Vogel haben keine Logos im
  Register außer den kopierten.

## Runde 3 — 29.12.2026: Einträge 21–30 ergänzt

| Eintrag | Ort / Adresse | Telefon | E-Mail | Website | Logo |
|---|---|---|---|---|---|
| wachholz-immobilien | Lübeck, ohne Adresse | — | — | — | — |
| walking-brands | Hallerstraße 76, 20146 Hamburg | 040 807 921 10 | walkthisway@walkingbrands.de | ja | — |
| wein-riegger | Werner-von-Siemens-Straße 8, 78052 Villingen-Schwenningen | 07721 70984 | wein@wein-riegger.de | ja | ja |
| xerox-hamburg | Neumühlen 15, 22763 Hamburg | — | — | — | ja |
| zahnaerzte-roeckstrasse-4 | Roeckstraße 4, 23568 Lübeck | 0451 39 73 677 | zahnaerzte@roeckstrasse4.de | ja | ja |
| maju-k | Johann-Sebastian-Bach-Straße 8, 23556 Lübeck | 0451 9299 42 19 | kontakt@maju-k.de | ja | — |
| orangemedia | Stresemannstraße 29, 22769 Hamburg | 040 226 372-0 | info@orangemedia.de | ja | ja |
| resulted-luebeck | Schlutuper Kirchstraße 5, 23568 Lübeck | 0151 2303 1020 | kontakt@resulted.de | ja | ja |
| sowespoke-ag | Eurotec-Ring 15, 47445 Moers | 02841 781 40 90 | info@sowespoke.com (Cloudflare-dekodiert) | ja | ja |
| tenshitec | Mitterweg 1a, 85290 Geisenfeld | 08452 30 63 68 0 | kontakt@tenshitec.de | ja | ja |

- Adressen aus den Impressen (aktueller als das Register): Walking Brands Hallerstraße 76 statt
  Rothenbaumchaussee 209; Maju.K Johann-Sebastian-Bach-Straße 8 statt Hansestraße 11; Resulted Schlutuper
  Kirchstraße 5 statt Hüxstraße 19.
- Wein-Riegger: Viktor Riegger GmbH, seit 1880, jetzt von Christopher und Sebastian Lauinger geführt.
- Wachholz Immobilien: Betrieb Ende 2020 eingestellt (steht so im Langtext), keine Website.
- Xerox Hamburg: nur Registerdaten (Neumühlen 15); Domain tot.
- Weiter offen: Wachholz (Adresse, Kontakt, Website), Xerox Hamburg (Telefon, E-Mail, Website),
  Walking Brands und Maju.K (Logo).

## Runde 4 — 29.12.2026: Einträge 31–35 ergänzt (alle neuen Einträge komplett)

| Eintrag | Ort / Adresse | Telefon | E-Mail | Website | Logo |
|---|---|---|---|---|---|
| wtsh | Lorentzendamm 24, 24103 Kiel | 0431 66 66 6-0 | info@wtsh.de | ja | ja |
| gens-der-allianz | ohne Ort | — | — | ja | — |
| johannes-christoph-moderegger | ohne Ort, Entwurf | — | — | — | — |
| simone-b-events | Eutiner Straße 43, 23714 Malente (neu) | 04523 201331 | info@simonebevents.de | — | — |
| vita-lernwerkstatt | Zürich, ohne Adresse | — | — | — | — |

- Neue Orte: `malente` (Malente, Schleswig-Holstein).
- WTSH: WTSH Wirtschaftsförderung und Technologietransfer Schleswig-Holstein GmbH, Kiel (Impressum).
- Simone B. Events: Adresse/Telefon aus einem Cylex-Eintrag, E-Mail aus einem Kurs-PDF auf der Domain;
  Website liefert PHP-Fatal-Error. Angebot (Tanz, Fitness, Coaching) aus Kursunterlagen und YouTube-Kanälen.
- Gens der Allianz: WoW-Gilde auf Realm Thrall (Allianz), gegründet 27.08.2009, 814 Mitglieder (Website).
- Vita-Lernwerkstatt: nur Registerdaten (Tina Lopane, Zürich), Website tot; kein Archiv-Snapshot.
- Johannes Christoph Moderegger: Autor des Buchs „Modefotografie in Deutschland 1929–1955“; bewusst
  `status: entwurf` (keine Website, kein Ort, Person).
- **Damit sind alle 35 neuen Vault-Einträge mit Kurztext und Langtext versehen.** Restlücken: siehe oben
  (Wachholz, Xerox, Midifine, Oliva4me, Einfach-Mitbringen, INNOVAZE, Simone B. Events, Hanseatic, Vita).

## Runde 5 — 29.12.2026: Altbestand (WordPress-Import) nachgezogen

**Logos ergänzt (22 Einträge):** bgmrg, common-smartcard-e-v, de-pack-gmbh-co-kg, fc-huefingen-e-v,
freddys-gartenbedarf, gastro-michel, green-lovers-catering, green-lovers-hafencity-hamburg,
green-lovers-rathaus-hamburg, jc-olivenoel, kanzlei-gietemann, palais-de-la-danse,
restaurant-diavolo-luebeck, soyer-holzbau, springer-verlag-gmbh, umzug-mega-aktiv, gaststaette-erlenhof
+ aus den Websites: dock11 (Favicon „11"), schwedenstube, horizont-luebeck, uge, sie-der-hansestadt-luebeck,
walking-brands.

- **green lovers:** Register-SVG war abgeschnitten („green love"); neu von greenlovers.de geholt und für alle
  drei Einträge gesetzt.
- **sozietaet-schmidt-et-schmidt:** Register-„logo.webp" ist ein Porträtfoto → **kein Logo gesetzt**.
- **gaststaette-erlenhof:** Bisher lag ein Gebäudefoto als Logo drin (462 KB) → durch das echte Wortlogo
  „Erlenhof" ersetzt (PNG von gaststaette-erlenhof.de).
- **dock11:** Register-Logo ist weiß auf transparent (auf weißer Kachel unsichtbar) → Favicon „11" genutzt.
- **pav:** Website-SVG ist eine „100 Jahre PAV 1925–2025"-Jubiläumsgrafik, kein Logo → nicht gesetzt.

**Langtexte ausgebaut (aus den Website-Texten):** brohl-copy-und-print-gmbh (war leer), dock11,
fc-huefingen-e-v, gastro-michel, green lovers ×3, kanzlei-gietemann, palais-de-la-danse,
umzug-mega-aktiv, common-smartcard-e-v, gaststaette-erlenhof.

**Kontaktdaten korrigiert/ergänzt (Quelle Website-Impressum):**
- Common Smartcard: Am Rottwerk 34 (statt „Am Rottwerk"), Telefon 08531 41 00 207; offizieller Name
  „Industrieverband für einheitliche Smartcard-Lösungen e. V.", Vorsitzender Ulrich Ludwig.
- FC Hüfingen: Telefon 0170 5779877 (1. Vorsitzender Karl Fritschi).
- Gastro-Michel: info@gastro-michel.de (Cloudflare-dekodiert), Geschäftsführer Michael Knipp.
- Kanzlei Gietemann: Lottbeker Platz 11 (Hausnummer ergänzt).
- Springer Verlag: Telefon 06221 487 0 (aus Springer-Impressum/Snippet); **keine E-Mail** auf der Website
  (Client-Challenge) → Lücke bleibt.
- Umzug Mega Aktiv: Website ist jetzt auf Seniorenumzüge ausgerichtet („Seniorenumzüge Lübeck & Umgebung",
  Festpreis-Garantie); Impressum nennt als Inhaberin Tonika Todorova (Register: Daniel Dimitrov),
  Adresse Seminarweg 2, 23909 Ratzeburg bestätigt. Kurztext/Langtext angepasst.

**Status:** Freddys Gartenbedarf bleibt `aktiv` (Franks Entscheidung: auch inaktive Betriebe bleiben gelistet; der Langtext nennt den nicht erreichbaren Shop). Damit 57 aktive Einträge, 1 Entwurf (Johannes Christoph Moderegger), 28 Orte, Sitemap 97 URLs.

**Weiter offen (Stand nach Runde 5):**

- **ohne Telefon (9):** einfach-mitbringen, freddys-gartenbedarf*, gens-der-allianz, innovaze-media,
  johannes-christoph-moderegger*, oliva4me, vita-lernwerkstatt, wachholz-immobilien, xerox-hamburg
- **ohne E-Mail (12):** einfach-mitbringen, freddys-gartenbedarf*, gens-der-allianz,
  hanseatic-stock-publishing, innovaze-media, johannes-christoph-moderegger*, midifine-systems, oliva4me,
  springer-verlag-gmbh, vita-lernwerkstatt, wachholz-immobilien, xerox-hamburg
- **ohne Website (10):** einfach-mitbringen, freddys-gartenbedarf*, innovaze-media,
  johannes-christoph-moderegger*, midifine-systems, oliva4me, simone-b-events, vita-lernwerkstatt,
  wachholz-immobilien, xerox-hamburg
- **ohne Logo (13):** brohl-copy-und-print-gmbh, einfach-mitbringen, gens-der-allianz,
  hanseatic-stock-publishing, innovaze-media, johannes-christoph-moderegger*, maju-k, oliva4me, pav,
  simone-b-events, sozietaet-schmidt-et-schmidt, vita-lernwerkstatt, wachholz-immobilien
- **ohne Adresse (5):** gens-der-allianz, johannes-christoph-moderegger*, midifine-systems,
  vita-lernwerkstatt, wachholz-immobilien

*) = Entwurf (`status: entwurf`).

## Runde 6 — 30.12.2026: Moderegger gelöscht

Johannes Christoph Moderegger (Person ohne Website, Ort oder Bild, Pro-bono-Buchprojekt 2000) ist auf
Wunsch ganz entfernt: `src/content/eintraege/johannes-christoph-moderegger.md` gelöscht. Kein Entwurf mehr
im Bestand. **58 Einträge-Dateien = 58 aktiv, 28 Orte, 6 Branchen, Sitemap 98 URLs.**

## Runde 7 — 30.12.2026: Link auf die PHOENIXSEO-Netzwerkseite

Neues optionales Frontmatter-Feld `netzwerk` (Slug des Eintrags unter `phoenixseo.de/network/`).
Auf der Detailseite erscheint unter dem Kontaktkasten der Link „Profil bei PHOENIXSEO ansehen ↗"
(`https://phoenixseo.de/network/<slug>`, `target="_blank"`, dazu `sameAs` im LocalBusiness-JSON-LD).
Karten und Listen bleiben unverändert; `index.json` unverändert.

- Gesetzt bei **53 von 57** Einträgen. Abweichende Slugs: `arbeitssicherheit-schoendienst` → `as-schoendienst`,
  `de-pack-gmbh-co-kg` → `de-pack`, `green-lovers-catering` / `-hafencity-hamburg` / `-rathaus-hamburg` →
  `green-lovers`, `springer-verlag-gmbh` → `springer`.
- Ohne Link: `brohl-copy-und-print-gmbh`, `gaststaette-erlenhof`, `gens-der-allianz` (keine Netzwerkseite),
  und `phoenixseo` selbst (Selbstlink weggelassen).
- `stand` der geänderten Einträge auf 2026-12-30 gesetzt.
- Grund (Frank): schaureinweb.de hat keinen Neutralitäts- oder SEO-Anspruch; der Link nützt phoenixseo.de und
  ist für Besucher eine mögliche Informationsquelle.
- Prüfung: Build 99 Seiten, Gate 98/0, Sitemap 98 URLs; Detailseite mit Link (BalticSoft) und ohne Link
  (Brohl, PHOENIXSEO) im gebauten HTML geprüft; Screenshot BalticSoft: Link sitzt sauber unter „Alle Einträge".

## Runde 8 — 30.12.2026: JSON-LD ausgebaut, /sitemap.xml als Alias

Reaktion auf Hostingers KI-Sichtbarkeits-Score (34/100). Die Kriterien zu llms.txt, MCP-Serverkarte, WebMCP,
Markdown-Antworten, Link-Header und Content-Signal bewusst nicht umgesetzt (experimentell bzw. ohne Beleg,
für ein Verzeichnis ohne Agenten-Tools unpassend). Umgesetzt sind die belastbaren Standardpunkte:

- `src/layouts/Base.astro`: eine JSON-LD `@graph` pro Seite mit `WebSite` (`#website`) und `Organization`
  (`#organization`, mit `founder` Frank Pfabigan → `sameAs` phoenixseo.de/network/phoenixseo, `contactPoint`
  Telefon/Mail aus dem Impressum). Neue Prop `schema` für seitenbezogene Knoten.
- `src/lib/schema.ts`: Builder `breadcrumbLd`, `itemListLd`, `collectionPageLd`, `absUrl`.
- Detailseiten: `LocalBusiness` (Adresse, Geo, Telefon, E-Mail, Website, `sameAs` Netzwerkprofil, neue `@id`)
  wandert in den `@graph`, dazu `BreadcrumbList`.
- Startseite: `WebPage` + `ItemList` (Branchen und Orte). `/apps/`: `CollectionPage` + `ItemList` der neun Apps.
- `/verzeichnis/`, `/branchen/`, `/branchen/<id>/`, `/orte/`, `/orte/<id>/`: `CollectionPage` + `ItemList`
  der gelisteten Seiten + `BreadcrumbList`.
- `/sitemap.xml` (`src/pages/sitemap.xml.ts`): Alias mit demselben Sitemap-Index wie `sitemap-index.xml`;
  `robots.txt` nennt jetzt beide (sitemap-index.xml und sitemap.xml).
- Prüfung: Build 99 Seiten, Gate 98/0, Sitemap 98 URLs; JSON-LD aus dem gebauten HTML geparst, Typen pro
  Seitentyp kontrolliert (WebSite, Organization, WebPage/CollectionPage/LocalBusiness, ItemList, BreadcrumbList).

