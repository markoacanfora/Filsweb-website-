# OFFENE_PUNKTE.md – fehlende Informationen, Entscheidungen, Assets

Filsweb-Website · Stand 02.12.2026 (Phase 5 abgeschlossen, Bericht in `IMPLEMENTATION_REPORT.md`) · Branch `website-v1`

**So ist die Liste gemeint:** Jeder Punkt hat eine Kennung (E = Entscheidung, I = Information, A = Asset, T = Technik, R = Recht). Wo im Code etwas fehlt, steht dort sichtbar `[[PLATZHALTER: …]]` mit derselben Kennung. Die Spalte „Bis dahin" beschreibt, wie die Seite sich verhält, solange der Punkt offen ist.

**Beantwortet am 02.12.2026:** E8 (Richtung B „Editorial"), E3 (zwei Gründer) und A4 (Schriften-Download erlaubt).

**Vor dem Livegang:** Alle Platzhalter füllen oder die Passage löschen. Die Suche nach `[[PLATZHALTER` in den `.html`-Dateien findet jede Stelle.

---

## Wo die Platzhalter stehen

17 Platzhalter auf 3 Seiten. `bewertungen.html` hat keine.

| Seite | Stelle | Kennung | Anzahl |
|---|---|---|---|
| `index.html` | Voice Agents: weitere Funktionen | I1 | 1 |
| `index.html` | Über uns: Markenstory | I8 | 1 |
| `index.html` | Über uns: Fotos der Gründer | A2 | 2 |
| `index.html` | Über uns: Name des zweiten Gründers, Rollen, Kurztexte | I7 | 5 |
| `index.html` | FAQ „Kann der Voice Agent unsere bestehende Telefonnummer nutzen?" | I3 | 1 |
| `index.html` | FAQ „Kann er mit unserer Software verbunden werden?" | I2 | 1 |
| `index.html` | FAQ „Kann ein Mitarbeiter das Gespräch übernehmen?" | I4 | 1 |
| `index.html` | FAQ „Wie werden die Daten verarbeitet?" | I5 | 1 |
| `impressum.html` | unter der Anschrift: Rechtsform bei zwei Gründern | R1 | 1 |
| `datenschutz.html` | 3. Hosting: Anbieter und Anschrift, Satz zum AVV | I11 | 2 |
| `datenschutz.html` | 5. Kontaktformular: Formspree noch nicht eingerichtet | I9, R2 | 1 |

Die vier FAQ-Antworten mit Platzhalter fehlen bewusst in den strukturierten Daten (`FAQPage` im `<head>` von `index.html`). Wenn eine Antwort gefüllt ist, dort mit demselben Text ergänzen.

---

## Entscheidungen (E)

| ID | Punkt | Warum wichtig | Bis dahin | Status |
|---|---|---|---|---|
| **E8** | **Designrichtung A, B oder C** (`DESIGN_DIRECTION.md`) | Briefing: Stopp nach Phase 1 | **Richtung B „Editorial"** ist umgesetzt | **beantwortet 02.12.2026** |
| **E3** | **Ein Gründer oder mehrere?** | Die Seite sprach als Einzelunternehmer („ich"), das Briefing als Team („wir") | **Zwei Gründer**, Startseite in Wir-Form. Offen sind Namen und Rollen (I7) und die Rechtsform (R1). Impressum, Datenschutz und `bewertungen.html` sprechen weiter in Ich-Form, weil das Einzelunternehmen heute der Anbieter ist | **beantwortet 02.12.2026** |
| E1 | Unternehmensname: bleibt es bei **Filsweb**? | Der Name steht für „Web im Filstal" und passt nur bedingt zu KI-Voice-Agents für Unternehmen aller Branchen | Filsweb. Ein neuer Name lässt sich per Suchen-und-Ersetzen einsetzen, das Vorschaubild über `_entwurf/og-vorlage.html` neu erzeugen | offen |
| E2 | Domain | Canonical-Links, strukturierte Daten, E-Mail-Adresse, Vorschaubild | `https://filsweb.de` | offen |
| E4 | Dritte Säule „Website und KI-Sichtbarkeit (SEO/GEO)": ja oder nein? | Briefing 2.3 | Kleiner Kasten unter „Was wir außerdem machen" plus Option im Formular, nicht im Hero. Beide Stellen sind mit `E4` kommentiert und einzeln löschbar | offen |
| E5 | Was wird aus den bisherigen Leistungen: Google-Profil, Social-Media-Betreuung, NFC-Bewertungsaufsteller (`bewertungen.html`)? | Diese Leistungen kommen im Briefing nicht vor | `bewertungen.html` bleibt erreichbar, Texte unverändert, neues Design. Auf der Startseite verweist ein Kasten unter „Was wir außerdem machen" darauf. Social Media und Google-Profil entfallen auf der Startseite | offen |
| E6 | Regionaler Bezug (Süßen, Filstal, „von Stuttgart bis Ulm") beibehalten? | Regionale Nähe schafft Vertrauen, kann aber Kunden von außerhalb abschrecken | Dezent als Vertrauensanker: Randnotiz unter „Über uns" („Sitz in Süßen im Filstal") und Footer, keine Einschränkung der Zielgruppe | offen |
| E7 | Preise auf der Seite: ab-Preis oder „im Erstgespräch"? | FAQ „Was kostet eine individuelle Lösung?" | „Im Erstgespräch". Die FAQ erklärt, wovon der Preis abhängt, ohne Zahlen | offen |
| E9 | Hero-Headline | Kernaussage der Seite, auch im Vorschaubild | V1 aus `WEBSITE_PLAN.md`: „Erreichbar bleiben, ohne ständig selbst ans Telefon zu gehen." | Bestätigung optional |

## Informationen (I)

| ID | Punkt | Warum wichtig | Bis dahin | Status |
|---|---|---|---|---|
| **I1** | **Welche Voice-Agent-Funktionen laufen heute und sind getestet?** Zum Beispiel: häufige Fragen beantworten, Rückrufwünsche aufnehmen, an Mitarbeiter weiterleiten, Termine anfragen oder buchen, Zusammenfassung per E-Mail oder SMS | Briefing 4.3: nur Funktionen nennen, die wirklich umgesetzt und getestet sind | Die Seite beschreibt nur das Grundprinzip (annehmen, verstehen, erfassen, zusammenfassen). Platzhalter im Abschnitt Voice Agents | offen |
| I2 | Welche Integrationen bieten wir tatsächlich an (Kalender, CRM, E-Mail, Telefonanlage)? | FAQ „Kann er mit unserer Software verbunden werden?" | Keine Produktnamen. Antwort: im Erstgespräch prüfen, plus Platzhalter | offen |
| I3 | Kann die bestehende Rufnummer weiter genutzt werden (z. B. per Rufumleitung)? | FAQ | Platzhalter in der Antwort | offen |
| I4 | Kann ein Mitarbeiter ein laufendes Gespräch übernehmen (Live-Weiterleitung)? | FAQ | Übergabe an das Team nur als Zusammenfassung oder Rückrufwunsch, keine Live-Weiterleitung versprochen. Platzhalter in der Antwort | offen |
| I5 | Technik und Datenverarbeitung der Voice Agents: Plattform und Anbieter, Serverstandort, Aufzeichnung ja oder nein, Speicherdauer, Auftragsverarbeitungsvertrag (AVV) | FAQ „Wie werden die Daten verarbeitet?", Vertrauen, Datenschutzerklärung | Allgemeine Antwort mit Platzhalter. In dieser Claude-Umgebung ist ein Speko-Zugang (Voice-AI-Plattform) verbunden. Falls das Ihre Plattform ist, bitte bestätigen | offen |
| I6 | Demo: Stufe A (Beispielgespräch) oder B (echte Demo-Nummer, zuverlässig)? | Briefing 4.5 | **Stufe A umgesetzt**: drei nachgestellte Gespräche (Handwerk, Hausverwaltung, Praxis), jeweils als „Beispiel, nachgestellt" gekennzeichnet. Button: „Beispielgespräch ansehen" | offen für Stufe B |
| I7 | Gründer: Name des zweiten Gründers, Rollen, Motivation, Arbeitsweise, Kurztexte | Abschnitt „Über uns" | Sichtbare Platzhalter (5 Stellen) | offen |
| I8 | Markenstory: warum gibt es das Unternehmen? | „Über uns" | Platzhalter mit Leitfragen | offen |
| I9 | Kontaktweg: Buchungskalender (Link)? Formular-Versand: Formspree (USA) oder ein EU-Weg? E-Mail-Adresse: ist `info@filsweb.de` eingerichtet? | Primärer CTA, Datenschutz | CTA führt zum Formular. Ohne Formulardienst öffnet das Formular das E-Mail-Programm (an `info@markoraffaele.com`) und sagt das unter dem Button offen dazu. Kein Kalender-Widget. Einrichtung von Formspree: README | offen |
| I10 | Telefonnummer: weiterhin die Mobilnummer +49 151 20467972? | Kontakt, Anruf-Button, strukturierte Daten | bleibt | offen |
| I11 | Hosting-Anbieter und Standort (EU bevorzugt), AVV mit dem Hoster | Datenschutzerklärung Abschnitt 3 | Zwei Platzhalter: Anbieter und Anschrift sowie der Hinweis, dass der Satz zum AVV erst stimmt, wenn der Vertrag geschlossen ist | offen |
| I12 | Instagram (@markoacanfora, persönliches Profil) weiter verlinken? | Footer, `bewertungen.html` | bleibt verlinkt | offen |

## Assets (A)

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| **A4** | **Erlaubnis, die Schriftdateien der gewählten Richtung herunterzuladen** (SIL Open Font License, lokal ausgeliefert, kein CDN) | `fonts/newsreader-latin-500.woff2` (23,6 KB) und `fonts/source-sans-3-latin-wght.woff2` (28,9 KB, variabel 200–900), Lizenztexte daneben. Manrope (Richtung A) liegt jetzt nur noch in `_entwurf/` für die Designvorschau | **erledigt 02.12.2026** |
| A1 | Logo: Die bestehende Wellen-Bildmarke weiterverwenden? Sie lässt sich gut als Schallwelle lesen | Umgesetzt in Anthrazit und Kupfer (Header, Footer, Favicon, Vorschaubild) | Bestätigung optional |
| A2 | Echte Fotos der Gründer (hochkant 4 : 5, gut belichtet, z. B. 800 × 1000 px) | Gestrichelte Foto-Platzhalter im selben Seitenverhältnis. Einsetzen: README, Abschnitt „Gründerfotos" | offen |
| A3 | Neues Vorschaubild `og.png` (1200 × 630) mit der neuen Positionierung | Wortmarke, Hero-Headline, Wellenform aus dem Hero. Quelle: `_entwurf/og-vorlage.html` | **erledigt 02.12.2026** |
| A5 | Optional: Hörprobe (Audio) für das Beispielgespräch | nur animierte Textsequenz | optional |

## Technik (T)

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| T1 | Lighthouse-Messung | In Phase 4 gemessen (Lighthouse 13.7, mobil), alt und neu im Vergleich. Werte in `IMPLEMENTATION_REPORT.md`, Abschnitt 5 | **erledigt 02.12.2026** |
| T2 | Hochladen: nur die Website-Dateien, nicht `*.md`, `_entwurf/`, `.git/` | Liste steht in der README unter „Hochladen" | **erledigt 02.12.2026** |
| T3 | Formular-ID für Formspree (oder einen EU-Dienst) in `index.html` und `bewertungen.html` eintragen | mailto-Weg mit ehrlichem Hinweis, siehe I9 | offen |
| T4 | Komprimierung (gzip oder Brotli) und Browser-Caching beim Hoster aktivieren | Die Seite funktioniert auch ohne, lädt auf dem Handy dann aber langsamer (Messwerte im Bericht). Prüfen: README, Schritt 6 unter „Vor dem Livegang" | offen, mit I11 klären |

## Recht (R)

Hinweis: Das sind Mindestanforderungen, keine Rechtsberatung. Vor dem Livegang prüfen lassen.

| ID | Punkt | Bis dahin | Status |
|---|---|---|---|
| R1 | Impressum: Rechtsform und Angaben, falls ein Gründerteam bzw. eine GbR entsteht (dann alle Gesellschafter); USt-IdNr., sobald vorhanden. Bei einer GbR auch den Verantwortlichen in der Datenschutzerklärung anpassen | Heutige Angaben (Einzelunternehmen) bleiben, weil sie korrekt sind. Sichtbarer Platzhalter unter der Anschrift | offen |
| R2 | Datenschutzerklärung ergänzen, sobald Neues dazukommt: anderer Formulardienst, Buchungstool, echte Demo (Stufe B), Voice-Agent-Plattform (I5) | Platzhalter unter „5. Kontaktformular" | offen |
| R3 | KI-Hinweis: In jedem Gespräch eines Voice Agents muss am Anfang klar gesagt werden, dass eine KI spricht. Keine Aufzeichnung ohne Einwilligung | Umgesetzt: Hero-Abbildung und alle drei Beispielgespräche beginnen mit dem Hinweis „Sie sprechen mit dem KI-Assistenten …". Für echte Voice Agents bleibt es Pflicht | **umgesetzt 02.12.2026** |
