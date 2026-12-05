# OFFENE_PUNKTE.md – Stand 05.12.2026

Neu aufgesetzt für den Umbau (Logo, Farben, Struktur, Leistungsseiten). Alte Fassung in der Git-Historie. Kennungen: E = Entscheidung, I = Information, A = Asset, T = Technik, R = Recht. Im Code steht an jeder offenen Stelle `[[PLATZHALTER: … (Kennung)]]`.

**Vor dem Livegang:** Suche nach `[[PLATZHALTER` in allen `.html`-Dateien muss leer sein.

## Blockiert den Livegang

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| R1 | Impressum und Datenschutz auf die GbR „Filsweb – Marko Acanfora und Nick Ostwald GbR“ umstellen (beide Gesellschafter, Anschrift, ggf. USt-IdNr.) | Einzelunternehmen Marko bleibt korrekt, solange die GbR nicht besteht | offen |
| I1 | E-Mail `info@filsweb.de` einrichten (IONOS) | `info@markoraffaele.com` bleibt im Code, Platzhalter im Schema | offen |
| T1 | Formularversand: EU-Dienst oder Versand über den Hoster; Hoster und Standort festlegen | mailto-Fallback mit ehrlichem Hinweis | offen |
| A1 | Gründerfotos Marko und Nick (hochkant 4:5, mind. 1200 px, gut belichtet, gern bei der Arbeit) | Foto-Platzhalter im gleichen Seitenverhältnis | offen |
| I2 | Kurztexte der Gründer (je 2–3 Sätze: Rolle, warum Filsweb) | Platzhalter | offen |

## Entscheidungen

| ID | Punkt | Vorschlag | Status |
|---|---|---|---|
| E1 | Hero-Headline | „Ihre Kunden suchen Sie. Wir sorgen dafür, dass sie Sie finden und jemand rangeht.“ oder „Gefunden werden. Erreichbar bleiben.“ (`copy-rules-de.md`) | offen |
| E2 | Preise zeigen? | Ab-Preise je Leistung, sobald festgelegt (Businessplan: Spannen, noch offen). Bis dahin „Festpreis nach dem Check“ | offen |
| E3 | Risikoumkehr | Nur, was gehalten wird, z. B. „monatlich kündbar“ oder „Website erst bezahlen, wenn sie online ist“ | offen |
| E4 | Antwortzeit im Formular-Erfolg | „werktags innerhalb von 24 Stunden“ nur, wenn haltbar | offen |
| E5 | Bewertungsaufsteller (`bewertungen.html`) | Als Baustein der Sichtbarkeit behalten, Texte auf „wir“ | offen |
| E6 | Instagram | Firmenprofil anlegen oder Link entfernen (privates Profil wirkt unprofessionell) | offen |

## Informationen

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| I3 | Demo: Gibt es eine zuverlässige Demo-Nummer oder Audiodatei? Plattform, Serverstandort, Aufzeichnung ja/nein | Nachgestelltes Beispielgespräch (Text-Animation), CTA „Demo anhören“ nur mit echter Audiodatei, sonst „Beispielgespräch ansehen“ | offen |
| I4 | Welche Voice-Funktionen sind getestet? (FAQ beantworten, Rückruf, Termine, Weiterleitung, bestehende Nummer per Umleitung) | Nur Grundprinzip beschreiben | offen |
| I5 | Integrationen, die wir tatsächlich anbieten (Kalender, E-Mail, CRM) | „Prüfen wir im Check“ | offen |
| I6 | Datenverarbeitung der Voice-Plattform (Anbieter, EU, AVV, Speicherdauer) | Allgemeine Antwort mit Platzhalter | offen |
| I7 | Gründungsdatum der GbR (für `foundingDate` im Schema) | Feld weglassen | offen |
| I8 | Profile für `sameAs` (Google-Unternehmensprofil, LinkedIn) | leeres Array | offen |

## Technik und Assets

| ID | Punkt | Status |
|---|---|---|
| A2 | Neues OG-Bild 1200×630 mit Logo (`_entwurf/og-vorlage.html` anpassen) | offen |
| A3 | Fettere Favicon-Variante für 16 px | offen |
| T2 | Komprimierung (gzip/Brotli) und Caching beim Hoster | offen |
| T3 | `robots.txt`, `sitemap.xml`, `llms.txt` anlegen | offen (Aufgabe für Claude Code) |

## Annahmen im Text der Startseite (Phase 2, bitte prüfen)

Keine Platzhalter, aber Aussagen, die wir aus Briefing und Textregeln abgeleitet haben. Stimmt etwas nicht, ändern oder streichen.

| ID | Stelle | Formulierung | Grundlage |
|---|---|---|---|
| P1 | Über uns | „aus Süßen und Eislingen“ | Vorschlag in `copy-rules-de.md` |
| P2 | Über uns | „Bevor Sie etwas bezahlen, sehen Sie im Check, was wir für Ihren Betrieb tun würden.“ | Check-Angebot im Briefing |
| P3 | Grundsätze | „Wir setzen auf Anbieter mit Servern in der EU und nennen Ihnen jeden Dienst, bevor es losgeht.“ | Briefing; Anbieter selbst noch offen (I6) |
| P4 | Grundsätze, Kontakt | Die Nummer +49 151 20467972 als gemeinsame Nummer „von uns beiden“ | bisherige Seite |
| P5 | Leistungen | „Nach dem Check bekommen Sie einen Festpreis.“ | Zwischenlösung zu E2 |
| P6 | Leistungen | Sichtbarkeit umfasst Einträge in Verzeichnissen „wie Gelbe Seiten und Das Örtliche“ sowie Bing und Apple Karten | Briefing, Leistung 1 |
| P7 | Hero, Demo | Fiktive Beispiele: „Gutachterbüro Muster“, Lena Brandt, Murat Yilmaz, Hausverwaltung; als „nachgestellt“ gekennzeichnet | Regel: keine erfundenen Kunden, Beispiele erkennbar |
| P8 | Check | Der Check enthält einen Testanruf „zu einer ganz normalen Zeit“ und eine Abfrage in ChatGPT | Briefing (15-Minuten-Check) |

## Außerhalb der Website (Marko/Nick)

Google-Unternehmensprofil (Gebietsunternehmen), Bing Places, Apple Business Connect, Gelbe Seiten, Das Örtliche, 11880, Yelp, LinkedIn-Firmenseite, IHK/Wirtschaftsförderung. Überall identisch: Name, Adresse, Telefon.
