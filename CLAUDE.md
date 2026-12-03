# Filsweb – Arbeitsregeln für Claude

Statische Website der Agentur Filsweb (Süßen): KI-Lösungen für Betriebe,
Schwerpunkt Voice Agents, dazu Automatisierungen. HTML, eine CSS-Datei
(`css/style.css`), eine JavaScript-Datei (`js/main.js`), kein Framework,
kein Build. Aufbau und Hochladen: `README.md`. Stand und Entscheidungen:
`IMPLEMENTATION_REPORT.md`. Fehlende Angaben: `OFFENE_PUNKTE.md`.

Zwei Leute arbeiten an diesem Repo. Lies vor jeder Aufgabe
`OFFENE_PUNKTE.md` und den Abschnitt der Datei, die du ändern willst.

## Harte Regeln (aus dem Website-Briefing V2)

- Keine erfundenen Kundenlogos, Referenzen, Bewertungen, Zitate, Zahlen,
  Screenshots oder Erfolgsversprechen.
- Keine Funktion als „live“ darstellen, die nicht wirklich funktioniert.
- Fehlt eine Information: sichtbarer Platzhalter im Format
  `[[PLATZHALTER: Beschreibung]]` im Code und ein Eintrag in
  `OFFENE_PUNKTE.md`. Wird ein Platzhalter gefüllt, den Eintrag dort
  als erledigt markieren.
- Nicht „seit Jahren“, „etabliert“ oder „führend“ behaupten. Keine
  Zeitversprechen, die wir nicht halten können.
- Keine Tracking- oder Analytics-Skripte, keine externen Embeds, keine
  CDN-Schriften. Schriften liegen in `fonts/`.
- Tech-Stack bleibt: kein Framework-Wechsel ohne Begründung und Freigabe.
- Sprache: Deutsch, Sie-Form gegenüber Besuchern, „wir“ (zwei Gründer).
- Gestaltung: Richtung B „Editorial“ (Newsreader + Source Sans 3, Papier
  `#F6F4EF`, Anthrazit `#1C1F1E`, Kupfer `#9A4220`). Mobil bewusst
  gestalten, nicht nur verkleinern.

## Zusammenarbeit mit Git

- `website-v1` ist der gemeinsame Stand der neuen Seite. `main` ist die alte
  Seite und bleibt unverändert, bis die neue online geht.
- Vor jeder Aufgabe den neuesten Stand holen: `git checkout website-v1`,
  `git pull`.
- Jede Aufgabe auf einem eigenen Branch von `website-v1` (z. B.
  `ueber-uns`), in kleinen Commits. Fertig: hochladen und auf GitHub einen
  Pull Request nach `website-v1` öffnen. Der andere prüft, dann wird
  zusammengeführt.
- Nie direkt auf `main` oder `website-v1` committen oder pushen, nie
  force-pushen.
- `index.html` und `css/style.css` sind große Einzeldateien: absprechen,
  wer gerade woran arbeitet.

## Vorschau

`.claude/launch.json` startet die Vorschau „filsweb“ unter
http://localhost:4175/index.html (PowerShell, Windows). Nach Änderungen die
Seite neu laden; ein Sprung zu `#anker` lädt nicht neu.
