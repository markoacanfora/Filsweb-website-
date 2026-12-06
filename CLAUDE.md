# Filsweb – Arbeitsregeln für Claude Code

Website von Filsweb (Filsweb – Marko Acanfora und Nick Ostwald GbR, Süßen, Landkreis Göppingen): Websites mit SEO/GEO, KI-Telefonassistenten und beides als Komplettsystem für Betriebe in Deutschland, Österreich und der Schweiz (Sitz Süßen bei Stuttgart). Statisches HTML, `css/style.css`, `js/main.js`. Kein Framework, kein Build.

## Vor jeder Aufgabe

1. Skill `filsweb-conversion-website` laden (`.claude/skills/filsweb-conversion-website/SKILL.md`). Er enthält alle Regeln zu Marke, Texten, Struktur, Animation, SEO/GEO und QA. Details in `BRIEFING.md`, `copy-rules-de.md`, `motion.md`, `schema-vorlage.json` im selben Ordner.
2. `OFFENE_PUNKTE.md` lesen. Was dort offen ist, wird nicht erfunden, sondern als `[[PLATZHALTER: …]]` gesetzt.
3. Aktuelle Arbeitsrunde: `RUNDE_2.md` (Befunde und Abnahme). `_referenz/` zeigt nur Farbwelt und Logo.

## Kurzfassung der harten Regeln

- Keine erfundenen Zahlen, Kunden, Logos, Bewertungen, Zitate oder Dringlichkeit.
- Keine Funktion als live darstellen, die nicht funktioniert. KI-Hinweis in jeder Demo.
- Deutsch, Sie-Form, „wir“. Verbotsliste aus `copy-rules-de.md` beachten.
- Kein Tracking, keine Drittanbieter-Einbettungen, keine CDN-Schriften.
- Marke: Logo aus `assets/logo/`, Farben Navy `#0E1B2C`, Petrol `#0B5D73`, Teal `#13A3B8` (nur Grafik), Signal-Koralle `#FF6B4A` (nur primärer CTA, Navy-Schrift), Manrope + Source Sans 3.
- Keine Region und keine Branchenliste als Zielgruppe im Text. Keine Fotos der Gründer. Kupfer `#9A4220`, Papier `#F6F4EF`, Newsreader und die alte Wellen-Bildmarke sind abgeschafft.
- Nach jeder Änderung `npm run qa` (Server vorher mit `npm run serve` starten). Nicht committen, wenn Schwellen verfehlt sind.

## Git

- `website-v1` ist der gemeinsame Stand, `main` die alte Seite.
- Jede Aufgabe auf eigenem Branch von `website-v1`, kleine Commits, Pull Request nach `website-v1`. Nie direkt auf `main` oder `website-v1` committen, nie force-pushen.
- `index.html` und `css/style.css` sind groß: absprechen, wer woran arbeitet.

## Projektdateien

- `OFFENE_PUNKTE.md` – fehlende Angaben und Entscheidungen
- `IMPLEMENTATION_REPORT.md` – Messwerte und Änderungsprotokoll (nach jeder Phase ergänzen)
- `README.md` – Aufbau und Hochladen
- `_referenz/` – Zielbilder, nicht hochladen
- `_entwurf/` – Vorlagen (OG-Bild), nicht hochladen
- `package.json`, `lighthouserc.json`, `tests/` – nur QA-Werkzeuge, nicht hochladen

## Vorschau

`.claude/launch.json` startet „filsweb“ unter http://localhost:4175/index.html (PowerShell). Für die QA-Tests: `npm run serve` (Port 8080).
