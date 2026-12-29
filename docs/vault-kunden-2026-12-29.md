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
