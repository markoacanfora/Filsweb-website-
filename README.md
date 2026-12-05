# Filsweb – Website

Statische Website ohne Framework und ohne Build-Prozess: HTML, eine
CSS-Datei, eine JavaScript-Datei. Läuft auf jedem einfachen Hosting
(IONOS, Strato, Netcup, all-inkl, …). Für die Datenschutzerklärung ist ein
Hoster mit Rechenzentrum in der EU die einfachste Wahl.

## Hochladen

Nur diese Dateien und Ordner per FTP oder Dateimanager auf den Webspace
laden:

```
index.html
sichtbarkeit.html
ki-telefonassistent.html
komplettsystem.html
check.html
bewertungen.html
impressum.html
datenschutz.html
robots.txt
sitemap.xml
llms.txt
css/
js/
fonts/
assets/
```

**Nicht hochladen:** alle `*.md`-Dateien (Planung und Notizen), den Ordner
`_entwurf/` (Designvorschau aus Phase 1 und Vorlage fürs Vorschaubild) und
die versteckten Ordner `.git/`, `.claude/` und `.impeccable/` (Versionsverlauf, Claude-Einrichtung und
Notizen aus dem Design-Review).

## Dateien

| Datei / Ordner     | Inhalt |
| ------------------ | ------ |
| `index.html`       | Startseite: Hero, Alltag, Ablauf, Leistungen, Beispielgespräch, Check, Über uns, FAQ, Anfrage |
| `sichtbarkeit.html` | Leistung Sichtbarkeit: Website, Google-Profil, Verzeichnisse, KI-Suche |
| `ki-telefonassistent.html` | Leistung KI-Telefonassistent: Ablauf eines Anrufs, Grenzen, Grundsätze |
| `komplettsystem.html` | Leistung Komplettsystem: beides mit denselben Angaben |
| `check.html` | Kostenloser Check: Ablauf, Prüfpunkte, Anfrageformular |
| `bewertungen.html` | Bewertungsaufsteller als Baustein der Sichtbarkeit (Texte auf „wir“, Anfrage über `check.html`) |
| `impressum.html`   | Impressum (Inhalt unverändert, neues Design) |
| `datenschutz.html` | Datenschutzerklärung (Inhalt unverändert, neues Design) |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Freigabe für Such- und KI-Crawler, Seitenliste, Kurzbeschreibung für KI-Assistenten. Neue Seite: in `sitemap.xml` und `llms.txt` ergänzen |
| `css/style.css`    | Design aller Seiten, inkl. Logo- und Hero-Animation. Der Kopfkommentar listet die Abschnitte |
| `css/bewegung.css` | Animationen unterhalb des ersten Bildschirms (Pipeline, Beispielgespräch, Einblenden). Lädt nach dem ersten Bild, vor `main.js` |
| `css/unterseiten.css` | Zusätzliche Styles nur für Unterseiten |
| `js/main.js`       | Navigation, Sticky-Leiste (Handy), Pipeline-Fallback, Beispielgespräch, Kontaktformular, Jahreszahl. Lädt nach dem ersten Bild (Skript im `<head>`) |
| `fonts/`           | Manrope (Überschriften) und Source Sans 3 (Text), lokal eingebunden, SIL Open Font License, Lizenztexte daneben |
| `assets/`          | Favicon, Vorschaubild (`og.png`), Logo in `assets/logo/`. Die `.min.svg` sind Web-Kopien (gerundet, ohne Metadaten); das Header-Logo steht davon inline im HTML |
| `_entwurf/`        | Nur lokal: Vorschau der drei Designrichtungen, `og-vorlage.html` als Quelle für `og.png` |

## Vor dem Livegang

### 1. Alle Platzhalter füllen (Pflicht)

Wo eine Information fehlt, steht sichtbar ein orange gestrichelter Kasten
mit `[[PLATZHALTER: …]]`. Die Suche nach `[[PLATZHALTER` in allen
`.html`-Dateien findet jede Stelle, die Kennung in Klammern (z. B. `I7`)
führt zum passenden Eintrag in `OFFENE_PUNKTE.md`.

Jeden Platzhalter entweder durch eine echte, geprüfte Angabe ersetzen oder
die Passage löschen. Mit sichtbaren Platzhaltern nicht online gehen.

### 2. Hosting in der Datenschutzerklärung nennen (Pflicht)

In `datenschutz.html`, Abschnitt „3. Hosting", Name und Anschrift des
Hosters eintragen (steht im Vertrag). Beim Hoster den Vertrag zur
Auftragsverarbeitung (AVV) abschließen, das geht meist online. Erst danach
den Platzhalter unter dem Absatz löschen.

### 3. Formular-Versand einrichten (empfohlen)

Solange kein Formulardienst eingerichtet ist, öffnet „Erstgespräch
anfragen" das E-Mail-Programm des Besuchers mit fertig ausgefüllter
Nachricht an `info@markoraffaele.com`. Die Seite sagt das unter dem Button
offen dazu. Bequemer für Besucher ist ein Formulardienst, z. B. Formspree:

1. Auf [formspree.io](https://formspree.io) ein Konto anlegen, mit der
   Adresse, auf der Anfragen ankommen sollen.
2. **„New Form"** anlegen, z. B. „Filsweb Kontakt".
3. Formspree zeigt eine URL wie `https://formspree.io/f/abcdwxyz`. Der Teil
   nach `/f/` ist die Formular-ID.
4. In **beiden** Dateien `index.html` und `check.html` nach
   `DEIN_FORMULAR_ID` suchen und ersetzen (je eine Fundstelle im
   `<form action>`). Der Hinweis zum E-Mail-Programm unter dem Button
   verschwindet dann von selbst.
5. Eine Testanfrage schicken und die erste Anfrage einmalig bei Formspree
   bestätigen.
6. In `datenschutz.html` den Platzhalter unter „5. Kontaktformular"
   löschen. Bei einem anderen Dienst (ein Anbieter mit Sitz in der EU ist zu
   bevorzugen) den Abschnitt an diesen Dienst anpassen.

### 4. E-Mail-Adresse umstellen, sobald das Filsweb-Postfach steht

Aktuell ist überall `info@markoraffaele.com` eingetragen. Per
Suchen-und-Ersetzen in allen `.html`-Dateien und in `js/main.js` durch die neue Adresse ersetzen.

### 5. Gründerfotos einsetzen

Fotos hochkant im Verhältnis 4 : 5 zuschneiden (z. B. 800 × 1000 px),
als JPG unter `assets/` speichern und in `index.html` den jeweiligen
Platzhalter `<div class="founder-photo">…</div>` ersetzen durch:

```html
<img class="founder-photo" src="assets/marko.jpg" alt="Marko Acanfora" width="800" height="1000" loading="lazy">
```

Das Layout ist darauf vorbereitet, nichts verschiebt sich.

### 6. Komprimierung prüfen (empfohlen)

Die meisten Hoster komprimieren HTML, CSS und JavaScript automatisch (gzip
oder Brotli). So prüfst du es nach dem Hochladen:

1. Die Seite im Browser öffnen und F12 drücken.
2. Im Reiter **Netzwerk** die Seite neu laden und `index.html` anklicken.
3. Unter den Antwort-Headern muss `content-encoding: gzip` oder `br` stehen.

Falls nicht, in der Verwaltung des Hosters einschalten oder dort nachfragen.
Ohne Komprimierung lädt die Seite auf dem Handy merklich langsamer
(Messwerte in `IMPLEMENTATION_REPORT.md`).

## Pflege

- **FAQ und Suchmaschinen:** Im `<head>` von `index.html` stehen die
  FAQ-Antworten zusätzlich als strukturierte Daten (`FAQPage`), aber nur
  die fünf Antworten ohne Platzhalter. Wenn du eine Antwort änderst oder
  einen Platzhalter füllst, dort denselben Text eintragen. Die Texte müssen
  mit der sichtbaren FAQ übereinstimmen.
- **Beispielgespräch:** Die drei Gespräche stehen in `index.html` im
  Abschnitt `#beispiel`. Der erste Satz des KI-Assistenten sagt immer, dass
  eine KI spricht. Das bitte so lassen, es ist auch bei echten Voice Agents
  Pflicht. Die Abspieldauer richtet sich automatisch nach der Textlänge.
  Dieser erste Satz steht schon vor dem Abspielen da, und mit „Alles
  zeigen" sehen Besucher das ganze Gespräch samt Notiz auf einmal.
- **Navigation:** Der Menüpunkt des Abschnitts, in dem man gerade liest,
  ist unterstrichen. Das Beispielgespräch zählt zu „Voice Agents"
  (`data-nav="voice-agents"` am Abschnitt). Ein neuer Abschnitt ohne
  eigenen Menüpunkt lässt sich auf dieselbe Weise einem Menüpunkt zuordnen.
  Ohne diese Angabe bleibt die Markierung dort aus.
- **Dritte Säule „Website und KI-Sichtbarkeit":** Wenn ihr das nicht
  anbieten wollt, in `index.html` den Kasten unter „Was wir außerdem
  machen" und die gleichnamige Option im Kontaktformular löschen (beide
  Stellen sind mit `E4` kommentiert).
- **Vorschaubild ändern:** `_entwurf/og-vorlage.html` über einen lokalen
  Server öffnen (siehe unten), Fenster auf 1200 × 630 stellen, Screenshot
  als `assets/og.png` speichern. Oder ein eigenes Bild in dieser Größe
  verwenden.
- **Bewegung:** Animiert sind nur die Hero-Abbildung (einmal beim Laden)
  und das Beispielgespräch (abspielbar, pausierbar). Wer im Betriebssystem
  „Bewegung reduzieren" eingestellt hat, sieht beides sofort vollständig.
- **Anruf-Button (Mobil):** Auf Handys schwebt unten rechts ein
  „Anrufen"-Button, ab Tablet-Breite ist er ausgeblendet. Über dem Hero,
  dem Kontaktbereich und dem Footer verschwindet er, weil es dort eigene
  Kontaktwege gibt und er sonst Inhalte verdeckt. Diese Abschnitte tragen
  dafür `data-hide-fab`. Ein neuer Abschnitt mit eigenem Kontakt-Button
  lässt sich genauso markieren.
- **Formular-Felder:** Pflicht sind nur Name, „Telefon oder E-Mail" und
  (auf der Startseite) „Ihr Anliegen". Jedes weitere Pflichtfeld kostet
  Anfragen, also bitte nicht mehr Felder zur Pflicht machen.
- **Lokal ansehen:** Ein Doppelklick auf `index.html` reicht für einen
  ersten Blick. Für eine Vorschau wie auf dem Server im Ordner
  `python -m http.server 8000` starten und `http://localhost:8000` öffnen.
  Manche Browser (z. B. Firefox) laden die Schriften nur so.
- **Keine Cookies, kein Tracking:** Die Seite lädt beim Aufruf nichts von
  fremden Servern. Das bitte so lassen, es hält die Datenschutzerklärung
  einfach.

## Rechtlicher Hinweis

Impressum und Datenschutzerklärung sind auf diese Website zugeschnitten,
aber keine Rechtsberatung. Vor dem Livegang einmal gegenprüfen lassen,
z. B. mit dem eRecht24-Generator oder anwaltlich. Wenn auf der Website
etwas dazukommt (Buchungstool, echte Demo-Nummer, anderer Formulardienst,
Analyse-Dienst …), muss die Datenschutzerklärung mitwachsen.
