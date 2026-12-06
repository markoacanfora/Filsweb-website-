# OFFENE_PUNKTE.md – Stand 06.12.2026

Neu aufgesetzt für den Umbau (Logo, Farben, Struktur, Leistungsseiten). Alte Fassung in der Git-Historie. Kennungen: E = Entscheidung, I = Information, A = Asset, T = Technik, R = Recht. Im Code steht an jeder offenen Stelle `[[PLATZHALTER: … (Kennung)]]`.

**Vor dem Livegang:** Suche nach `[[PLATZHALTER` in allen `.html`-Dateien muss leer sein.

## Blockiert den Livegang

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| R1 | Impressum und Datenschutz auf die GbR „Filsweb – Marko Acanfora und Nick Ostwald GbR“ umstellen (beide Gesellschafter, Anschrift, ggf. USt-IdNr.) | Einzelunternehmen Marko bleibt korrekt, solange die GbR nicht besteht | offen |
| I1 | E-Mail `info@filsweb.de` einrichten (IONOS) | `info@markoraffaele.com` bleibt im Code, Platzhalter im Schema | offen |
| T1 | Formularversand: EU-Dienst oder Versand über den Hoster; Hoster und Standort festlegen | mailto-Fallback mit ehrlichem Hinweis | offen |
| A1 | Gründerfotos Marko und Nick (hochkant 4:5, mind. 1200 px, gut belichtet, gern bei der Arbeit) | Entfällt seit Runde 2 (B15): keine Gründerfotos, stattdessen Monogramme MA/NO | entfallen |
| I2 | Kurztexte der Gründer (je 2–3 Sätze: Rolle, warum Filsweb) | Platzhalter | offen |
| I9 | Direkter Kontaktweg zu Nick (Telefon oder E-Mail), oder bestätigen, dass die gemeinsame Nummer reicht | Platzhalter in der Gründerkarte | offen |

## Entscheidungen

| ID | Punkt | Vorschlag | Status |
|---|---|---|---|
| E1 | Hero-Headline | „Ihre Kunden suchen Sie. Wir sorgen dafür, dass sie Sie finden und jemand rangeht.“ oder „Gefunden werden. Erreichbar bleiben.“ (`copy-rules-de.md`) | entschieden (Runde 2): „Gefunden werden. Und keinen Anruf mehr verpassen.“ |
| E2 | Preise zeigen? | Ab-Preise je Leistung, sobald festgelegt (Businessplan: Spannen, noch offen). Bis dahin „Festpreis nach dem Check“ | offen |
| E3 | Risikoumkehr | Nur, was gehalten wird, z. B. „monatlich kündbar“ oder „Website erst bezahlen, wenn sie online ist“ | offen |
| E4 | Antwortzeit im Formular-Erfolg | „werktags innerhalb von 24 Stunden“ nur, wenn haltbar | offen |
| E5 | Bewertungsaufsteller (`bewertungen.html`) | Als Baustein der Sichtbarkeit behalten, Texte auf „wir“ | umgesetzt (Phase 4), bitte bestätigen |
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
| T3 | `robots.txt`, `sitemap.xml`, `llms.txt` anlegen | erledigt (Phase 4) |

## Annahmen im Text der Startseite (Phase 2, bitte prüfen)

Keine Platzhalter, aber Aussagen, die wir aus Briefing und Textregeln abgeleitet haben. Stimmt etwas nicht, ändern oder streichen.

| ID | Stelle | Formulierung | Grundlage |
|---|---|---|---|
| P1 | Über uns | „Wir sitzen in Süßen bei Stuttgart und arbeiten per Video und Telefon mit Betrieben in ganz Deutschland, Österreich und der Schweiz.“ | Runde 2, B5 |
| P2 | Über uns | „Bevor Sie etwas bezahlen, sehen Sie im Check, was wir für Ihren Betrieb tun würden.“ | Check-Angebot im Briefing |
| P3 | Grundsätze | „Wir setzen auf Anbieter mit Servern in der EU und nennen Ihnen jeden Dienst, bevor es losgeht.“ | Briefing; Anbieter selbst noch offen (I6) |
| P4 | Grundsätze, Kontakt | Die Nummer +49 151 20467972 als gemeinsame Nummer „von uns beiden“ | bisherige Seite |
| P5 | Leistungen | „Nach dem Check bekommen Sie einen Festpreis.“ | Zwischenlösung zu E2 |
| P6 | Leistungen | Sichtbarkeit umfasst Einträge in Verzeichnissen „wie Gelbe Seiten und Das Örtliche“ sowie Bing und Apple Karten | Briefing, Leistung 1 |
| P7 | Hero, Demo, Alltag | Erfundene Beispiele („… Muster“, Jonas Weber, Lena Brandt, Murat Yilmaz, Novak, Sabine Roth), als „Beispiel“ gekennzeichnet; Hero wechselt zwischen 10 Branchen | Regel: keine erfundenen Kunden, Beispiele erkennbar (B11) |
| P9 | Hero-Band | Situationen aus 12 Branchen („Kfz-Werkstatt unterm Auto“ usw.) als Illustration, keine Zielgruppenliste | Runde 2, B6 |
| P10 | FAQ | „Wo es passt, kommen wir auch vorbei.“ | bitte bestätigen |
| P11 | Rechner (`ki-telefonassistent.html`) | Startwerte 5 Anrufe/Woche, 300 € Auftragswert, jeder fünfte Anruf ein Auftrag; als „Beispiel, kein Durchschnitt“ gekennzeichnet | Runde 2, D1 |
| P8 | Check | Der Check enthält einen Testanruf „zu einer ganz normalen Zeit“ und eine Abfrage in ChatGPT | Briefing (15-Minuten-Check) |

## Platzhalter auf den Unterseiten (Phase 4)

| Seite | Platzhalter | Bezug |
|---|---|---|
| `ki-telefonassistent.html` | Über welchen Weg die Notiz ankommt (E-Mail, SMS …) | I4 |
| `ki-telefonassistent.html` | Weitere getestete Funktionen (Öffnungszeiten beantworten, Termine, Weiterleitung) | I4 |
| `bewertungen.html` | Preis des Aufstellers | E2 |
| alle Leistungsseiten (FAQ) | dieselben Platzhalter wie auf der Startseite: Umleitung (I4), Ab-Preise (E2), Laufzeit (E3), Datenverarbeitung (I6) | – |

## Annahmen im Text der Unterseiten (Phase 4, bitte prüfen)

| ID | Seite | Formulierung | Grundlage |
|---|---|---|---|
| U1 | Sichtbarkeit | „ChatGPT greift bei lokalen Fragen häufig auf Bing und Branchenverzeichnisse zurück.“ | ChatGPT-Suche nutzt einen Bing-basierten Index (Skill `ai-seo`); keine eigene Messung |
| U2 | Sichtbarkeit | Eine eigene Seite pro Leistung des Kunden (Beispiel Reifenwechsel, Klimaservice, HU-Vorbereitung) gehört zum Website-Paket | Briefing, Leistung 1; Umfang je Angebot offen |
| U3 | Sichtbarkeit (FAQ) | „Platz 1 kann niemand seriös versprechen“; im Check halten wir den Ausgangsstand fest | Regel: keine Übertreibungen |
| U4 | KI-Telefonassistent | Zusatzfragen (Kennzeichen, Wohnungsadresse) „legen wir mit Ihnen fest“ | Demo-Branchen; Konfigurierbarkeit noch nicht bestätigt (I4) |
| U5 | KI-Telefonassistent | „Zurückrufen, beraten und Termine zusagen machen weiter Sie und Ihr Team.“ | Nur getestete Funktionen nennen (I4); ändern, falls Terminbuchung kommt |
| U6 | Komplettsystem | Änderungen (z. B. Betriebsurlaub) einmal melden, wir tragen sie auf Website, Google-Profil und im Assistenten nach | Briefing „gemeinsame Daten“; setzt laufende Betreuung voraus |
| U7 | Komplettsystem (FAQ) | Einstieg mit nur einem Baustein möglich, der andere später | Startseite „einzeln oder zusammen“ |
| U8 | Check | Ablauf in drei Schritten wie auf der Startseite, Ergebnisgespräch 15 Minuten | Briefing (15-Minuten-Check) |
| U9 | Bewertungsaufsteller | Aufsteller auch einzeln ohne Website erhältlich; Anfrage läuft über das Check-Formular (eigenes Formular der alten Seite entfernt) | alte Seite, E5 |
| U10 | Bewertungsaufsteller | Beispiel „4,8 Sterne bei vierzig Bewertungen“ ersetzt durch „viele aktuelle Bewertungen“, „Drei Sekunden“ gestrichen | Regel: keine unbelegten Zahlen |
| U11 | `robots.txt` | Auch Trainings-Crawler (GPTBot, ClaudeBot, Google-Extended) sind freigegeben | SKILL.md verlangt die Freigabe; Opt-out wäre eine bewusste Entscheidung |
| U12 | Startseite (Abschluss), Check | „Es meldet sich Marko Acanfora oder Nick Ostwald, so schnell wie möglich.“ | Critique Phase 5; Antwortzeit offen (E4), daher „so schnell wie möglich“ aus `copy-rules-de.md` |
| U13 | Bewertungsaufsteller | Skizze des Aufstellers mit „Bewerten Sie uns bei Google“ und „Handy hier dranhalten“ | Zeichnung, kein Produktfoto; Aufdruck des echten Aufstellers bitte prüfen |
| U14 | Komplettsystem | Skizze „Ihre Angaben → Website, Google-Profil, Telefonassistent“ | Text der Seite (U6) |

## Außerhalb der Website (Marko/Nick)

Google-Unternehmensprofil (Gebietsunternehmen), Bing Places, Apple Business Connect, Gelbe Seiten, Das Örtliche, 11880, Yelp, LinkedIn-Firmenseite, IHK/Wirtschaftsförderung. Überall identisch: Name, Adresse, Telefon.
