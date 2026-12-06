# RUNDE_2.md – Überarbeitung nach Nicks Review (06.12.2026)

Grundlage: Nicks Durchsicht der Seite nach Runde 1, eine Prüfung aller Dateien (index.html, style.css, bewegung.css, unterseiten.css, main.js, Unterseiten, Impeccable-Kritik vom 05.12.) und Screenshots bei 1440 und 390 px. Regeln stehen in `.claude/skills/filsweb-conversion-website/` (aktualisiert). Diese Datei sagt, **was** in dieser Runde zu tun ist.

**Leitfrage für jede Entscheidung:** Ein Inhaber aus Hamburg, Graz oder Göppingen landet auf der Seite, egal ob über Google, ChatGPT, eine Empfehlung oder unsere Ansprache. Fühlt er sich in 5 Sekunden angesprochen, versteht er das Angebot, und will er weiterscrollen?

## A. Was gut ist und bleibt

- Logo in Header und Footer (laut Nick perfekt).
- Die Kette Suche → Anruf → Notiz als Hero-Visual: Idee bleibt, Inhalt wird verallgemeinert.
- Technische Basis: Barrierefreiheit, Lighthouse-Werte, Unterseiten-Struktur, QA-Tests.
- Bogen-Knoten-Motiv, aber sparsamer (Impeccable F11: wirkt als Tapete).

## B. Nicks Punkte (Priorität 1)

| # | Problem (Fundstelle) | Umsetzung |
|---|---|---|
| B1 | Header hebt sich kaum vom hellblauen Hero ab (`.site-header` Weiß 96 %, keine Kante) | Glas-Header nach SKILL.md: Weiß 72–80 %, `backdrop-filter`, feine Kante, Schatten beim Scrollen, leichte Höhenänderung beim Scrollen |
| B2 | Menü-Icon: obere Linie dünner als untere (`.nav-toggle-icon span` mit 2 px, `top:0`/`bottom:0` in 12 px Box → Subpixel) | Inline-SVG mit zwei identischen Linien, `stroke-width: 2`, `stroke-linecap: round`; Animation zum X per SVG-Transform |
| B3 | Hintergrund zu leer und statisch | Treibende Aqua-Flächen, scroll- und mausgekoppelt (SKILL.md „Hintergrund“, motion.md 7) |
| B4 | Keine Kontrastfarbe für wichtige Buttons | Signal-Koralle `#FF6B4A` mit Navy-Schrift für jeden primären CTA (`--signal`); Navy-Buttons werden sekundär |
| B5 | Region begrenzt („Aus Süßen, für Betriebe zwischen Stuttgart und Ulm“, Description, Schema `areaServed`) | Alle Grenz-Formulierungen entfernen. Sitz nur als Vertrauenssignal. Schema: `areaServed` Deutschland, Österreich, Schweiz; Adresse in Süßen bleibt |
| B6 | Zielgruppe zu eng (Hero „Gutachterbüro Muster“, Subline „für Werkstätten, Salons …“, Alltag „Unfallschaden in Eislingen“, Demo-Tabs Werkstatt/Gutachter/Salon/Hausverwaltung) | Situation statt Branche ansprechen; Hero-Karten wechseln alle ~5 s die Branche (mind. 8 Beispiele aus SKILL.md); Band mit Beispiel-Branchen; Alltagsszenen als wechselnde Karten verschiedener Branchen; Demo mit 4–6 Tabs verschiedener Branchen |
| B7 | H1 „Ihre Kunden suchen Sie. Wir sorgen dafür, dass sie Sie finden …“ stolpert | Neue H1 aus `copy-rules-de.md` (Empfehlung: „Gefunden werden. Und keinen Anruf mehr verpassen.“) |
| B8 | Zu viel Text im ersten Bildschirm; Subline klingt nach Bauchladen; Mikrozeile „Sie bekommen das Ergebnis auch …“ unglücklich | Hero-Regeln in SKILL.md: H1 ≤ 8 Wörter, eine Subline ≤ 18 Wörter, Mikrozeile „Kostenlos · 15 Minuten · unverbindlich“ |
| B9 | Mobil liegt das Visual unter dem Falz | Kompaktes Hero-Visual direkt unter der H1, alles im ersten Bildschirm bei 390×700 |
| B10 | Kein Auftritt beim Laden, nichts bewegt sich | Gestaffelter Auftritt ≤ 1,2 s, Hero-Bewegung in `style.css` (nicht im verzögerten `bewegung.css`) |
| B11 | Hinweis „Beispiel, nachgestellt … Betrieb und Personen sind erfunden“ stört | Ersetzen durch kleines Etikett „Beispiel“ an der Karte; Namen bleiben erkennbar fiktiv („… Muster“) |
| B12 | Überleitung „Wie das im Alltag aussieht:“ mit Doppelpunkt und großem Abstand wirkt abgehackt | Überleitungen in den letzten Absatz integrieren (SKILL.md), keine Einzelzeilen mit Doppelpunkt |
| B13 | Sektionen erscheinen ohne Bewegung | Scroll-Reveals für jede Sektion, gestaffelt (motion.md 8) |
| B14 | Pipeline-Linie: Strich zu „Zurückgerufen“ reicht nicht bis zum Knoten, schief | Fehlerursache und Lösung in motion.md („Bekannte Fehler“); Test bei 1024, 1280, 1440, 1920 px |
| B15 | Keine Fotos der Gründer gewünscht | Foto-Platzhalter entfernen; Monogramm-Avatare, Rollen (Marko: Ansprechpartner, Nick: Technik), Ich-Sätze als Platzhalter I2 |
| B16 | Texte noch nicht menschlich und flüssig genug | Jeden Text mit `copywriting` aufbauen, mit `humanizer` + `copy-editing` + Verbotsliste prüfen, laut lesen: klingt es wie ein Gespräch? |

## C. Zusätzliche Befunde (Priorität 2)

- **C1 Formular** (Impeccable F1, P0): Versand läuft weiter über mailto. Bleibt bis T1 entschieden; der Fallback-Text muss ehrlich sein, Formular darf keinen Erfolg vortäuschen.
- **C2 E-Mail** `info@markoraffaele.com` (F2): bleibt bis I1, aber nicht mehr prominent im Hero/Header.
- **C3 Unterseiten sind reine Textseiten** (F6–F10): jede Unterseite bekommt ein Visual aus dem Startseiten-Baukasten (Anruf-/Notiz-Karte für `ki-telefonassistent.html`, Such-/Antwort-Karte für `sichtbarkeit.html`, Ein-Datenstand-Grafik für `komplettsystem.html`) und zweispaltigen Hero auf Desktop.
- **C4 Check-Seite:** Formular nach oben in den Hero (F4), Unterseiten-CTAs direkt auf `check.html#anfrage` (F3).
- **C5 Abschluss-CTA und Footer verschmelzen** (F15): Abschluss-Sektion als abgesetzte Karte oder mit klarem Abstand.
- **C6 Demo-Button „Abspielen“** verspricht Ton (F12): „Gespräch abspielen“ mit Hinweis „Text, kein Ton“, bis eine echte Audiodatei existiert.
- **C7 Title und Description** nennen „Süßen“ als Rahmen: neu z. B. „Websites, KI-Suche & KI-Telefonassistent für Betriebe | Filsweb“; Süßen nur in Footer, Impressum, Schema, „Über uns“.
- **C8 Textmenge:** Startseite auf ~600 Wörter Fließtext (ohne FAQ) kürzen; was entfällt, wandert auf Unterseiten.

## D. Neue Ideen (Priorität 3, nur wenn A–C sitzen)

1. **Rechner „Was kostet ein verpasster Anruf?“** (Sektion 2 oder `ki-telefonassistent.html`): Besucher stellt zwei Regler ein (verpasste Anrufe pro Woche, durchschnittlicher Auftragswert), die Seite rechnet sichtbar mit (Annahme „jeder fünfte Anruf wäre ein Auftrag“ als einstellbarer dritter Regler). Ehrlich, weil die Zahlen vom Besucher kommen; Formel offen anzeigen; keine eigenen Statistiken. Wirkt emotional und lädt zum Interagieren ein.
2. **„Was wir im Check prüfen“ als interaktive Checkliste:** sechs Punkte, die sich beim Scrollen nacheinander abhaken (Google-Profil, Maps, ChatGPT/Gemini-Antwort, Website-Tempo, Testanruf, Rückmeldung). Keine erfundenen Ergebnisse.
3. **Branchenwahl, die die Seite anpasst:** Chips „Ich habe einen … Handwerksbetrieb / Salon / Restaurant / …“ im Hero oder vor der Demo; Auswahl tauscht Beispielkarten und Demo-Gespräch aus (nur clientseitig, kein Tracking). Jeder sieht „seinen“ Fall, ohne dass die Seite eingegrenzt wirkt.
4. **Eigener, datierter Beleg statt Referenzen:** „Diese Website: Lighthouse mobil 100/100/100/100, gemessen am …“ als kleines Qualitätssiegel.

## E. Abnahme dieser Runde

- Erster Bildschirm bei 390×700 und 1440×900: H1, Subline, Koralle-CTA und Visual sichtbar, kein Absatz > 2 Zeilen.
- Keine Region als Grenze, keine Branchenliste als Zielgruppe (Suche nach „zwischen Stuttgart“, „für Werkstätten“, „Gutachterbüro Muster“ im Hero leer).
- Pipeline-Linie trifft alle vier Knoten bei 1024, 1280, 1440, 1920 px.
- Menü-Icon: beide Linien gleich dick (Screenshot vergrößert prüfen).
- `npm run qa` grün, Lighthouse mobil Performance ≥ 95, LCP ≤ 2,0 s, CLS ≤ 0,05 trotz mehr Bewegung.
- Reduced motion: alles statisch und vollständig lesbar.
- `IMPLEMENTATION_REPORT.md` und `OFFENE_PUNKTE.md` aktualisiert (A1 Fotos entfällt; I2 Ich-Sätze bleibt offen; neue Punkte ergänzen).
