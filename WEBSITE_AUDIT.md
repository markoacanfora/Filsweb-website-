# WEBSITE_AUDIT.md – Phase 0: Analyse

Filsweb-Website · Stand 02.12.2026 · Branch `website-v1`
Grundlage: `WEBSITE_BRIEFING.md`, Version 2 vom 01.12.2026

---

## 1. Kurzfazit

- **Technisch** ist die bestehende Seite ein gutes Fundament: statisch, schnell (77 KB, 4 Anfragen), ohne Tracking, mit lokaler Schrift, sauberer Überschriftenstruktur und soliden Barrierefreiheits-Grundlagen. Die harten Regeln des Briefings (keine erfundenen Referenzen, kein Tracking, keine CDN-Schriften) erfüllt sie bereits.
- **Inhaltlich und gestalterisch** ist sie auf ein anderes Angebot gebaut: Websites und Google-Sichtbarkeit für lokale Betriebe im Filstal. Das Briefing beschreibt eine KI-Agentur mit Voice Agents als Hauptangebot. Die Homepage wird deshalb neu aufgebaut, auf dem bestehenden technischen Fundament. Eine Überarbeitung der jetzigen Texte reicht nicht.
- **Der Tech-Stack bleibt.** Statisches HTML/CSS/JS erreicht die Ziele des Briefings (Lighthouse ≥ 90, LCP ≤ 2,5 s) am einfachsten. Ein Framework-Wechsel ist nicht nötig und wird nicht vorgeschlagen.
- **Die drei wichtigsten offenen Fragen** (Details in `OFFENE_PUNKTE.md`):
  1. Ein Gründer oder mehrere? Die Seite spricht heute als Einzelunternehmer („ich"). Das Briefing will „wir, junge Gründer". Beides gleichzeitig geht nicht, ohne größer zu wirken als die Wahrheit.
  2. Bleibt der Name „Filsweb"? Er steht für „Web im Filstal" und passt nur bedingt zu branchenübergreifenden KI-Voice-Agents.
  3. Welche Voice-Agent-Funktionen laufen heute schon und sind getestet? Davon hängen Texte, FAQ und die Demo-Stufe ab.

---

## 2. Projektstruktur und Tech-Stack

| Datei / Ordner | Rolle | Größe |
|---|---|---|
| `index.html` | Startseite: Hero, Leistungen (5 Karten), Über mich, NFC-Teaser, Arbeitsweise (4 Schritte), 3 Fragen, Kontaktformular | 27,8 KB |
| `bewertungen.html` | Eigene Produktseite NFC-Bewertungsaufsteller | 22,3 KB |
| `impressum.html` | Impressum (Einzelunternehmen, Anschrift eingetragen) | 6,8 KB |
| `datenschutz.html` | Datenschutzerklärung (fertig bis auf Hosting-Anbieter) | 10,2 KB |
| `css/style.css` | Komplettes Design, Design-Tokens als CSS-Variablen | 20,5 KB |
| `js/main.js` | Mobilmenü, Header-Zustand, Formular (Formspree / mailto-Fallback), Jahreszahl | 4,7 KB |
| `fonts/manrope-latin.woff2` | Manrope, variabel 200–800, nur lateinischer Zeichensatz | 24,3 KB |
| `assets/favicon.svg`, `assets/og.png` | Favicon (Wellen-Bildmarke), Vorschaubild zum Teilen | 0,3 / 23 KB |
| `README.md` | Betriebsanleitung (Formspree, Foto, kritisches CSS, Pflichtfelder) | – |

- **Kein Build, keine Abhängigkeiten**, kein `package.json`. JavaScript als einzelnes IIFE ohne Bibliotheken.
- **CSS:** eine Datei mit Tokens (Farben, Typo-Skala per `clamp()`, 8-px-Raster). Das kritische CSS für Header und Hero steht zusätzlich inline in `index.html` und `bewertungen.html`. `style.css` lädt asynchron nach (`media="print" onload`).
- **Schrift:** Manrope, lokal ausgeliefert, `preload`, `font-display: swap`.
- **Strukturierte Daten:** `LocalBusiness` (JSON-LD) mit Einzugsgebiet Filstal, Stuttgart, Ulm.
- **Formular:** Formspree, die Formular-ID ist noch der Platzhalter `DEIN_FORMULAR_ID`. Solange er drinsteht, öffnet das Absenden das E-Mail-Programm mit fertiger Nachricht und sagt das auch ehrlich an. Honeypot gegen Spam ist vorhanden.
- **Hosting:** noch nicht festgelegt (Platzhalter in `datenschutz.html`, Abschnitt 3).
- **Git:** Bis heute gab es kein Repository. Am 02.12.2026 in `filsweb/` angelegt: `main` enthält den unveränderten Ausgangsstand (Commit `ef1aabc`), gearbeitet wird auf `website-v1`.
- **Projektanweisungen:** keine `CLAUDE.md`. Die `README.md` enthält verbindliche Hinweise, die weiter gelten: nur Name, Kontaktweg und Anliegen als Pflichtfelder; kritisches CSS synchron halten; keine fremden Server.
- **Lokale Vorschau:** `.claude/serve.ps1` im Projektordner (Port 4173), die Seite liegt unter `/filsweb/index.html`.

---

## 3. Ausgangsmessung (vor allen Änderungen)

Gemessen am 02.12.2026 im eingebauten Browser, lokal, Desktop-Fenster 1024 × 768 px, ohne Netz- und CPU-Drosselung.

| Messwert | Ergebnis | Einordnung |
|---|---|---|
| Anfragen | 4 (HTML, CSS, Schrift, JS) | sehr schlank |
| Datenmenge (unkomprimiert) | 77 KB (HTML 27,8 · CSS 20,5 · Schrift 24,3 · JS 4,7) | sehr gut |
| First Contentful Paint / LCP | 0,28 s (LCP-Element: H1) | lokal, nicht mit Mobilfunk vergleichbar |
| Cumulative Layout Shift | 0,001 | gut (Ziel ≤ 0,1) |
| Überschriften | genau eine H1, Hierarchie H1 → H2 → H3 sauber | gut |
| Title | 87 Zeichen | zu lang, Google kürzt ab ca. 60 |
| Meta-Description | 211 Zeichen | zu lang, Google kürzt ab ca. 155 |

**Lighthouse konnte nicht gemessen werden:** Auf diesem Rechner ist kein Node.js installiert, die Lighthouse-Kommandozeile fehlt also. Die Optionen stehen in `OFFENE_PUNKTE.md` (T1).
**Hinweis zur Messung:** Zwei erste Messungen in der ausgeblendeten Vorschau ergaben 4 bis 9 Sekunden. Das lag an der Vorschau-Umgebung (ein Hintergrund-Tab zeichnet verzögert), nicht an der Seite. Diese Werte habe ich verworfen und bei sichtbarer Vorschau neu gemessen.

---

## 4. Bestehende Website: Stärken

1. **Ehrlich.** Keine erfundenen Referenzen, Zahlen oder Kundenstimmen. Preise werden nicht versprochen, sondern erklärt.
2. **Schnell und schlank.** Kein Framework, nur 4 Anfragen, kritisches CSS inline, Schrift vorgeladen.
3. **Datenschutzfreundlich.** Keine Cookies, kein Tracking, keine externen Ressourcen. Instagram ist nur ein Link.
4. **Gute Grundlagen bei der Barrierefreiheit.** Skip-Link, sichtbarer Fokus, `aria-expanded` und `aria-controls` am Menü, Escape schließt das Menü, Labels an allen Feldern, `prefers-reduced-motion` wird beachtet. Textkontraste: 15,1:1 (Text), 6,8:1 (Sekundärtext), 6,1:1 (Akzent).
5. **Datensparsames Formular.** Nur 3 Pflichtfelder, genau wie im Briefing verlangt.
6. **Rechtstexte**, die zu dem passen, was die Seite technisch tatsächlich tut.
7. **Klare Tonalität.** Sie-Form, kurze Sätze, kaum Fachbegriffe.
8. **Mobiler Anruf-Button**, sinnvoll für eine Zielgruppe, die lieber telefoniert.

---

## 5. Schwächen und Verbesserungspotenzial

### Inhalt und Strategie
- **Das Angebot passt nicht zum Briefing.** KI-Automatisierung ist eine von fünf gleichrangigen Karten, Voice Agents kommen gar nicht vor.
- **Die Positionierung ist lokal und auf Websites ausgerichtet** („Ihr Betrieb ist gut. Nur online findet Sie keiner."). Das Briefing will branchenübergreifend KMU ansprechen.
- **Absender:** Die Seite spricht in der Ich-Form als Einzelunternehmer, das Briefing in der Wir-Form als Gründerteam.
- **Kein Erlebnis:** keine Demo, keine Produktdarstellung, kein Bild im Hero.
- **FAQ:** nur 3 Fragen, nicht auf- und zuklappbar, keine strukturierten Daten.
- **Die Navigation** (Leistungen · Häufige Fragen · Bewertungsaufsteller) entspricht nicht der Struktur aus Briefing Abschnitt 4.

### Gestaltung
- **Sauber, aber austauschbar.** Manrope, Petrol und ein Kartenraster sind ein verbreitetes Muster. Eigenständig ist nur die Wellen-Bildmarke.
- **Wenig Rhythmus:** Leistungen, FAQ und Fakten sind gleichartige weiße Karten hintereinander.
- **Keine Bilder:** Statt eines Fotos steht ein Platzhalter mit den Initialen „MA".

### Technik, Barrierefreiheit und SEO
- **Rahmen der Formularfelder zu schwach:** `#D4D0C5` auf `#FAF9F6` ergibt 1,46:1. WCAG 2.2 (1.4.11) verlangt für Bedienelemente mindestens 3:1.
- **Kritisches CSS wird dreifach gepflegt** (`index.html`, `bewertungen.html`, `style.css`), dadurch laufen die Stände leicht auseinander. Bei 21 KB CSS ist der Geschwindigkeitsgewinn klein. Ich messe das in Phase 2 und vereinfache es, wenn es nichts bringt.
- **Fehlermeldungen im Formular** kommen nur als Browser-Standardblase (`reportValidity`). Es gibt keine verständlichen Meldungen direkt am Feld, die das Briefing in Abschnitt 7 verlangt.
- **Title und Meta-Description sind zu lang** (87 bzw. 211 Zeichen).
- **Formspree verarbeitet Daten in den USA.** Für eine Agentur, die über Datenschutz Vertrauen aufbauen will, wäre ein Versand über einen EU-Anbieter oder den eigenen Hoster konsequenter (Entscheidung offen, siehe I9).
- **Strukturierte Daten:** `LocalBusiness` mit engem Einzugsgebiet passt nicht mehr zur neuen Ausrichtung. Besser geeignet: `Organization` bzw. `ProfessionalService`, dazu `FAQPage`, aber nur für FAQ, die sichtbar auf der Seite stehen.
- **`og.png`** zeigt vermutlich noch die alte Positionierung und muss neu erstellt werden.
- **Mobilmenü:** Es schließt nicht bei einem Klick außerhalb. Kleinigkeit, wird in Phase 2 mitbehoben.

---

## 6. Abgleich Briefing ↔ Projekt

| Thema | Briefing | Projekt heute | Befund | Vorschlag |
|---|---|---|---|---|
| Tech-Stack | bestehenden respektieren | statisches HTML/CSS/JS | passt | beibehalten |
| Angebot | Voice Agents (Haupt) + Automatisierung, evtl. Website/KI-Sichtbarkeit | Website, Google-Profil, Social Media, NFC-Aufsteller, KI-Automatisierung | **kollidiert** | Homepage neu aufbauen. Website, Google-Profil und NFC-Aufsteller als kleine, entfernbare Karte unter „Weitere Lösungen" |
| Zielgruppe | KMU branchenübergreifend | lokale Betriebe im Filstal | teilweise | branchenübergreifend ansprechen, Region nur als Vertrauensanker (E6) |
| Absender | „wir", junge Gründer, ggf. GbR | „ich", Einzelunternehmer Marko Acanfora | **kollidiert** | klären (E3) |
| Name / Domain | offen | Filsweb / filsweb.de | offen | vorerst Filsweb, Gestaltung so, dass die Marke austauschbar bleibt (E1) |
| Bewertungsaufsteller | nicht erwähnt | eigene Seite | offen | Seite bleibt erreichbar, auf der Startseite nur noch als Link (E5) |
| Harte Regeln (keine Fakes) | Pflicht | erfüllt | passt | so beibehalten |
| Tracking, CDN, externe Embeds | verboten | keine | passt | so beibehalten |
| Schriften | max. 2 Familien, lokal | Manrope lokal | passt | je nach Designrichtung neue Schrift, ebenfalls lokal (A4) |
| Demo | Stufe A oder B | keine | fehlt | Stufe A: klar gekennzeichnetes Beispielgespräch (I6) |
| Formular | max. 3 Pflichtfelder, nur als funktionierend zeigen, wenn wirklich konfiguriert | 3 Pflichtfelder, Formspree nicht konfiguriert, mailto-Fallback mit ehrlicher Meldung | passt bedingt | Versandweg klären (I9). Bis dahin bleibt der ehrliche mailto-Fallback |
| Impressum / Datenschutz | eigene Seiten, Platzhalter für Unbekanntes | vorhanden, korrekt für das Einzelunternehmen | teilweise | bei Gründerteam oder GbR anpassen (R1). Datenschutz um neue Funktionen ergänzen (R2) |
| Git-Branch `website-v1` | Pflicht | kein Repository | erledigt | am 02.12.2026 angelegt |
| Lighthouse | vorher/nachher messen | nicht verfügbar | offen | T1 |
| Mobiler Anruf-Button | nicht erwähnt | vorhanden | passt | behalten, Beschriftung auf neue Positionierung abstimmen |
| Sprache | Deutsch, Sie-Form | Deutsch, Sie-Form | passt | – |

---

## 7. Skills

| Skill laut Briefing | verfügbar? | Ersatz |
|---|---|---|
| `frontend-design` | nein | eigenes Wissen; Kriterien aus Briefing Abschnitt 3 |
| `emil-design-eng` | nein | eigenes Wissen; Motion-Regeln aus Briefing Abschnitt 6 |
| `impeccable` (`critique`, `polish`) | nein | eigene Designkritik in Phase 3 anhand der Fragen aus dem Briefing |
| `web-design-guidelines` | nein | Prüfung gegen WCAG 2.2 AA und die Briefing-Checkliste |
| `react-best-practices` | nein | ohnehin nicht nötig (kein React) |

Verfügbar und eingeplant:
- **Eingebauter Browser** für Vorschau, Screenshots in allen Prüfbreiten und Messungen (Phase 1 bis 4).
- **`code-review`** für die Fehlerprüfung in Phase 3.
- **`security-review`**, optional vor dem Livegang.

---

## 8. Konsequenzen für die nächsten Phasen

- **Phase 1:** drei Designrichtungen, alle auf dem statischen Stack umsetzbar (siehe `DESIGN_DIRECTION.md`, `WEBSITE_PLAN.md`).
- **Phase 2:**
  - `index.html` mit allen Sektionen aus Briefing Abschnitt 4 neu aufbauen.
  - `style.css` mit den Tokens der gewählten Richtung neu strukturieren.
  - `main.js` erweitern um Beispielgespräch, FAQ und Fehlermeldungen am Feld.
  - Impressum und Datenschutz anpassen, `bewertungen.html` je nach Entscheidung E5.
- **Hochladen:** Projektdokumente (`*.md`), den Ordner `_entwurf/` und `.git/` nicht auf den Webspace laden. Die README bekommt in Phase 2 eine Liste der Dateien, die hochgeladen werden.
