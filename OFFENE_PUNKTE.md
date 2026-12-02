# OFFENE_PUNKTE.md – fehlende Informationen, Entscheidungen, Assets

Filsweb-Website · Stand 02.12.2026 (nach Phase 1) · Branch `website-v1`

**So ist die Liste gemeint:** Jeder Punkt hat eine Kennung (E = Entscheidung, I = Information, A = Asset, T = Technik, R = Recht). Wo im Code etwas fehlt, steht dort sichtbar `[[PLATZHALTER: …]]` mit derselben Kennung. Die Spalte „Bis dahin" beschreibt, wie die Seite sich verhält, solange der Punkt offen ist. So kann Phase 2 ohne Rückfragen durchlaufen.

**Vor Phase 2 dringend:** E8 (Designrichtung), A4 (Erlaubnis für den Schriften-Download), E3 (ein Gründer oder mehrere).

---

## Entscheidungen (E)

| ID | Punkt | Warum wichtig | Bis dahin | Status |
|---|---|---|---|---|
| **E8** | **Designrichtung A, B oder C** (`DESIGN_DIRECTION.md`) | Briefing: Stopp nach Phase 1 | Empfehlung: B „Editorial" | **wartet auf Auswahl** |
| **E3** | **Ein Gründer oder mehrere?** Wer gehört dazu, mit welcher Rolle? Bleibt es beim Einzelunternehmen oder wird es eine GbR? | Die Seite spricht heute als Einzelunternehmer („ich"), das Briefing als Team („wir"). Ein „wir" ohne Team würde gegen die Regel des Briefings verstoßen, nicht größer zu wirken als die Wahrheit. | Texte in Wir-Form wie im Briefing, Gründernamen als Platzhalter, Impressum mit den heutigen (korrekten) Angaben | offen |
| E1 | Unternehmensname: bleibt es bei **Filsweb**? | Der Name steht für „Web im Filstal" und passt nur bedingt zu KI-Voice-Agents für Unternehmen aller Branchen | Filsweb. Wortmarke und Farben so angelegt, dass ein neuer Name leicht einzusetzen ist | offen |
| E2 | Domain | Canonical-Links, strukturierte Daten, E-Mail-Adresse | `https://filsweb.de` | offen |
| E4 | Dritte Säule „Website und KI-Sichtbarkeit (SEO/GEO)": ja oder nein? | Briefing 2.3 | Kleine, leicht entfernbare Karte unter „Weitere Lösungen", nicht im Hero | offen |
| E5 | Was wird aus den bisherigen Leistungen: Google-Profil, Social-Media-Betreuung, NFC-Bewertungsaufsteller (`bewertungen.html`)? | Diese Leistungen gibt es heute auf der Seite, im Briefing kommen sie nicht vor | `bewertungen.html` bleibt unverändert erreichbar. Auf der Startseite verweist nur noch ein Link unter „Weitere Lösungen" darauf. Social Media entfällt auf der Startseite | offen |
| E6 | Regionaler Bezug (Süßen, Filstal, „von Stuttgart bis Ulm") beibehalten? | Regionale Nähe schafft Vertrauen, kann aber Kunden von außerhalb abschrecken | Dezent als Vertrauensanker („Sitz in Süßen, persönlich erreichbar"), nicht als Einschränkung der Zielgruppe | offen |
| E7 | Preise auf der Seite: ab-Preis oder „im Erstgespräch"? | FAQ „Was kostet das?" | „Im Erstgespräch". Die FAQ erklärt, wovon der Preis abhängt, ohne Zahlen | offen |
| E9 | Hero-Headline | Kernaussage der Seite | Empfehlung V1 aus `WEBSITE_PLAN.md` | Bestätigung optional |

## Informationen (I)

| ID | Punkt | Warum wichtig | Bis dahin | Status |
|---|---|---|---|---|
| **I1** | **Welche Voice-Agent-Funktionen laufen heute und sind getestet?** Zum Beispiel: Anrufe annehmen, häufige Fragen beantworten, Anliegen und Kontaktdaten erfassen, Rückrufwünsche aufnehmen, an Mitarbeiter weiterleiten, Termine anfragen oder buchen, Zusammenfassung per E-Mail oder SMS | Briefing 4.3: nur Funktionen nennen, die wirklich umgesetzt und getestet sind | Die Seite beschreibt nur das Grundprinzip (annehmen, verstehen, erfassen, zusammenfassen). Alles darüber hinaus steht als Platzhalter da | offen |
| I2 | Welche Integrationen bieten wir tatsächlich an (Kalender, CRM, E-Mail, Telefonanlage)? | FAQ „Kann er mit unserer Software verbunden werden?" | Keine Produktnamen. Antwort: „Wir prüfen im Erstgespräch, was mit Ihren Systemen möglich ist" plus Platzhalter | offen |
| I3 | Kann die bestehende Rufnummer weiter genutzt werden (z. B. per Rufumleitung)? | FAQ | Platzhalter in der Antwort | offen |
| I4 | Kann ein Mitarbeiter ein laufendes Gespräch übernehmen (Live-Weiterleitung)? | FAQ, Abschnitt „Wo der Mensch übernimmt" | Formulierung „Übergabe an Ihr Team" im Sinne einer Zusammenfassung oder eines Rückrufwunschs, keine Live-Weiterleitung versprochen | offen |
| I5 | Technik und Datenverarbeitung der Voice Agents: Plattform und Anbieter, Serverstandort, Aufzeichnung ja oder nein, Speicherdauer, Auftragsverarbeitungsvertrag (AVV) | FAQ „Wie werden Daten verarbeitet?", Vertrauen, Datenschutzerklärung | Allgemeine Antwort mit Platzhalter. In dieser Claude-Umgebung ist ein Speko-Zugang (Voice-AI-Plattform) verbunden. Falls das Ihre Plattform ist, bitte bestätigen | offen |
| I6 | Demo: Stufe A (Beispielgespräch) oder B (echte Demo-Nummer, zuverlässig)? | Briefing 4.5, Beschriftung des zweiten Buttons | **Stufe A**: nachgestelltes, klar gekennzeichnetes Beispielgespräch. Button: „Beispielgespräch ansehen" | offen |
| I7 | Gründer: Namen, Rollen, Motivation, Arbeitsweise, Kurztexte | Abschnitt „Über uns" | Sichtbare Platzhalter | offen |
| I8 | Markenstory: warum gibt es das Unternehmen? | „Über uns" | Platzhalter mit Leitfragen | offen |
| I9 | Kontaktweg: Buchungskalender (Link)? Formular-Versand: Formspree (USA) oder ein EU-Weg? E-Mail-Adresse: ist `info@filsweb.de` eingerichtet? | Primärer CTA, Datenschutz | CTA führt zum Formular. Das Formular nutzt weiter den ehrlichen mailto-Fallback an `info@markoraffaele.com`. Kein Kalender-Widget | offen |
| I10 | Telefonnummer: weiterhin die Mobilnummer +49 151 20467972? | Kontakt, Anruf-Button | bleibt | offen |
| I11 | Hosting-Anbieter und Standort (EU bevorzugt) | Datenschutzerklärung Abschnitt 3 | Platzhalter bleibt | offen (war schon vorher offen) |
| I12 | Instagram (@markoacanfora, persönliches Profil) weiter verlinken? | Footer, Kontakt | bleibt verlinkt | offen |

## Assets (A)

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| **A4** | **Erlaubnis, die Schriftdateien der gewählten Richtung herunterzuladen** (frei lizenziert unter der SIL Open Font License, lokal ausgeliefert, kein CDN). Richtung A braucht keinen Download (Manrope liegt schon vor). B: Newsreader und Source Sans 3. C: Barlow und IBM Plex Mono | Ohne Erlaubnis lade ich nichts herunter. Ersatz: Systemschriften | wartet auf Antwort |
| A1 | Logo: Die bestehende Wellen-Bildmarke weiterverwenden? Sie lässt sich gut als Schallwelle lesen | wird je nach Richtung farblich angepasst | offen |
| A2 | Echte Fotos der Gründer (hochkant oder quadratisch, gut belichtet, mind. 1200 px) | klar erkennbare Foto-Platzhalter | offen |
| A3 | Neues Vorschaubild `og.png` (1200 × 630) mit der neuen Positionierung | erstelle ich in Phase 2 aus Logo und Headline | – |
| A5 | Optional: Hörprobe (Audio) für das Beispielgespräch | nur animierte Textsequenz | optional |

## Technik (T)

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| T1 | Lighthouse-Messung: Auf diesem Rechner fehlt Node.js. Optionen: (a) Node.js installieren (braucht Ihre Erlaubnis), (b) Lighthouse in den Chrome-Entwicklertools selbst starten, (c) PageSpeed Insights nach dem Hochladen | Messung im eingebauten Browser (LCP, CLS, Datenmenge), Lighthouse-Werte bleiben als offen markiert | offen |
| T2 | Hochladen: nur die Website-Dateien, nicht `*.md`, `_entwurf/`, `.git/` | Liste kommt in Phase 2 in die README | – |

## Recht (R)

Hinweis: Das sind Mindestanforderungen, keine Rechtsberatung. Vor dem Livegang prüfen lassen.

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| R1 | Impressum: Rechtsform und Angaben, falls ein Gründerteam bzw. eine GbR entsteht (dann alle Gesellschafter); USt-IdNr., sobald vorhanden | Heutige Angaben (Einzelunternehmen) bleiben, weil sie korrekt sind. Bei Team: `[[PLATZHALTER: Rechtsform und Gesellschafter]]` | offen, hängt an E3 |
| R2 | Datenschutzerklärung ergänzen, sobald Neues dazukommt: anderer Formulardienst, Buchungstool, echte Demo (Stufe B) | anpassen, sobald entschieden | offen |
| R3 | KI-Hinweis: In jedem Gespräch eines Voice Agents muss am Anfang klar gesagt werden, dass eine KI spricht (Transparenzpflicht). Keine Aufzeichnung ohne Einwilligung | Das Beispielgespräch zeigt diesen Hinweis als ersten Satz | wird in Phase 2 umgesetzt |
