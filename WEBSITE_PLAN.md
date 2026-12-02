# WEBSITE_PLAN.md – Seitenstruktur, Sektionen, Hero-Headlines

Filsweb-Website · Stand 02.12.2026 · Branch `website-v1`
Gilt für jede der drei Designrichtungen (`DESIGN_DIRECTION.md`). Verweise wie I1 oder E5 beziehen sich auf `OFFENE_PUNKTE.md`.

---

## 1. Kernaussage (Positionierung)

**Gewählt: „Wir machen KI im Unternehmensalltag praktisch nutzbar."**

- Sie deckt beide Säulen ab (Voice Agents und Automatisierung) und klingt bodenständig statt nach Hype.
- „Praktisch nutzbar" verspricht keine Zahlen und kein „führend", passt also zu jungen Gründern.
- Verwendet wird sie unter anderem in „Über uns", im Footer, in der Meta-Description und im Vorschaubild. Die Hero-Headline transportiert den konkreteren Nutzen der Voice Agents.

**Nicht gewählt:**
- „Kein Anruf geht verloren, auch wenn gerade niemand abnehmen kann." Als Hook die stärkste Aussage, als Dachaussage aber zu eng, weil die Automatisierung fehlt. Außerdem klingt „kein" wie eine Garantie. Die Idee lebt in der Headline der Voice-Agent-Sektion weiter.
- „Weniger Routine. Mehr Zeit für das Wesentliche." Austauschbar: Das könnte jede Software oder Beratung sagen.

---

## 2. Hero-Headline: drei Varianten

| | Headline | Länge | Stärken | Schwächen |
|---|---|---|---|---|
| **V1 (Empfehlung)** | **Erreichbar bleiben, ohne ständig selbst ans Telefon zu gehen.** | 61 Zeichen | Spricht beide Alltagsprobleme an: verpasste Anrufe und ständige Unterbrechungen. Konkret, aus Sicht des Inhabers formuliert, ohne absolutes Versprechen. Passt in jede Branche und zur Gesprächsabbildung | Nennt „KI" nicht selbst. Das übernehmen Eyebrow und Subline |
| V2 | Ihr Unternehmen bleibt erreichbar. Auch wenn gerade niemand abnehmen kann. | 74 Zeichen | Sehr klarer Nutzen, nah am Briefing | „Unternehmen bleibt erreichbar" ist etwas abstrakt, außerdem länger. Wird zur Headline der Voice-Agent-Sektion |
| V3 | KI, die ans Telefon geht. Damit Ihr Team in Ruhe arbeiten kann. | 63 Zeichen | Nennt das Produkt in Alltagssprache | „KI" ganz vorne kann skeptische Inhaber abschrecken. „In Ruhe arbeiten" ist weicher als V1 |
| *verworfen* | *Mehr Zeit für das Wesentliche. Weniger Aufwand im Alltag.* (Ausgangspunkt im Briefing) | 57 Zeichen | ruhig, positiv | Besteht den 5-Sekunden-Test nicht: Was wir anbieten, bleibt offen. Es entsteht kein Bild im Kopf |

**Hero komplett (mit V1):**
- **Eyebrow:** INTELLIGENTE KI-LÖSUNGEN FÜR UNTERNEHMEN
- **H1:** Erreichbar bleiben, ohne ständig selbst ans Telefon zu gehen.
- **Subline:** Wir entwickeln KI-Voice-Agents, die Anrufe annehmen, Anliegen verstehen und strukturiert an Ihr Team weitergeben. Dazu Automatisierungen, die wiederkehrende Aufgaben im Hintergrund erledigen.
  *(Vorbehalt I1/I4: „weitergeben" meint eine Notiz oder einen Rückrufwunsch, keine Live-Weiterleitung, bis das bestätigt ist.)*
- **Primärer CTA:** Kostenloses Erstgespräch vereinbaren → `#kontakt`
- **Sekundärer CTA:** Beispielgespräch ansehen → `#beispiel` *(Demo-Stufe A; bei Stufe B: „Voice Agent live erleben")*
- **Hinweiszeile:** Das Erstgespräch führen wir persönlich – unverbindlich und kostenlos.

---

## 3. Seiten und Dateien

| Datei | Inhalt | Änderung in Phase 2 |
|---|---|---|
| `index.html` | Startseite mit allen Sektionen aus Abschnitt 5 | neu aufgebaut |
| `impressum.html` | Impressum | Design angepasst. Angaben bleiben, bis E3/R1 geklärt sind |
| `datenschutz.html` | Datenschutzerklärung | Design angepasst, Inhalt auf neue Funktionen geprüft (R2) |
| `bewertungen.html` | Produktseite NFC-Aufsteller | bleibt erreichbar (E5). Nur Header, Footer und Navigation werden ans neue Design angepasst |
| `css/style.css` | Design | neu, mit den Tokens der gewählten Richtung |
| `js/main.js` | Verhalten | erweitert: Beispielgespräch, FAQ, Fehlermeldungen am Feld. Bestehende Funktionen bleiben |
| `fonts/` | Schriften | je nach Richtung (A4) |
| `assets/og.png` | Vorschaubild | neu (A3) |

Für die erste Version reichen Anker auf einer einzigen Startseite, wie es das Briefing vorsieht.

---

## 4. Navigation

**Desktop:** Logo · Lösungen · Voice Agents · So funktioniert's · Über uns · FAQ · Kontakt · **[Kostenloses Erstgespräch]**

| Menüpunkt | Ziel |
|---|---|
| Lösungen | `#loesungen` |
| Voice Agents | `#voice-agents` |
| So funktioniert's | `#ablauf` |
| Über uns | `#ueber-uns` |
| FAQ | `#faq` |
| Kontakt | `#kontakt` |

**Mobil:** Logo und ein Menü-Knopf. Das Menü klappt als Liste auf, der CTA steht unten im Menü. Bedienbar mit Tastatur (Escape schließt und setzt den Fokus zurück, Tab-Reihenfolge stimmt) und mit Screenreader (`aria-expanded`, `aria-controls`, `aria-label`). Ein Klick außerhalb schließt das Menü.
Der mobile Anruf-Button bleibt (Beschriftung „Anrufen").

---

## 5. Sektionen der Startseite

Jede Sektion hat einen Zweck und führt einen Schritt näher zur Kontaktaufnahme. Die Reihenfolge folgt der Verkaufspsychologie aus Briefing Abschnitt 5: Klarheit, Wiedererkennung, Anschaulichkeit, Vertrauen, Risikoreduktion, Handlung.

| # | Sektion | Anker | Zweck | Kern-Inhalt | Visual | CTA | Motion |
|---|---|---|---|---|---|---|---|
| 1 | Hero | `#start` | 5-Sekunden-Test | siehe Abschnitt 2 | Gesprächsabbildung (je nach Richtung) | Erstgespräch / Beispielgespräch | einmalige Sequenz |
| 2 | Alltag | `#alltag` | Wiedererkennung | „Wie viel Zeit geht bei Ihnen jeden Tag für Wiederkehrendes verloren?" Sechs Situationen aus wechselnden Branchen | Icons, ruhige Liste | – | Text dezent einblenden |
| 3 | Lösungen (Überblick) | `#loesungen` | Brücke vom Problem zur Lösung | „Hier setzen wir an": zwei große Karten (Voice Agents, Automatisierungen), die zu den Details springen | – | Links zu 4 und 6 | – |
| 4 | Voice Agents | `#voice-agents` | Hauptangebot verstehen | „Ihr Unternehmen bleibt erreichbar. Auch wenn gerade niemand abnehmen kann." Was ein Voice Agent ist, wie ein Anruf abläuft (3 Schritte), was er übernimmt, wo der Mensch übernimmt | Ablaufdiagramm | Beispielgespräch | Schritte nacheinander |
| 5 | Beispielgespräch | `#beispiel` | Erleben (Demo Stufe A) | siehe Abschnitt 6 | Gesprächssequenz | Erstgespräch | steuerbare Sequenz |
| 6 | Automatisierungen | `#automatisierung` | zweites Angebot | „Nicht mehr von Hand erledigen, was sich sinnvoll automatisieren lässt." Sechs Beispiele, jeweils mit Mini-Szenario. Dazu der ehrliche Hinweis: „Nicht alles, was sich automatisieren lässt, lohnt sich." | animierter Arbeitsablauf (Anfrage → verstehen → ablegen → Antwortentwurf) | Erstgespräch | Datenpunkte entlang der Linien, einmalig |
| 7 | Weitere Lösungen | `#weitere` | dritte Säule, leicht entfernbar | Kleine Karte „Website und KI-Sichtbarkeit" (E4) und ein Link zum Bewertungsaufsteller (E5) | – | Link | – |
| 8 | So funktioniert die Zusammenarbeit | `#ablauf` | Risiko senken, Ablauf zeigen | 5 Schritte: Kennenlernen · Analyse · Konzeption · Umsetzung · Optimierung und Begleitung. Je 1–2 Sätze, keine Zeitversprechen | nummerierte Zeitleiste | Erstgespräch | Linie wächst mit dem Scrollen, einmalig |
| 9 | Über uns | `#ueber-uns` | Vertrauen durch Personen und Transparenz | Gründer (I7, A2), Motivation (I8), vier Grundsätze: transparent, ehrlich zu Grenzen, sorgfältig mit Daten (I5), persönlich erreichbar. **Keine Logos, keine Referenzen** | Foto-Platzhalter | – | – |
| 10 | FAQ | `#faq` | Einwände klären | 9 Fragen, siehe Abschnitt 7. Auf- und zuklappbar (`<details>`) | – | – | Auf- und Zuklappen 200 ms |
| 11 | Kontakt | `#kontakt` | Handlung | „Lassen Sie uns herausfinden, was KI in Ihrem Unternehmen bewegen kann." Darunter der Text aus Briefing 4.9. Formular und direkter Draht (Telefon, E-Mail) | – | Erstgespräch anfragen / Fragen stellen | Rückmeldung beim Absenden |
| 12 | Footer | – | Orientierung, Pflichtangaben | Kernaussage, Kontakt, Navigation, Impressum, Datenschutz | – | – | – |

**Sechs Situationen für „Alltag" (Entwurf):**
- Das Telefon klingelt, während Sie beim Kunden auf der Leiter stehen.
- Mitten im Patientengespräch klingelt schon wieder die Leitung.
- Jeden Tag dieselben fünf Fragen: Öffnungszeiten, Preise, Bearbeitungsstand.
- Informationen werden doppelt erfasst: erst auf dem Zettel, dann im System.
- Kunden warten auf eine Antwort, weil ihre Anfrage im Postfach untergeht.
- Abläufe, die jede Woche gleich sind, werden immer noch von Hand erledigt.

**„Wo der Mensch übernimmt" (Entwurf):** Bei heiklen, komplexen oder emotionalen Anliegen, bei Beschwerden und in Notfällen ist ein Mensch die bessere Wahl. Der Voice Agent nimmt das Anliegen dann auf und sorgt dafür, dass sich jemand aus Ihrem Team zurückmeldet *(Live-Weiterleitung nur, wenn I4 bestätigt ist)*. Er ersetzt Ihr Team nicht, er hält ihm den Rücken frei.

---

## 6. Beispielgespräch (Demo Stufe A)

- **Kennzeichnung:** Über der Sequenz steht: „Beispielgespräch, nachgestellt. Kein Live-Gespräch." Der erste Satz des Agents ist immer der KI-Hinweis.
- **Branchen-Umschalter:** drei Reiter, barrierefrei als Tabs umgesetzt:
  - **Handwerk:** Heizung ausgefallen
  - **Hausverwaltung:** Wasserschaden gemeldet
  - **Praxis:** Terminwunsch mit Rückruf
- **Firmennamen:** klar erfunden („Haustechnik Muster", „Hausverwaltung Muster", „Praxis Dr. Muster").
- **Ablauf:**
  - Die Gesprächszeilen erscheinen nacheinander (etwa 900 ms Abstand).
  - Eine Wellenform zeigt, wer gerade spricht.
  - Am Ende erscheint die „Notiz für Ihr Team".
  - Steuerung: Abspielen/Pause und „Neu starten".
  - Der Platz ist fest reserviert, es gibt keine Layoutverschiebung.
- **Ohne JavaScript oder bei reduzierter Bewegung:** Das ganze Gespräch steht sofort statisch da.
- **Inhalt der Notiz:** Nur Felder, die der Agent laut I1 tatsächlich erfasst (Standard: Anliegen, Name, Rückrufweg, Dringlichkeit).
- **Entwurf Handwerk:**
  - *KI:* „Guten Tag, Sie sprechen mit dem KI-Assistenten von Haustechnik Muster. Wie kann ich Ihnen helfen?"
  - *Anrufer:* „Hallo, bei uns ist seit heute Morgen die Heizung aus."
  - *KI:* „Das nehme ich gleich für das Team auf. Wie ist Ihr Name, und unter welcher Nummer erreichen wir Sie?"
  - *Anrufer:* „Keller. Am besten unter dieser Nummer."
  - *KI:* „Danke, Herr Keller. Ich gebe das als dringend weiter. Das Team meldet sich bei Ihnen."
  - *Notiz:* Anliegen: Heizung ausgefallen, seit heute Morgen · Name: Herr Keller · Rückruf: Nummer des Anrufs · Dringlichkeit: hoch
- **Später (Stufe B, I6):** echte Demo mit deutlichem Start-Knopf, KI-Hinweis und Datenschutzhinweis. Optional schon in Stufe A: eine Hörprobe (A5).

---

## 7. FAQ: Fragen und Stand der Antworten

| # | Frage | Antwort möglich? |
|---|---|---|
| 1 | Was ist ein KI-Voice-Agent? | ja |
| 2 | Für welche Unternehmen eignet er sich? | ja (hohes Telefonaufkommen, wiederkehrende Fragen, wechselnde Branchenbeispiele) |
| 3 | Kann er meine bestehende Nummer nutzen? | Platzhalter (I3) |
| 4 | Kann er mit unserer Software verbunden werden? | allgemein ja („prüfen wir im Erstgespräch"), Details als Platzhalter (I2) |
| 5 | Kann ein Mitarbeiter übernehmen? | allgemein (Notiz, Rückruf), Live-Weiterleitung als Platzhalter (I4) |
| 6 | Wie wird er eingerichtet? | ja: Ablauf aus Sektion 8, ohne Zeitversprechen |
| 7 | Was kostet eine individuelle Lösung? | ja, ohne Zahlen: Angebot nach dem Erstgespräch (E7) |
| 8 | Wie werden Daten verarbeitet? | Grundsätze ja, Details als Platzhalter (I5) |
| 9 | Wie läuft das erste Gespräch ab? | ja (kostenlos, unverbindlich; Ergebnis: eine ehrliche Einschätzung, ob und wo KI sinnvoll ist) |

Die FAQ werden als semantisches HTML umgesetzt (`<details>`/`<summary>`). Strukturierte Daten (`FAQPage`) gibt es nur für Antworten, die genau so sichtbar auf der Seite stehen. Antworten mit Platzhaltern bleiben vorerst draußen.

---

## 8. Formular und Kontakt

- **Pflichtfelder (3):** Name · Telefon oder E-Mail · Ihr Anliegen
- **Optional:** Unternehmen · Interesse (Voice Agent / Automatisierung / Website und Sichtbarkeit / Weiß ich noch nicht)
- **Fehlermeldungen:** verständlich und direkt am Feld (`aria-describedby`, `aria-invalid`). Der Fokus springt zum ersten fehlerhaften Feld.
- **Versand ehrlich darstellen (I9):**
  - Solange Formspree oder ein EU-Dienst nicht eingerichtet ist, öffnet das Formular das E-Mail-Programm und sagt das auch so.
  - Es erscheint keine falsche „Gesendet"-Meldung.
  - Daneben steht immer der direkte Draht: Telefon und E-Mail.
- **Datenschutz:** Hinweis mit Link zur Datenschutzerklärung. Honeypot gegen Spam, kein CAPTCHA, keine externen Skripte.
- **Erstgespräch:** Der primäre CTA führt zum Formular. Ein Buchungskalender kommt nur, wenn es einen gibt, und dann als einfacher Link (kein eingebettetes Widget).

---

## 9. SEO

- **Title (59 Zeichen):** KI-Voice-Agents & Automatisierung für Unternehmen | Filsweb
- **Meta-Description (Entwurf, 149 Zeichen):** Wir entwickeln KI-Voice-Agents, die Anrufe annehmen und Anliegen erfassen, und Automatisierungen für wiederkehrende Aufgaben. Erstgespräch kostenlos.
- **Überschriften:** genau eine H1 (die Hero-Headline). Jede Sektion hat eine H2, Unterpunkte H3.
- **Suchbegriffe** (natürlich eingebunden, kein Keyword-Stopfen): KI-Telefonassistent, KI-Voice-Agent, Anrufe automatisch annehmen, telefonische Erreichbarkeit verbessern, Prozessautomatisierung für KMU, KI für Unternehmen. Regional optional (E6): Süßen, Göppingen, Stuttgart.
- **Strukturierte Daten:** `Organization` bzw. `ProfessionalService` (Name, URL, Logo, Kontakt, Anschrift je nach E6/R1) statt `LocalBusiness`. Dazu `FAQPage`, wie in Abschnitt 7 beschrieben.
- **Sprechende Anker** und interne Verlinkung (Hero → Beispiel → Kontakt, FAQ → Kontakt).

---

## 10. Barrierefreiheit und Performance

- **Ziel WCAG 2.2 AA:**
  - semantische Landmarks und Skip-Link
  - sichtbarer Fokus, vollständige Tastaturbedienung (Menü, Tabs im Beispielgespräch, FAQ, Formular)
  - Kontraste wie in `DESIGN_DIRECTION.md`
  - Touch-Ziele mindestens 44 × 44 px
  - Alt-Texte für relevante Bilder
  - `prefers-reduced-motion`
- **Performance-Budget:**
  - Startseite ohne Fotos höchstens 200 KB, JavaScript höchstens 15 KB
  - höchstens 2 Schriftfamilien
  - Bilder mit festen Maßen und modernem Format (AVIF/WebP), Lazy Loading unterhalb des sichtbaren Bereichs
- **Messung:** vor und nach Phase 2 im eingebauten Browser (LCP, CLS, Datenmenge). Lighthouse, sobald T1 geklärt ist.
- **Prüfbreiten:** 360, 390, 768, 1024 und 1440 px.

---

## 11. Abweichungen vom Briefing (mit Begründung)

1. **Das Beispielgespräch (4.5) folgt direkt auf die Voice-Agent-Sektion (4.3)** statt auf die Automatisierungen (4.4). Erst erklären, dann erleben, und der zweite Hero-Button springt dorthin, wo der Zusammenhang frisch ist.
2. **Ein kompakter Block „Lösungen" nach dem Problemteil.** So hat der Menüpunkt „Lösungen" ein echtes Ziel, und der Übergang vom Problem zur Lösung ist ausdrücklich.
3. **„Weitere Lösungen" bekommt einen Link zum Bewertungsaufsteller.** Die bestehende Seite bleibt damit erreichbar, bis E5 entschieden ist.

---

## 12. Reihenfolge in Phase 2 (je ein Commit)

1. Tokens, Schriften, Grundstile der gewählten Richtung
2. Header und Navigation (desktop und mobil)
3. Hero mit Gesprächsabbildung
4. Alltag und Lösungen
5. Voice Agents und Beispielgespräch (inkl. JavaScript)
6. Automatisierungen und Weitere Lösungen
7. Zusammenarbeit und Über uns
8. FAQ mit strukturierten Daten
9. Kontakt, Formular mit Fehlermeldungen, Footer
10. Impressum, Datenschutz und `bewertungen.html` angleichen, neues `og.png`, Upload-Liste in der README
