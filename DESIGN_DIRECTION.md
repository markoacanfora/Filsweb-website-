# DESIGN_DIRECTION.md – Phase 1: drei Designrichtungen

Filsweb-Website · Stand 02.12.2026 · Branch `website-v1`

**Visuelle Vorschau:** `_entwurf/designrichtungen.html`. Alle drei Hero-Bereiche zeigen dieselben Inhalte und spielen ihre Animation einmal ab. Die Datei ist ein Entwurf und gehört nicht zur Website.
**Hinweis zur Vorschau:** Richtung A nutzt die echte Schrift (Manrope liegt im Projekt). Für B und C habe ich Schriften, die auf diesem Rechner installiert sind, als Annäherung verwendet: Sitka statt Newsreader, Segoe UI statt Source Sans 3, Bahnschrift statt Barlow, Consolas statt IBM Plex Mono. Die echten Schriften lade ich erst nach Ihrer Erlaubnis herunter (`OFFENE_PUNKTE.md`, A4).

**Für alle drei Richtungen geprüft:** Textkontraste mindestens 4,5:1 (WCAG AA), Bedienelemente mindestens 3:1. Die Werte unten sind berechnet, nicht geschätzt.

---

## Richtung A – „Klarheit"

*Die Weiterentwicklung des Bestands. Das Produkt steht im Mittelpunkt.*

**Idee:** Eine ruhige, aufgeräumte Seite im Stil guter Software-Anbieter. Die Marke wird vorsichtig weiterentwickelt: Petrol und Manrope bleiben, dazu kommt eine Produktkarte, die zeigt, was ein Voice Agent tut.

| Rolle | Farbe | Kontrast |
|---|---|---|
| Hintergrund | `#FBFBF9` | – |
| Karten | `#FFFFFF` | – |
| Sekundärfläche (Band) | `#F1F2EE` | – |
| Text | `#18211E` | 15,9:1 auf Hintergrund |
| Text sekundär | `#4D5753` | 7,2:1 auf Hintergrund, 6,7:1 auf Band |
| Primär und Akzent: Petrol | `#0E6B5C` (hover `#0A5347`) | 6,2:1 als Text; Weiß darauf 6,4:1 |
| Akzentfläche | `#E5F0EC` | Petrol darauf 5,5:1 |
| Linien | `#E2E4DF` | nur Dekoration |
| Rahmen der Formularfelder | `#86918C` | 3,3:1 auf Weiß |

- **Schrift:** Manrope, eine Familie, liegt bereits lokal vor (24 KB). Überschriften 700/800 mit engem Laufweiten, Text 400/500, Beschriftungen 600.
- **Layoutprinzip:** 12-Spalten-Raster, maximal 72 rem breit. Hero geteilt: Text links, Produktkarte rechts. Sektionsköpfe zentriert. Weiße Karten mit 1-px-Linie und weichem Schatten. Sekundärflächen wechseln sich ab und geben der Seite Rhythmus.
- **Hero-Idee – „Anrufkarte":** Eine Karte zeigt ein Beispielgespräch. Oben „Eingehender Anruf · Beispiel", darunter eine Wellenform und drei Gesprächszeilen. Unten steht die strukturierte Notiz für das Team (Anliegen, Dringlichkeit, Rückruf).
- **Motion-Idee:** Beim Laden spielt die Karte das Gespräch einmal ab. Die Wellenform bewegt sich, die Zeilen erscheinen nacheinander, dann füllt sich die Notiz. Danach steht alles still, ein Knopf „Erneut abspielen" startet die Sequenz neu. Sektionsköpfe blenden dezent ein.
- **Größtes Risiko:** Austauschbarkeit. Ein geteilter Hero mit Produktkarte in Petrol und Manrope ist ein sehr verbreitetes Muster. Das wirkt solide, aber nicht unverwechselbar.

---

## Richtung B – „Editorial" *(Empfehlung)*

*Wirkt wie eine gute Beratung, die Technik beherrscht.*

**Idee:** Klare Typografie, viel Weißraum, feine Haarlinien und große Serifen-Überschriften auf warmem Papierton. Produktdarstellungen erscheinen als „Abbildungen" mit Bildunterschrift, zum Beispiel: *„Abb. 1 · Beispielgespräch, nachgestellt."* So wird die Ehrlichkeit aus dem Briefing zum Gestaltungsmittel.

| Rolle | Farbe | Kontrast |
|---|---|---|
| Hintergrund (Papier) | `#F6F4EF` | – |
| Karten / Abbildungen | `#FFFFFF` | – |
| Sekundärfläche (Band) | `#ECE8DF` | – |
| Text (Anthrazit) | `#1C1F1E` | 15,1:1 auf Papier |
| Text sekundär | `#555B58` | 6,3:1 auf Papier, 5,7:1 auf Band |
| Primär: Buttons in Anthrazit | `#1C1F1E` | Papierfarbe darauf 15,1:1 |
| Akzent: Kupfer | `#9A4220` | 6,0:1 auf Papier, 6,6:1 auf Weiß, 5,4:1 auf Band |
| Akzentfläche | `#F3E5DC` | Kupfer darauf 5,4:1 |
| Haarlinien | `#DFDAD0` | nur Dekoration |
| Rahmen der Formularfelder | `#8D8A82` | 3,5:1 auf Weiß |

Kupfer wird sparsam eingesetzt: für Kapitelnummern, Bildunterschriften, die Wellenform und aktive Zustände, höchstens etwa 5 % der Fläche.
*Variante, falls Petrol als Markenfarbe bleiben soll:* Kupfer durch `#0E6B5C` ersetzen (5,8:1 auf Papier). Das funktioniert, wirkt aber kühler und ist weniger eigenständig.

- **Schriften:**
  - **Newsreader** für Überschriften: eine zeitgemäße Serifenschrift mit optischen Größen, 1 bis 2 Schnitte (500, 500 kursiv).
  - **Source Sans 3** für Text und Bedienelemente: sehr gut lesbar, Schnitte 400 und 600.
  - Beide stehen unter der SIL Open Font License. Geschätzt zusammen 60–90 KB, nur lateinischer Zeichensatz. Ich messe das in Phase 2, Ziel ist höchstens 90 KB.
- **Layoutprinzip:** Ein redaktionelles Raster. Links eine schmale Randspalte mit Kapitelnummer und Rubrik („02 — Voice Agents"), rechts die breite Inhaltsspalte. Haarlinien statt Schatten, linksbündige Überschriften, großzügige Abstände. Fließtext höchstens 65 Zeichen pro Zeile.
- **Hero-Idee – typografisch, mit „Abb. 1":** Die Headline läuft groß über etwa 8 von 12 Spalten, darunter Subline und Buttons. Darunter steht über die volle Breite die Abbildung „Ein Anruf, vom ersten Satz bis zur Notiz" mit drei Feldern nebeneinander:
  1. Anruf angenommen (Wellenform)
  2. Anliegen verstanden (Gesprächsauszug)
  3. Notiz für Ihr Team (strukturierte Felder)

  Auf dem Handy stehen die drei Felder untereinander.
- **Motion-Idee:** Die Zeilen der Headline erscheinen einmal nacheinander (Deckkraft plus 12 px Bewegung, 60 ms Versatz). Die drei Felder der Abbildung bauen sich auf, sobald sie sichtbar werden. Die Wellenform wird von links nach rechts „gezeichnet". Es gibt keine Dauerschleifen.
- **Größtes Risiko:** Serifen und Papierton können ins Traditionelle kippen („Kanzlei", „Verlag"), dann wirkt das Technische zu leise. Gegenmittel: präzise, moderne Produktabbildungen, serifenlose Bedienelemente, Buttons in Anthrazit statt Kupfer. Die Richtung braucht typografische Sorgfalt. Halbherzig umgesetzt sieht sie aus wie ein Blog.

---

## Richtung C – „Signal"

*Präzise und technisch, wie ein gut gebautes Messinstrument.*

**Idee:** Kühle helle Neutraltöne, klar umrandete Module und Beschriftungen in Monospace-Schrift. Eine einzige Signalfarbe markiert, was der Agent erkannt hat, wie ein Textmarker.

| Rolle | Farbe | Kontrast |
|---|---|---|
| Hintergrund | `#F3F4F3` | – |
| Module | `#FFFFFF` | – |
| Sekundärfläche (Band) | `#E9EBEA` | – |
| Text | `#141618` | 16,5:1 auf Hintergrund |
| Text sekundär | `#50575A` | 6,7:1 auf Hintergrund, 7,4:1 auf Weiß |
| Primär: Buttons in Anthrazit | `#141618` | Weiß darauf 18,1:1 |
| Akzent: Signalgelb | `#F2C12E` | nur als Fläche oder Markierung hinter dunklem Text (10,8:1). Nie als Textfarbe (1,7:1 auf Weiß) |
| Linien | `#D8DCDB` | nur Dekoration |
| Rahmen der Formularfelder | `#878E90` | 3,3:1 auf Weiß |

- **Schriften:** **Barlow** (Überschriften und Text, an DIN angelehnt, technisch; 400/500/600) und **IBM Plex Mono** (Beschriftungen, Zeitstempel, Datenfelder; 400/500). Beide frei lizenziert (OFL), geschätzt 50–80 KB.
- **Layoutprinzip:** Ein modulares Raster aus umrandeten Modulen: 1-px-Rahmen, kleine Radien (6 px), keine Schatten. Statuszeilen und Beschriftungen in Monospace, Abläufe als Diagramme aus verbundenen Knoten. Insgesamt dicht und „instrumentenhaft".
- **Hero-Idee – „Leitstand":** Links stehen Headline und Buttons. Rechts zeigt ein Gesprächsmodul eine Statuszeile („● Beispielgespräch · 00:42 · Deutsch") und den Verlauf mit Zeitstempeln. Wichtige Angaben werden gelb markiert und erscheinen gleichzeitig als Felder im Modul „Erfasst".
- **Motion-Idee:** Die Markierung zieht sich über die erkannten Wörter, die Felder im Modul „Erfasst" erscheinen gleichzeitig. Der Statuspunkt pulsiert nur, solange die Sequenz läuft. Im Teil zur Automatisierung wandern Datenpunkte entlang der Verbindungslinien.
- **Größtes Risiko:** Auf Inhaber ohne Technik-Hintergrund kann die Seite kühl und wie ein Entwicklerwerkzeug wirken. Gelb kann nach Warnschild oder Rabattaktion aussehen. Modulare „Bento"-Raster sind gerade ein Trend und altern deshalb schneller.

---

## Bewertung gegen das Briefing (1 = schwach, 5 = stark)

| Kriterium | A Klarheit | B Editorial | C Signal | Begründung |
|---|:-:|:-:|:-:|---|
| Hochwertigkeit | 4 | **5** | 4 | B: Typografie und Weißraum wirken am hochwertigsten. A und C sind sauber, aber näher am Standard |
| Eigenständigkeit | 2 | **5** | 4 | A ist ein bekanntes SaaS-Muster. C ist eigen, folgt aber einem aktuellen Trend. B hebt sich von typischen KI-Agenturen (dunkel, Verläufe, Grotesk-Schrift) am deutlichsten ab |
| Klarheit | **5** | 4 | 4 | A zeigt das Produkt am direktesten. B zeigt es eine Ebene tiefer (Abb. 1). C erklärt gut, ist aber dichter |
| Vertrauen | 4 | **5** | 3 | B wirkt seriös, ohne Größe zu behaupten. C wirkt eher kühl als vertraut |
| Umsetzbarkeit | **5** | 4 | 3 | A braucht keine neue Schrift. B braucht zwei Schriftdateien und typografische Sorgfalt. C hat die aufwendigsten Animationen |
| **Summe** | 20 | **23** | 18 | |

---

## Empfehlung: Richtung B „Editorial"

1. **Sie hebt sich ab.** Fast alle KI-Agenturen setzen auf dunkle Flächen, Verläufe und Grotesk-Schriften, SaaS-Vorlagen auf geteilten Hero und Karten. B sieht aus wie eine gute Beratung, die Technik beherrscht. Genau diese Anmutung beschreibt das Briefing in Abschnitt 3.
2. **Sie schafft Vertrauen ohne Übertreibung.** Ruhige Typografie und Weißraum wirken seriös, ohne Größe zu behaupten. Das passt zu Geschäftsführern und Inhabern, die nicht technikbegeistert sein müssen.
3. **Ehrlichkeit wird Teil der Marke.** Die Bildunterschriften („Beispielgespräch, nachgestellt") erfüllen die harten Regeln des Briefings und sehen dabei gewollt aus, nicht wie ein Pflichthinweis.
4. **Sie altert langsam.** Redaktionelle Typografie ist kein kurzlebiger Trend. Das Briefing verlangt, dass die Seite in einem Jahr nicht veraltet wirkt.
5. **Sie ist voll umsetzbar** im bestehenden statischen Projekt, mit zwei lokal ausgelieferten Schriftdateien.

**So fange ich das Risiko ab, dass B zu traditionell wirkt:** Bedienelemente und Produktabbildungen bekommen eine serifenlose Schrift und präzise Details wie bei einer echten Bedienoberfläche. Buttons sind anthrazit, Kupfer bleibt reiner Akzent.

**Logo:** Die Doppelwelle im bestehenden Filsweb-Zeichen lässt sich als Schallwelle lesen und passt damit gut zur Stimme. Ich würde sie in jeder Richtung behalten und nur farblich anpassen (A: Petrol, B: Anthrazit mit Kupfer, C: Anthrazit).

---

## In allen Richtungen gleich

- **Inhalte und Seitenstruktur** sind identisch, siehe `WEBSITE_PLAN.md`. Die Wahl betrifft nur die Gestaltung.
- **Schriften:** höchstens zwei Familien, lokal ausgeliefert, `font-display: swap`, die Überschriftenschrift wird vorgeladen.
- **Kontrast:** Text mindestens 4,5:1, Bedienelemente mindestens 3:1. Sichtbarer Fokus in der Akzent- bzw. Textfarbe.
- **Motion:**
  - Animiert werden nur `transform` und `opacity`.
  - Übergänge der Bedienelemente dauern 150 bis 300 ms, mit `ease-out` bzw. `cubic-bezier(.2,.7,.2,1)`.
  - Sequenzen laufen einmal und dann nicht mehr. Hover-Effekte gibt es nur auf Geräten mit Maus.
  - Bei `prefers-reduced-motion` wird sofort der Endzustand gezeigt.
- **Kennzeichnung:**
  - Beispielgespräche sind immer als „Beispiel, nachgestellt" beschriftet.
  - Das Beispielgespräch beginnt mit dem KI-Hinweis.
  - Platzhalter stehen sichtbar als `[[PLATZHALTER: …]]` mit gestricheltem Rahmen da.
- **Bildsprache:** keine Stockfotos. Eigene Inline-SVG-Icons mit einheitlicher Strichstärke, eigene Produktabbildungen. Fotos der Gründer kommen, sobald sie vorliegen.
- **Performance-Budget:**
  - Startseite ohne Fotos höchstens 200 KB.
  - JavaScript höchstens 15 KB, keine Bibliotheken.
  - Keine Layoutverschiebungen: Platz für Abbildungen und Animationen wird fest reserviert.

---

## Kernaussage und Hero-Headline (Kurzfassung)

- **Kernaussage:** „Wir machen KI im Unternehmensalltag praktisch nutzbar." Sie steht unter anderem in „Über uns", im Footer und in der Meta-Description.
- **Hero-Headline (Empfehlung):** „Erreichbar bleiben, ohne ständig selbst ans Telefon zu gehen."

Alle Varianten und die Begründung stehen in `WEBSITE_PLAN.md`, Abschnitte 1 und 2.
