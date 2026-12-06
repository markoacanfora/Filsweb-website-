> **Hinweis 05.12.2026:** Dieser Bericht dokumentiert den Stand vor dem Umbau (Richtung „Editorial“). Die Messwerte bleiben als Vergleichsbasis gültig. Neue Phasen unten anhängen. Aktuelle Regeln: `.claude/skills/filsweb-conversion-website/SKILL.md`.

# IMPLEMENTATION_REPORT.md – Filsweb-Website V1

Stand 03.12.2026 · Branch `website-v1` (nur lokal, nichts hochgeladen, `main` unverändert) · Designrichtung B „Editorial"

## Kurzfassung

- **Die Startseite ist neu aufgebaut.** KI-Voice-Agents sind der Schwerpunkt, Automatisierungen das zweite Angebot, „Website und KI-Sichtbarkeit" eine kleine dritte Säule. Elf Abschnitte führen vom Hero bis zum Kontakt. Bewertungsaufsteller, Impressum und Datenschutz haben dasselbe Design.
- **Die Technik bleibt einfach.** Es ist eine statische Seite ohne Framework und ohne Build: HTML, eine CSS-Datei, eine JavaScript-Datei und zwei lokale Schriften. Die Seite setzt keine Cookies, nutzt kein Tracking und lädt nichts von fremden Servern.
- **Messwerte und Tests:** Lighthouse mobil für die Startseite, ausgeliefert mit Komprimierung wie beim Hoster (Median aus drei Läufen): Performance 100, Barrierefreiheit 100, Best Practices 100, SEO 100. Seit dem Anruf-Button zeigt die Performance meist 99, weil Lighthouses Netzsimulation anders rechnet. Im Browser ist die Last unverändert (Abschnitt 5). Bei keiner Prüfbreite lässt sich seitlich scrollen. Tastaturbedienung und reduzierte Bewegung sind getestet.
- **Die Seite ist ehrlich.** Es gibt keine erfundenen Kunden, Zahlen oder Funktionen. Das Beispielgespräch ist als nachgestellt gekennzeichnet, und unter dem Formular steht, dass sich das E-Mail-Programm öffnet.
- **Für den Livegang fehlt noch einiges.** 17 sichtbare Platzhalter warten auf eure Angaben, vor allem „Über uns" und vier FAQ-Antworten. Außerdem fehlen Hosting und Formulardienst. Alles steht in `OFFENE_PUNKTE.md`.

---

## 1. Was umgesetzt wurde

### Startseite `index.html`

| Abschnitt | Anker | Inhalt | Abbildung, Bewegung |
|---|---|---|---|
| Hero | `#start` | Kicker „Intelligente KI-Lösungen für Unternehmen", Headline „Erreichbar bleiben, ohne ständig selbst ans Telefon zu gehen.", Buttons „Kostenloses Erstgespräch vereinbaren" und „Beispielgespräch ansehen" | Telefonnotiz: Aus dem eingehenden Anruf (mit Wellenform) wird eine ausgefüllte Notiz. Baut sich einmal auf |
| Alltag | `#alltag` | „Wie viel Zeit geht in Ihrem Unternehmen jeden Tag für Wiederkehrendes verloren?", sechs Situationen aus sechs Branchen | ruhige Liste |
| Lösungen | `#loesungen` | „Hier setzen wir an.": Voice Agents (Schwerpunkt) und Automatisierungen, je mit Link zu den Details | – |
| Voice Agents | `#voice-agents` | Was ein Voice Agent ist, ein Anruf in drei Schritten, was er übernimmt, wo der Mensch übernimmt | – |
| Beispielgespräch | `#beispiel` | drei nachgestellte Gespräche (Handwerk, Hausverwaltung, Praxis), jeweils mit fertiger Notiz | abspielbar und pausierbar, „Alles zeigen" für das ganze Gespräch auf einmal, Reiter auch per Pfeiltasten |
| Automatisierungen | `#automatisierung` | sechs Beispiele mit kurzem Szenario, dazu der Hinweis „Nicht alles, was sich automatisieren lässt, lohnt sich" | Posteingang → vorsortiert (statisch) |
| Weitere Lösungen | `#weitere` | Website und KI-Sichtbarkeit (E4), Bewertungsaufsteller (E5) | – |
| So funktioniert's | `#ablauf` | fünf Schritte von Kennenlernen bis Begleitung, ohne Zeitversprechen | nummerierte Liste |
| Über uns | `#ueber-uns` | Gründer, Markenstory, vier Grundsätze | Foto-Platzhalter |
| FAQ | `#faq` | neun Fragen: fünf beantwortet, vier mit Platzhalter | `<details>`, funktioniert ohne JavaScript |
| Kontakt | `#kontakt` | Formular mit drei Pflichtfeldern (Name, Telefon oder E-Mail, Anliegen) und direktem Draht (Telefon, E-Mail) | Fehlermeldungen direkt am Feld |

Dazu kommen ein fester Header mit Navigation (auf dem Handy als Menü), ein schwebender „Anrufen"-Button auf dem Handy und der Footer. Der Anruf-Button erscheint erst nach dem Hero und verschwindet im Kontaktbereich und im Footer, wo es eigene Kontaktwege gibt.

### Unterseiten

- **`bewertungen.html`:** Der Inhalt bleibt wie bisher, das Design ist neu. Das Formular arbeitet mit derselben Prüfung wie auf der Startseite.
- **`impressum.html` und `datenschutz.html`:** Beide sind auf die neue Seite zugeschnitten und für Suchmaschinen gesperrt (`noindex`). Platzhalter stehen für Hosting (I11), Formulardienst (I9, R2) und Rechtsform (R1).

### Technik

- **Dateien:** `index.html`, `css/style.css`, `js/main.js`, `fonts/`, `assets/`. Die Seite läuft auf jedem einfachen Hosting. Was hochgeladen wird, steht in der README.
- **Schriften:** Newsreader 500 und Source Sans 3 (variabel), zusammen 52 KB. Sie liegen lokal, werden vorgeladen und nutzen `font-display: swap`.
- **Formular:** Der Browser prüft die Eingaben und meldet Fehler am Feld. Sobald eine Formspree-ID eingetragen ist, sendet das Formular direkt. Bis dahin öffnet es das E-Mail-Programm mit fertiger Nachricht, und die Seite sagt das offen dazu.
- **Strukturierte Daten:** `ProfessionalService` und `FAQPage` auf der Startseite, wobei `FAQPage` nur die fünf beantworteten Fragen enthält. `Service` auf dem Bewertungsaufsteller.
- **Weiteres:** Vorschaubild `assets/og.png` (1200 × 630) und Favicon als SVG.
- **JavaScript** steuert nur sechs Dinge: Header und Navigation (mobiles Menü, aktueller Abschnitt), den Anruf-Button auf dem Handy, die Hero-Sequenz, das Beispielgespräch, das Formular und die Jahreszahl. Ohne JavaScript bleibt alles lesbar: Die Navigation steht offen im Header, die drei Gespräche stehen untereinander, und die Hero-Abbildung ist vollständig. Der Anruf-Button bleibt auf dem Handy durchgehend stehen. Statt des Formulars erscheint dann ein Hinweis mit Telefon und E-Mail.

### Dokumentation

- **`README.md`:** Hochladen, Pflichtschritte vor dem Livegang, Einrichtung des Formulardienstes, Pflege.
- **`OFFENE_PUNKTE.md`:** alle offenen Entscheidungen, Informationen, Assets, Technik- und Rechtsfragen mit Kennung.
- **Aus Phase 0 und 1:** `WEBSITE_AUDIT.md`, `WEBSITE_PLAN.md`, `DESIGN_DIRECTION.md`.

---

## 2. Designentscheidungen

**Richtung B „Editorial"**, von euch am 02.12.2026 gewählt. Die Seite soll wirken wie eine gute Beratung, die Technik beherrscht. Ruhige Typografie und viel Weißraum schaffen Vertrauen, die Produktabbildungen zeigen die Technik.

| Entscheidung | Umsetzung | Begründung |
|---|---|---|
| Farben | Papier `#F6F4EF`, Anthrazit `#1C1F1E`, Kupfer `#9A4220` sparsam, Bandfläche `#ECE8DF` zur Gliederung einzelner Abschnitte | Alle Textfarben erreichen mindestens 4,5 : 1 (WCAG AA). Kupfer bleibt Akzent, damit es Gewicht behält. Die Buttons sind anthrazit, damit die Seite nicht ins Traditionelle kippt |
| Schriften | Newsreader 500 für Überschriften, Source Sans 3 für Text und Bedienelemente | Zwei klar verschiedene Familien. Die Serifen geben Ruhe, die serifenlose Schrift hält Formulare und Buttons sachlich und gut lesbar |
| Raster | links Rubrik und Randnotizen, rechts die Inhaltsspalte (3 : 9) | Aufbau wie in einer guten Zeitschrift. Die Randnotizen tragen die ehrlichen Hinweise („Transparent von Anfang an …", „Ehrlich gesagt: Nicht alles …"), ohne den Lesefluss zu stören |
| Hero | Telefonnotiz: links der eingehende Anruf, rechts die fertige Notiz für das Team | Das ist die eine Idee, die hängen bleibt: Aus einem Anruf wird eine Notiz. Sie zeigt den Nutzen, statt ihn zu behaupten |
| Wellenform | im Hero, im Logo, im Favicon und im Vorschaubild | Die bestehende Wellen-Bildmarke lässt sich als Stimme lesen. So entsteht ein Wiedererkennungszeichen ohne neues Logo |
| Bewegung | eine einmalige Hero-Sequenz und ein steuerbares Beispielgespräch, sonst nur Rückmeldung auf Klicks (Buttons, Menü, FAQ) und die Linie unter dem aktuellen Menüpunkt | Eine gezielte Bewegung wirkt stärker als viele kleine. Animiert werden nur `transform` und `opacity`. Übergänge dauern 150 bis 320 ms, Bewegungen nutzen eine eigene ease-out-Kurve. Wer „Bewegung reduzieren" eingestellt hat, sieht alles sofort vollständig |
| Ehrlichkeit | „Beispiel, nachgestellt" an jeder Abbildung, Versandhinweis unter dem Formular, keine Logos, Zahlen oder Zitate | So verlangt es das Briefing. Für ein junges Unternehmen ist Offenheit das stärkste Vertrauenssignal |

### Abweichungen von `DESIGN_DIRECTION.md`

| Geplant | Umgesetzt | Grund |
|---|---|---|
| Kursivschnitt für Akzente | nur der aufrechte Schnitt 500 | Eine Schriftdatei weniger. Einzelne kursive Wörter in Überschriften wirken schnell nach Vorlage |
| Bildunterschriften „Abb. 1 · …" | „Beispiel, nachgestellt. …" | Dieselbe Ehrlichkeit, ohne Katalognummern |
| Kapitelnummern in der Randspalte („02 — Voice Agents") | Rubrik ohne Nummer | Nummern stehen nur dort, wo der Inhalt wirklich eine Abfolge ist: beim Anruf in drei Schritten und bei der Zusammenarbeit in fünf |
| Hero mit drei Feldern nebeneinander (Anruf, Anliegen, Notiz) | zwei Hälften: Anruf → Telefonnotiz | Eine Idee statt drei Kästen. Das wirkt wie ein echtes Produkt und funktioniert auf dem Handy untereinander |
| Headline-Zeilen blenden nacheinander ein | Headline steht sofort | Sie ist das wichtigste Element im ersten Bild und soll ohne Verzögerung lesbar sein |
| Wandernde Datenpunkte bei den Automatisierungen, Zeitleiste wächst beim Scrollen | beides statisch | Die Hero-Sequenz und das steuerbare Gespräch reichen. Es gibt keine Effekte, die am Scrollen hängen |
| Hero-Kicker in Großbuchstaben (Briefing: „INTELLIGENTE KI-LÖSUNGEN FÜR UNTERNEHMEN") | gleicher Wortlaut in normaler Schreibung | Besser lesbar und weniger nach Vorlage. Kicker und Rubriken bleiben, weil das Briefing sie vorgibt |
| Kritisches CSS inline plus nachgeladenes Stylesheet (alter Stand) | ein normales Stylesheet | Vorher musste das CSS an drei Stellen gepflegt werden. Der Preis dafür steht unter „Messwerte" |

### Abweichungen beim Text

- **4.3:** „Ihr Unternehmen bleibt erreichbar. Auch wenn gerade niemand abnehmen kann." statt „… ans Telefon gehen kann". Das ist kürzer und sagt dasselbe.
- **4.4:** „Nicht mehr von Hand erledigen, was sich sinnvoll automatisieren lässt." statt „manuell … intelligent". Das ist Alltagssprache, und „sinnvoll" passt zum Hinweis, dass sich nicht alles lohnt.
- **4.6:** Die Überschrift lautet „So arbeiten wir zusammen.", die Rubrik heißt „So funktioniert's" wie der Menüpunkt.
- **Absende-Button:** „Erstgespräch anfragen" statt „Kostenloses Erstgespräch vereinbaren". Solange es keinen Kalender gibt, wird beim Absenden noch nichts vereinbart.
- **Hero-Headline:** Variante V1 aus `WEBSITE_PLAN.md`. Eine Bestätigung ist optional (E9).
- **Reihenfolge:** Das Beispielgespräch steht direkt nach den Voice Agents, dazu kommen ein eigener Block „Lösungen" und ein Link zum Bewertungsaufsteller. Begründet ist das in `WEBSITE_PLAN.md`, Abschnitt 11.

---

## 3. Review (Phase 3)

Geprüft wurde mit vier Skills:

- `frontend-design` für Aufbau und Gestaltung
- `emil-design-eng` für Bewegung und Interaktion
- `impeccable` für Kritik, Feinschliff und Detektor
- `web-design-guidelines` für die Regelprüfung

Die Kritik lief in einem Durchgang und ohne Rückfragen, wie es das Briefing für alle Phasen nach Phase 1 vorsieht.

**Ergebnis der Kritik: 28 von 36 Punkten (78 %, „gut").**

- **Stärken:** die durchgehende Bildidee „Anruf → Notiz", Ehrlichkeit als Gestaltungsmittel und eine klare typografische Hierarchie mit sparsamem Kupfer.
- **Kognitive Last: moderat.** Es gibt mehrere Listen mit sechs Einträgen, und die Navigation hat sechs Punkte plus Button, wie vom Briefing vorgegeben.

| Fund | Priorität | Status |
|---|---|---|
| F10 „Über uns" und vier FAQ-Antworten sind Platzhalter, die Gründer bleiben unsichtbar | hoch (Inhalt) | braucht eure Angaben: I7, I8, A2, I2–I5 |
| F12 Das Absenden hängt am E-Mail-Programm, solange kein Formulardienst eingerichtet ist | hoch (Technik) | braucht eure Entscheidung: I9, T3 |
| F1 Der Button unter „So funktioniert's" (und auf dem Bewertungsaufsteller) war unterstrichen | mittel | behoben |
| F2 Der Menüpunkt „So funktioniert's" führte zur Rubrik „Zusammenarbeit" | mittel | behoben |
| F3 Das mobile Menü endete mitten im Bildschirm, direkt über dem Hero-Button | mittel | behoben: volle Höhe, die Seite scrollt nicht mit |
| F13 Der Anruf-Button verdeckte auf dem Handy im Hero die Telefonnotiz und stand im Formular direkt neben „Erstgespräch anfragen" (beim Test am 03.12. gefunden) | mittel | behoben (03.12.): Er erscheint erst nach dem Hero und verschwindet im Kontaktbereich und im Footer, wo es eigene Kontaktwege gibt. Ohne JavaScript steht er wie bisher immer da |
| F4 Die beiden Links unter „Hier setzen wir an" standen unterschiedlich hoch | niedrig | behoben |
| F5 Der Abstand Hero → Alltag war größer als alle anderen | niedrig | behoben |
| F8 Footer auf dem Handy: zwölf Links in einer Spalte | niedrig | behoben: zwei Spalten |
| F6 Das Beispielgespräch zeigt vor dem Abspielen ein leeres Blatt | niedrig | behoben (03.12.): Die erste Zeile mit dem KI-Hinweis steht schon vorher da |
| F7 Das ganze Gespräch lässt sich nicht auf einmal lesen | niedrig | behoben (03.12.): „Alles zeigen" ersetzt „Neu starten", das „Abspielen" und „Nochmal abspielen" ohnehin doppelte. Der Knopf ruht, solange schon alles dasteht |
| F9 Die Navigation zeigt nicht, in welchem Abschnitt man gerade ist | niedrig | behoben (03.12.): Kupferlinie unter dem Menüpunkt, im Handy-Menü unterstrichen, für Screenreader `aria-current`. Das Beispielgespräch zählt zu „Voice Agents". Abschnitte ohne eigenen Menüpunkt (Alltag, Automatisierungen, Weitere Lösungen) markieren nichts |
| F11 Der Voice Agent wird an vier Stellen erklärt, die Seite ist lang | niedrig | bewusst so, der Aufbau folgt dem Briefing |

Zuordnung: P1 = hoch, P2 = mittel, P3 = niedrig.

**Detektor** (`impeccable detect` auf Quelltext und gerenderter Seite bei 1440 und 390 px):

- **Gerenderte Seite:** Nach den Korrekturen bleibt nur „cream-palette", also die Papierfarbe, die Richtung B festlegt. Einzelne Wörter in der letzten Zeile verhindert jetzt `text-wrap`.
- **Quelltext-Scan:** Er meldet zusätzlich 59 × „cramped-padding". Das sind Fehlalarme, in der gerenderten Seite tritt nichts davon auf.
- **Größenstufe:** Zwischen Fließtext und H3 liegt nur ein kleiner Schritt (18 → 22 px). Die H3 hebt sich zusätzlich durch Serifenschrift und Schnitt ab.
- **Bewertungsaufsteller:** Der Hinweis betrifft die gezeichnete Abbildung, sie bleibt bewusst.

**Web Interface Guidelines:**

- **Behoben:**
  - Fokusziele landen unter dem Sticky-Header (`scroll-padding-top`)
  - Umbrüche (`text-wrap`)
  - `touch-action: manipulation`
  - Feld „Telefon oder E-Mail" mit `autocomplete`, `spellcheck` und `autocapitalize`
  - geschützte Leerzeichen in Telefonnummern und „z. B."
  - typografische Anführungszeichen
  - `translate="no"` auf dem Markennamen
- **Bewusst nicht umgesetzt:**
  - Title Case, weil die Regel fürs Deutsche nicht gilt
  - `overscroll-behavior: none` für die ganze Seite, weil es die Wischgeste „Zurück" auf dem Mac stört
  - Warnung beim Verlassen eines ausgefüllten Formulars, bei drei Feldern unverhältnismäßig
  - Reiter des Beispielgesprächs in der URL, das bringt keinen Mehrwert

---

## 4. Technischer Test (Phase 4)

| Prüfung | Ergebnis |
|---|---|
| Screenshots bei 360, 390, 768, 1024 und 1440 px | Geprüft. Zwei Fehler gefunden und behoben: Bei 768 px ließ sich die Seite 13 px seitlich scrollen, weil der Footer zu früh vierspaltig wurde (jetzt gibt es eine Zwischenstufe mit drei Spalten). Bei 1024 px brach die E-Mail-Adresse mitten im Wort um (die Kontaktspalte ist jetzt mindestens 16rem breit) |
| Seitliches Scrollen | bei keiner Breite, auch auf den Unterseiten nicht |
| Touch-Ziele | keins unter 24 × 24 px (WCAG 2.2 AA). Die Kontaktlinks sind jetzt 44 px hoch |
| Navigation | Desktop und Handy: Das Menü öffnet mit Enter, Tab führt hinein, Escape schließt es und setzt den Fokus zurück. Ein Menülink schließt das Menü, und das Ziel liegt sichtbar unter dem Header. Die Markierung des aktuellen Abschnitts stimmt bei 390 und 1440 px für alle elf Abschnitte, am Seitenende und nach einem Klick im Menü |
| Links und CTAs | 38 Links auf der Startseite, 25 bis 28 auf den Unterseiten. Kein toter Anker, alle Seiten und Dateien antworten mit 200 |
| Formular | Pflichtfelder melden Fehler am Feld (`aria-invalid`, `aria-describedby`), der Fokus springt zum ersten Fehler. Eine unklare Angabe bei „Telefon oder E-Mail" wird erkannt. Eine gültige Anfrage öffnet das E-Mail-Programm und zeigt eine ehrliche Rückmeldung |
| Beispielgespräch | Reiter per Pfeiltasten, Pos1 und Ende. Abspielen, Pause und Alles zeigen gehen per Tastatur, der Fokus bleibt dabei auf dem Knopf. „Alles zeigen" füllt Gespräch und Notiz sofort, danach startet „Abspielen" von vorn. Die Höhe bleibt beim Umschalten gleich (579 / 579 px), CLS 0,0005 während der Wiedergabe. Bei 360 px stehen alle drei Reiter in einer Zeile |
| Anruf-Button (Handy) | In 40-px-Schritten durch alle vier Seiten gescrollt (Startseite bei 360 und 390 px, Unterseiten bei 390 px): Über Hero, Kontaktbereich und Footer ist er ausgeblendet, dazwischen sichtbar. In keinem Schritt stand er über einem dieser Abschnitte. Ausgeblendet ist er auch für Tastatur und Screenreader nicht erreichbar (`visibility: hidden`). Ohne JavaScript steht er immer da, und der Footer hält dann Platz für ihn frei |
| Tastatur | 56 Fokus-Stopps in Lesereihenfolge, jeder mit sichtbarem Fokusrahmen, keiner hinter dem Sticky-Header. Der Skip-Link führt direkt in den Inhalt |
| `prefers-reduced-motion` | Hero und Gespräch sind sofort vollständig, nichts animiert, kein weiches Scrollen |
| SEO-Grundlagen | Jede Seite hat genau eine H1, Title und Meta-Description. Canonical und Vorschaubild sind gesetzt, die strukturierten Daten gültig. Impressum und Datenschutz stehen auf `noindex` |
| Verlauf | Lighthouse markierte ein erzwungenes Layout beim Start (`main.js` las `scrollY`, bevor die Seite das erste Mal gezeichnet war). Das ist behoben, die Prüfung läuft jetzt nach dem ersten Bild |

---

## 5. Messwerte

**So wurde gemessen:**

- **Werkzeug:** Lighthouse 13.7, mobil, in der Standardeinstellung. Simuliert werden ein Mittelklasse-Handy, eine langsame 4G-Verbindung (150 ms Latenz, 1,6 Mbit/s) und eine vierfach gedrosselte CPU.
- **Vorher und nachher:** „Vorher" ist der Ausgangsstand aus dem Zweig `main`, „nachher" der Stand auf `website-v1`.
- **Auslieferung:** Beide Stände liefen über denselben kleinen Testserver mit gzip, so wie bei einem normalen Hoster.
- **Läufe:** Startseite als Median aus drei Läufen, die übrigen Seiten mit je einem Lauf.

| Seite | Stand | Performance | Barrierefreiheit | Best Practices | SEO | LCP | TBT | CLS | Übertragen |
|---|---|---|---|---|---|---|---|---|---|
| Startseite | vorher | 99 | 100 | 100 | 100 | 0,67 s | 100 ms | 0 | 40 KiB, 6 Anfragen |
| Startseite | **nachher** | **100** | **100** | **100** | **100** | **0,75 s** | **0 ms** | **0** | 81 KiB, 8 Anfragen |
| Bewertungsaufsteller | vorher | 96 | 100 | 100 | 100 | 0,60 s | 236 ms | 0 | 39 KiB, 5 Anfragen |
| Bewertungsaufsteller | **nachher** | **100** | **100** | **100** | **100** | **0,75 s** | **62 ms** | **0** | 73 KiB, 6 Anfragen |
| Impressum | nachher | 100 | 100 | 100 | 63 \* | 0,75 s | 7 ms | 0 | 71 KiB, 6 Anfragen |
| Datenschutz | nachher | 100 | 100 | 100 | 63 \* | 0,75 s | 0 ms | 0 | 72 KiB, 6 Anfragen |

\* Absichtlich: Beide Seiten stehen auf `noindex`, und Lighthouse wertet das als „nicht indexierbar".

**Ziele aus dem Briefing:** LCP ≤ 2,5 s, CLS ≤ 0,1, alle Kategorien ≥ 90. **Alle sind erfüllt.** INP lässt sich nur mit echten Besuchern messen. Der Laborwert dafür ist die Total Blocking Time (TBT), sie liegt bei 0 ms (gut ist unter 200 ms).

**Einordnung:**

- **Schneller bedienbar, aber minimal später sichtbar.** Die Blockierzeit sinkt auf der Startseite von 100 auf 0 ms, beim Bewertungsaufsteller von 236 auf 62 ms. Der LCP steigt dagegen um 0,08 s (0,67 → 0,75 s).
  - **Grund:** Das alte Design hatte das kritische CSS direkt im HTML. Das neue lädt ein normales Stylesheet, das kostet eine Netzwerkrunde mehr.
  - **Dafür:** Das CSS wird nur noch an einer Stelle gepflegt.
  - **Falls echte Besucherdaten später etwas anderes zeigen,** lässt sich das kritische CSS wieder einbetten.
- **Doppelte Datenmenge, aus gutem Grund.** Übertragen werden 81 statt 40 KiB, weil die Seite deutlich mehr Inhalt hat (elf Abschnitte, drei Gespräche, neun FAQ) und zwei Schriften statt einer. Das liegt im eigenen Budget von 200 KB für die Startseite ohne Fotos. Die Gründerfotos (A2) laden später erst beim Scrollen (`loading="lazy"`).
- **Ohne Komprimierung geht viel verloren.** Gegenprobe auf dem lokalen Testserver ohne Komprimierung (je ein Lauf, vor der letzten Änderung an `main.js` gemessen):
  - neu: Performance 99, LCP 1,51 s, 166 KiB
  - alt: Performance 98, LCP 0,84 s, 78 KiB

  Deshalb steht die Prüfung in der README (Schritt 6 unter „Vor dem Livegang") und als T4 in `OFFENE_PUNKTE.md`.
- **CLS ist 0 auf allen Seiten**, auch während das Beispielgespräch läuft (0,001).
- **Nachmessung am 03.12. (nach F6, F7 und F9):** Die Startseite bleibt bei 100 in allen vier Kategorien, mit TBT 0 ms und CLS 0.
  - **Der LCP schwankt je nach Lauf zwischen 0,75 und 1,1 s**, beim Stand davor genauso. Abwechselnd gemessen, je sechs Läufe in beiden Reihenfolgen: Median 1,05 s neu, 1,00 s davor.
  - **Eine direkte Messung im gedrosselten Browser zeigt keinen Unterschied:** gleich viele Layout-Durchgänge, gleiche Dauer.
  - **Die 0,75 s in der Tabelle** sind deshalb als „0,75 bis 1,1 s" zu lesen, weit unter dem Ziel von 2,5 s.
- **Nachmessung am 03.12. (nach dem Anruf-Button):** Barrierefreiheit, Best Practices und SEO bleiben bei 100, CLS bei 0. Die Performance zeigt meist 99 statt 100, weil die Blockierzeit (TBT) in der Simulation von 0 auf 44 bis 100 ms steigt. Abwechselnd gemessen, je sechs Läufe in beiden Reihenfolgen: Der alte Stand hatte immer 0 ms, der neue fünfmal 100 ms und einmal 43 ms.
  - **Im Browser ist es nicht mehr Arbeit.** Der vollständige Lighthouse-Mitschnitt zeigt für beide Stände dieselbe Last beim Laden: längste Aufgabe 48 bzw. 47 ms, Style und Layout zusammen 47 bzw. 45 ms. In einzelnen Läufen beider Stände ist die erste Aufgabe etwa doppelt so lang, mit der Blockierzeit hat das nichts zu tun. Der Anruf-Button ändert beim Laden nichts, sein Beobachter meldet einmal „Hero liegt darunter".
  - **Die Ursache ist die Netzsimulation.** Lighthouse rechnet aus dem lokalen Test hoch, wie die Seite über langsames 4G lädt, und übernimmt dabei, welche Datei über welche Verbindung kam. Chrome gibt `main.js` die Verbindung, die zuletzt frei wurde. Auf dem lokalen Testserver entscheidet sich das um Bruchteile von Millisekunden: Im alten Stand war es die Verbindung einer Schrift, im neuen die des CSS. CSS und Skript zusammen sind größer als die 14,6 KB, die eine frische Verbindung in der ersten Runde überträgt. In der Simulation ist das Skript deshalb eine Runde (150 ms) später da, läuft erst nach dem ersten Bild und zählt als Blockierzeit. Mit derselben Verteilung wäre der alte Stand genauso betroffen gewesen, denn dort waren CSS und Skript zusammen 16,7 KB groß.
  - **Auf dem echten Server neu messen** (Schritt 4 der nächsten Schritte). Übliche Hoster liefern per HTTP/2 über eine einzige Verbindung aus, damit rechnet die Simulation anders als mit dem lokalen Testserver.

**Dateigrößen (unkomprimiert / gzip):**

| Datei | vorher | nachher |
|---|---|---|
| `index.html` | 28,5 / 8,0 KB | 55,8 / 13,2 KB |
| `css/style.css` | 21,0 / 5,3 KB | 46,8 / 10,9 KB |
| `js/main.js` | 4,8 / 2,0 KB | 18,3 / 5,8 KB |
| Schriften | Manrope, 24,8 KB | Newsreader 23,6 KB + Source Sans 3 28,9 KB |

**JavaScript-Budget:** `main.js` liegt mit 18,3 KB über dem eigenen Budget von 15 KB (`WEBSITE_PLAN.md`). Die letzten 2,5 KB kamen mit „Alles zeigen", der Markierung in der Navigation und dem Anruf-Button dazu. Übertragen werden 5,8 KB, ein großer Teil der Datei sind Kommentare, die die Pflege erleichtern. Ein Build-Schritt nur zum Verkleinern lohnt sich dafür nicht.

**Phase 1:** Ohne Node.js wurde damals nur im eingebauten Browser gemessen (lokal und ohne Drosselung: LCP 0,28 s). Diese Werte sind mit Lighthouse nicht vergleichbar, die Messung oben ersetzt sie.

---

## 6. Was noch fehlt und was ihr liefern müsst

Die vollständige Liste mit Kennungen steht in `OFFENE_PUNKTE.md`. Die Suche nach `[[PLATZHALTER` in den `.html`-Dateien findet jede Stelle (17 auf drei Seiten).

**Vor dem Livegang nötig:**

- **Über uns:** Name des zweiten Gründers, Rollen und Kurztexte (I7), die Markenstory (I8), Fotos (A2)
- **Voice-Agent-Fakten:**
  - welche Funktionen heute laufen und getestet sind (I1)
  - ob die bestehende Rufnummer weiter genutzt werden kann (I3)
  - Integrationen (I2)
  - Übergabe an Mitarbeiter (I4)
  - Plattform und Datenverarbeitung (I5)
- **Hosting:** ein Anbieter mit Rechenzentrum in der EU, AVV abschließen (I11). Die Rechtsform, falls ihr als GbR auftretet (R1)
- **Formular:** Formulardienst und Postfach (I9, T3)

**Mit vorläufiger Lösung umgesetzt, eure Entscheidung steht aus:**

- Name und Domain (E1, E2)
- dritte Säule (E4)
- bisherige Leistungen und Bewertungsaufsteller (E5)
- regionaler Bezug (E6)
- Preise (E7)
- Hero-Headline (E9)
- Demo Stufe B (I6)

---

## 7. Empfohlene nächste Schritte (Top 5)

1. **„Über uns" füllen** (I7, I8, A2). Hier ist die größte Vertrauenslücke vor dem Kontakt (F10). Die Fotos lassen sich ohne Layoutänderung einsetzen, siehe README.
2. **Formulardienst einrichten**, möglichst mit Sitz in der EU, und die Datenschutzerklärung anpassen (I9, T3, R2). Danach sendet das Formular direkt (F12).
3. **Voice-Agent-Fakten liefern** (I1–I5). Damit werden die vier FAQ-Antworten fertig und können in die strukturierten Daten.
4. **Hosting festlegen und prüfen** (I11, R1, T4):
   - Rechenzentrum in der EU und AVV
   - Komprimierung (gzip oder Brotli) und Browser-Caching aktiv
   - Impressum und Datenschutz gegenprüfen lassen

   Danach Lighthouse auf dem echten Server wiederholen.
5. **Beispielgespräch weiterentwickeln:** später eine echte Demo-Nummer oder eine Hörprobe (I6, A5). Die erste Zeile vor dem Abspielen (F6) und „Alles zeigen" (F7) sind seit 03.12. umgesetzt.

---

## 8. Definition of Done (V1)

- [x] Alle Sektionen aus Abschnitt 4 des Briefings vorhanden, Texte ausgearbeitet, Design einheitlich
- [x] Keine erfundenen Referenzen, Zahlen oder Funktionen. Alle Platzhalter sichtbar markiert und in `OFFENE_PUNKTE.md`
- [x] Demo-Stufe A ehrlich dargestellt („Beispiel, nachgestellt")
- [x] Impressum und Datenschutz vorhanden (mit Platzhaltern), im Footer verlinkt
- [x] Mobil geprüft (360 und 390 px), keine horizontalen Scrollbalken, Touch-Ziele gut bedienbar
- [x] Lighthouse mobil ≥ 90 in allen vier Kategorien. Begründete Ausnahme: SEO 63 auf Impressum und Datenschutz, weil diese Seiten absichtlich nicht in Suchmaschinen erscheinen sollen (`noindex`)
- [x] Tastaturbedienung und sichtbarer Fokus, `prefers-reduced-motion` getestet
- [x] Ein H1, saubere Hierarchie, Title und Meta-Description gesetzt
- [x] `IMPLEMENTATION_REPORT.md` liegt vor

---

## 9. Commits auf `website-v1`

Ausgangsstand auf `main`: `ef1aabc`. Auf `website-v1` folgen:

| Commit | Inhalt |
|---|---|
| `40e2b68` | Phase 0: Audit der bestehenden Seite und Liste offener Punkte |
| `e2f86ee` | Phase 1: drei Designrichtungen und Seitenplan |
| `b2ded3e` | Phase 1: visuelle Vorschau der drei Designrichtungen |
| `e141671` | Offene Punkte: zwei Gründer, Schriften-Download erlaubt, Node.js vorhanden |
| `d5c2b16` | Phase 2.1: Grundlagen Richtung B, Header, Hero mit Telefonnotiz, Footer |
| `f3a5f25` | Phase 2.2: Alltag, Lösungen und Voice Agents |
| `7eb2c05` | Phase 2.3: Beispielgespräch mit drei Branchen |
| `903a71a` | Phase 2.4: Automatisierungen, Weitere Lösungen, Zusammenarbeit, Über uns, FAQ, Kontakt |
| `b47917c` | Phase 2.5: Impressum, Datenschutz und Bewertungsaufsteller im neuen Design |
| `39481ef` | Phase 2.6: Vorschaubild, README, offene Punkte |
| `86f5a20` | Phase 3: Review-Funde behoben |
| `6336dad` | Phase 4 und 5: Testfunde behoben, Messwerte, dieser Bericht |
| `a432001` | README: `.impeccable/` ebenfalls nicht hochladen |
| `948400b` | Beispielgespräch und Navigation: erste Zeile vorab, „Alles zeigen", aktiver Abschnitt (F6, F7, F9) |
| `d5595c7` | Bericht und README zu F6, F7 und F9 nachgezogen |
| `0aee7c3` | Anruf-Button (Handy): nur zwischen Hero und Kontaktbereich sichtbar (F13) |
| letzter Commit | Bericht und README zum Anruf-Button nachgezogen |

Nichts davon ist hochgeladen oder gepusht.

## 10. Umbau 2026 (Branch `rebrand`)

Neue Marke (Logo, Navy/Petrol/Teal, Manrope), neue Startseite nach dem roten Faden in `.claude/skills/filsweb-conversion-website/SKILL.md`. Lighthouse mobil, 3 Läufe, Median, lokal mit `npm run serve` (ohne Komprimierung).

| Stand | Perf. | LCP | TBT | CLS | A11y/BP/SEO |
|---|---|---|---|---|---|
| Ausgangslage (vor Phase 1) | 0,91–0,93 | 2,15–2,20 s | 250–307 ms | 0 | 100 |
| Phase 1 Marke | 0,97 | 2,18 s | 126–146 ms | 0 | 100 |
| Phase 2 Startseite | 0,99 | 1,95 s | 6–74 ms | 0 | 100 |
| Phase 3 Bewegung | 0,99 | 1,80 s | 0–41 ms | 0 | 100 |
| Phase 4 Unterseiten (6 Seiten × 3 Läufe) | 0,99 | 1,80 s | 0–41 ms | 0 | 100 |
| Phase 5 Critique und Polish (6 Seiten × 3 Läufe) | 0,99 | 1,80 s | 0–59 ms | 0 | 100 |

### Phase 1: Marke
- Tokens aus SKILL.md, Kupfer, Papier, Newsreader (Datei und `@font-face`) und die alte Wellen-Bildmarke entfernt.
- Manrope für Überschriften, metrisch angepasste Ersatzschriften gegen Layoutsprünge.
- LCP lag mit 2,18 s noch über der Schwelle; in Phase 2 behoben.

### Phase 2: Startseite
- Neun Sektionen mit Überleitungssätzen: Hero, Alltag, Ablauf (Pipeline), Leistungen, Beispielgespräch (Navy), Check, Über uns mit Grundsätzen, FAQ, Abschluss mit Kurzformular (Navy).
- Alle Texte neu, geprüft gegen die Verbotsliste in `copy-rules-de.md` und auf Sätze über 20 Wörter.
- Beispielgespräch: Kfz-Gutachter, Salon, Hausverwaltung; Klingel-Moment, Live-Region nur bei selbst gestarteter Wiedergabe, Reiter per Pfeiltasten, „Alles zeigen“.
- Sticky-Leiste auf dem Handy („Anrufen“, „Check anfragen“) ersetzt den `call-fab`; erscheint nach dem Hero, verschwindet über Formular und Footer.
- Unterseiten haben denselben Header und Footer; ihr Inhalt folgt in Phase 4.
- Ladezeit: `main.js` lädt nach dem `load`-Ereignis; Logo im Header inline aus `assets/logo/filsweb-logo.min.svg` (Pfade gerundet, ohne C2PA-Metadaten, 12,5 statt 31,4 KB; Originale unverändert). Einrückung im HTML auf ein Leerzeichen pro Ebene.
- Annahmen im Text: `OFFENE_PUNKTE.md`, Abschnitt P1–P8.

### Phase 3: Bewegung
- Logo: Zeichen deckt sich von unten auf (`clip-path`), Knoten leuchtet kurz (≤ 900 ms), nur beim ersten Aufruf einer Sitzung (`sessionStorage`, Klasse `.intro`).
- Hero-Kette: einmal beim ersten Sichtkontakt: Suchtreffer, Anruf mit Wackeln und Wellenform, Notiz füllt sich, Häkchen zeichnen sich (ca. 2,9 s). Ohne JavaScript und bei reduzierter Bewegung Endzustand.
- Pipeline: Strich und Knoten scroll-gekoppelt (`view-timeline`, in `@supports`); sonst `.is-visible` per IntersectionObserver. Handy: senkrechte Verbindungen wachsen.
- Beispielgespräch: Klingel-Moment mit Wackeln und Schein, „Nochmal abspielen“. Leistungskarten: Hover hebt 2 px, Schatten nur über Deckkraft, Bogen-Pfeil läuft zum Knoten. Formular-Erfolg: Button wird zum Häkchen. Seitenwechsel: 200-ms-Überblenden (View Transitions, nur wo unterstützt).
- Behoben: Die Zeilen des Beispielgesprächs blendeten beim Scharfschalten sichtbar aus (Ursache des sporadischen axe-Kontrastfehlers).
- Ladezeit: Bewegung unterhalb des ersten Bildschirms in `css/bewegung.css`, Unterseiten-Styles in `css/unterseiten.css`. `bewegung.css` und `main.js` laden erst nach dem ersten Bild (`PerformanceObserver` auf `paint`, spätestens nach 3 s). Ergebnis: LCP 1,80 s, FCP 1,20 s, Perf. 0,99, TBT ≤ 41 ms, CLS 0.
- Geprüft nach den Standards aus `review-animations` (der Skill lässt sich nur von euch aufrufen; Prüfung von Hand): Hover-Bewegung nur bei `hover: hover`, Bogen-Pfeil auf 260 ms gekürzt, Sticky-Leiste mit `--ease-out`.

### Phase 4: Unterseiten, SEO und GEO
- Neu: `sichtbarkeit.html`, `ki-telefonassistent.html`, `komplettsystem.html`, `check.html`. Jede Seite hat eigenen Title (≤ 60 Zeichen), eigene Description, eine H1, Brotkrumen, FAQ, einen primären CTA zu `check.html` und einen Link zur Demo oder zum Ablauf. `check.html` trägt das Anfrageformular (Feld „Seite“ = „Check-Seite“).
- `bewertungen.html` neu geschrieben: „wir“ statt „ich“, unbelegte Zahlen gestrichen, Anfrage über `check.html`.
- Impressum und Datenschutz: nur neues Design, Rechtstext unverändert (R1 offen).
- JSON-LD auf allen acht Seiten: `@graph` aus `schema-vorlage.json`, auf den Leistungsseiten zusätzlich `WebPage`, `BreadcrumbList` und `Service` (Anbieter = `#org`). Kein `AggregateRating`, kein `FAQPage`.
- `robots.txt` (alle Crawler erlaubt, die KI-Crawler aus SKILL.md zusätzlich namentlich), `sitemap.xml` (sechs indexierbare Seiten; Impressum und Datenschutz stehen auf `noindex`), `llms.txt`.
- QA: alle acht Seiten in `tests/site.spec.js`, die sechs indexierbaren in `lighthouserc.json`. Behoben: horizontales Scrollen bei 320/360 px durch geschützte Leerzeichen in langen Überschriften; Lighthouse-SEO 0,92 wegen Linktext „Start“ in den Brotkrumen, jetzt „Startseite“.
- Ergebnis: html-validate 0 Fehler, Playwright 57/57 (axe 0), alle LHCI-Läufe Perf. 0,99, LCP 1,80 s, CLS 0, A11y/BP/SEO 100. Startseite unverändert schnell, weil die Unterseiten-Styles nur in `unterseiten.css` stehen.
- Neue Platzhalter und Annahmen: `OFFENE_PUNKTE.md`, Abschnitte „Platzhalter auf den Unterseiten“ und U1–U11.

### Phase 5: Critique, Guidelines, Polish

Prüfungen am 5. Dezember 2026:
- `/impeccable critique` mit zwei getrennten Prüfungen: Designprüfung und Detektor. Ergebnis vorher 22/32 (Heuristiken 7 und 10 n/a, Persuade-Seite).
  - 1 × P0, 5 × P1, 11 × P2, 15 × P3.
  - Detektor: 40 `cramped-padding` und 3 `dark-glow`, alle Fehlalarme (Trennlinien, Sektionsränder, normaler Kartenschatten).
  - Echt waren Einzelwörter in der letzten Zeile und der zu knappe Rand des Foto-Platzhalters.
- `web-design-guidelines`: fehlende Hover-Zustände an Textlinks der Unterseiten; sonst bestanden (Fokus, Labels, `aria-live`, Bildmaße, Safe Area, `touch-action`, keine `transition: all`).

Behoben (P1/P2):
- Unterseiten zweispaltig mit eigener Abbildung:
  - Sichtbarkeit: Suchtreffer.
  - KI-Telefonassistent: Anruf und Notiz.
  - Komplettsystem: Skizze „Ihre Angaben“ an drei Ziele.
  - Bewertungen: Skizze des Aufstellers.
  - Abschnitte mit Schritten oder Listen: Überschrift links, Inhalt rechts.
- `check.html`: Formular im ersten Bildschirm. Alle CTAs der Unterseiten und die Sticky-Leiste führen direkt zu `check.html#anfrage`.
- Platzhalter neutral (weiß, grau gestrichelt) statt orange. Rubriken ohne Bogen-Icon, der Bogen bleibt für Verbindungen. Überleitungen leiser.
- Startseite:
  - Komplettsystem-Karte hell, Preisfrage als sichtbare Zeile.
  - KI-Karte mit vier Punkten statt zwei.
  - Abschluss nennt, wer sich meldet.
  - Footer heller abgesetzt.
  - Demo-Knopf „Gespräch starten“ statt „Abspielen“, weil es keinen Ton gibt.

Polish (P3):
- „Fragen“ statt „FAQ“ im Menü, Telefonnummer im Handymenü.
- Sticky-Leiste erscheint, sobald der Haupt-Button aus dem Bild ist.
- Fokusring in Petrol (Navy: helles Teal).
- Fehlermeldungen mit Zeichen statt nur Farbe.
- Hero-Verlauf ohne harte Kante, Demo-Überleitung linksbündig, Branche auf den Szenenkarten kräftiger.
- `text-wrap: pretty` für Absätze.

Bewusst offen:
- F1 Formularversand (T1) und F2 E-Mail-Domain (I1): brauchen Konten bzw. Angaben der Gründer; im README als Pflicht vor dem Livegang markiert.
- F17 Hero-Headline: Entscheidung E1.
- F20 Menü-Markierung auf Unterseiten: Die Menüpunkte zeigen auf Abschnitte der Startseite, `aria-current` wäre dort falsch; die Brotkrumen zeigen den Ort.
- F22 Reihenfolge Button/Hinweis: würde das Desktop-Layout aller Hero-Bereiche ändern; kein Nutzerproblem.
- F23 `inputmode="tel"`: Die Handy-Zahlentastatur hat kein „@“, E-Mail-Adressen wären dann kaum eingebbar.
- F24 Tippziele: betroffen sind nur Links im Fließtext, die WCAG 2.5.8 ausnimmt.

Ergebnis: html-validate 0, Playwright 57/57 (axe 0), alle LHCI-Läufe Perf. 0,99, LCP 1,80 s, TBT ≤ 59 ms, CLS 0, A11y/BP/SEO 100.

## 11. Runde 2 (Branch `runde-2`, 06.12.2026)

Grundlage: `RUNDE_2.md`. Skills neu eingespielt (filsweb-conversion-website, humanizer, offers, schema, seo-audit).

| Commit | Inhalt |
|---|---|
| d327c9d | Block 1 (B1–B4, B14): Glas-Header, SVG-Menü-Icon, treibender Aqua-Hintergrund (Scroll und Maus), Koralle für alle primären CTAs, Pipeline-Linie trifft alle Knoten |
| 633592a | Block 2 (B5–B13, B15): Hero neu, Beispiel wechselt die Branche, keine Region, Überleitungen im Fließtext, Scroll-Reveals, Monogramme statt Fotos |
| 15cfecd | Block 3 (B16, C8): Texte der Startseite neu, Fließtext ohne FAQ 586 Wörter (vorher 704) |
| 5a209ef | Block 4 (C1–C7): Überleitungen der Unterseiten, Titles ≤ 60 Zeichen ohne Süßen, Abschluss als Karte getrennt vom Footer |
| 234f5b8 | Block 5 (D1, D3): Rechner „Was kostet ein verpasster Anruf?“ auf `ki-telefonassistent.html`, Branchenwahl |
| b76611e, b1858a0, c057923 | Block 6: Critique-Korrekturen in drei Durchgängen |

Abweichungen und Entscheidungen:
- D3 Branchenwahl: zuerst als Chips im Hero gebaut; die Critique wertete drei Branchen-Leisten vor dem ersten Scrollen als Überladung. Jetzt sind die Demo-Reiter die eine Branchenwahl („vor der Demo“, wie in RUNDE_2 erlaubt); jede Auswahl setzt auch das Hero-Beispiel.
- Mobil bleibt der Textlink „Beispielgespräch ansehen“ ausgeblendet, sonst fällt die Mikrozeile aus dem ersten Bildschirm (B9).
- Formular: `action="mailto:…"` als Rückfall ohne geladenes JS, Formspree-Endpunkt in `data-endpoint` (README angepasst). Nach dem Absenden fertige Nachricht zum Kopieren.
- Schema: `areaServed` der Service-Einträge auf DE/AT/CH; E-Mail im Schema bleibt Platzhalter (I1).
- `review-animations` liegt in `.claude/skills/`, ist aber nicht per Skill-Aufruf freigegeben (`disable-model-invocation`); die Regeln wurden direkt aus der SKILL.md angewandt.

Messwerte (Lighthouse CI, Mobil-Emulation, je 3 Läufe, alle 6 Seiten): Performance 99, Barrierefreiheit 100, Best Practices 100, SEO 100, LCP 1,80–1,95 s, CLS 0, TBT 0 ms. html-validate 0 Fehler, Playwright 57/57 (axe 0, Reduced Motion ohne laufende Animation).

Impeccable-Critique Startseite: vorher 22/32 (8 Heuristiken, 7 und 10 n/a). Jetzt 31/40 über alle 10, auf derselben Basis 25/32. Verlauf dieser Runde: 23 → 24 → 25 von 32. Offen aus der Critique: Demo startet mit viel leerer Fläche (P1), Check-Erklärung und Formular liegen auseinander, Geschichte vor der Demo dreimal erzählt, Glas-Header über Navy, Telefonnummer im Desktop-Header.
