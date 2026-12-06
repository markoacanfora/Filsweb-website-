# Filsweb – Website

Statische Website ohne Framework und ohne Build-Prozess: HTML, drei
CSS-Dateien, eine JavaScript-Datei. Läuft auf jedem einfachen Hosting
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

### 3. Formular-Versand einrichten (Pflicht vor dem Livegang)

Solange kein Formulardienst eingerichtet ist, öffnet „Check
anfragen" das E-Mail-Programm des Besuchers mit fertig ausgefüllter
Nachricht an `info@markoraffaele.com`. Die Seite sagt das unter dem Button
offen dazu. Für viele Besucher ist das eine Sackgasse (kein Mailprogramm
eingerichtet, Wechsel in eine andere App). Deshalb vor dem Livegang einen
Formulardienst einrichten, z. B. Formspree:

1. Auf [formspree.io](https://formspree.io) ein Konto anlegen, mit der
   Adresse, auf der Anfragen ankommen sollen.
2. **„New Form"** anlegen, z. B. „Filsweb Kontakt".
3. Formspree zeigt eine URL wie `https://formspree.io/f/abcdwxyz`. Der Teil
   nach `/f/` ist die Formular-ID.
4. In **beiden** Dateien `index.html` und `check.html` nach
   `DEIN_FORMULAR_ID` suchen und ersetzen (je eine Fundstelle im
   `data-endpoint` des `<form>`). Der Hinweis zum E-Mail-Programm unter dem
   Button verschwindet dann von selbst. Das `action="mailto:…"` bleibt als
   Rückfall, falls JavaScript nicht lädt.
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

- **Gemeinsame Teile:** Header, Footer, Sticky-Leiste und die strukturierten
  Daten (JSON-LD) stehen in jeder Seite zwischen Kommentarmarken wie
  `<!-- header:start -->` und `<!-- header:end -->`. Ändert ihr dort etwas,
  dann in allen acht Seiten gleich.
- **Strukturierte Daten:** Jede Seite trägt im `<head>` einen `@graph` nach
  `.claude/skills/filsweb-conversion-website/schema-vorlage.json`, die
  Leistungsseiten zusätzlich `Service` und `BreadcrumbList`. Kein
  `FAQPage`- und kein Bewertungs-Markup. Sobald `info@filsweb.de` steht, den
  Platzhalter bei `email` ersetzen.
- **FAQ:** Die Antworten auf Startseite und Leistungsseiten sind bewusst
  gleich formuliert. Wer eine Antwort ändert, ändert sie überall.
- **Beispielgespräch:** Die drei Gespräche stehen in `index.html` im
  Abschnitt `#demo`. Der erste Satz des Assistenten sagt immer, dass eine KI
  spricht. Das bitte so lassen. Auf `ki-telefonassistent.html` stehen
  Anruf und Notiz als feste Abbildung, ebenfalls als „nachgestellt“ markiert.
- **Neue Seite:** in `sitemap.xml`, `llms.txt`, `tests/site.spec.js` und
  (wenn indexierbar) `lighthouserc.json` eintragen.
- **Sticky-Leiste (Handy):** erscheint, sobald der Haupt-Button des
  Seitenkopfs aus dem Bild ist, und verschwindet über Abschnitten mit
  `data-hide-bar` (Formular, Abschluss) und über dem Footer.
- **Bewegung:** Logo beim ersten Besuch, Hero-Kette einmal, Pipeline beim
  Scrollen, Beispielgespräch auf Knopfdruck. Bei „Bewegung reduzieren“
  steht alles sofort vollständig da.
- **Formular-Felder:** Pflicht sind Name, Betrieb und Ort sowie Telefon oder
  E-Mail. Bitte keine weiteren Pflichtfelder.
- **Vorschaubild ändern:** `_entwurf/og-vorlage.html` über einen lokalen
  Server öffnen, Fenster auf 1200 × 630 stellen, Screenshot als
  `assets/og.png` speichern.
- **Prüfen:** `npm run serve` in einem Terminal, `npm run qa` in einem
  zweiten (html-validate, Playwright mit axe, Lighthouse CI).
- **Keine Cookies, kein Tracking:** Die Seite lädt nichts von fremden
  Servern. Das bitte so lassen.

## Rechtlicher Hinweis

Impressum und Datenschutzerklärung sind auf diese Website zugeschnitten,
aber keine Rechtsberatung. Vor dem Livegang einmal gegenprüfen lassen,
z. B. mit dem eRecht24-Generator oder anwaltlich. Wenn auf der Website
etwas dazukommt (Buchungstool, echte Demo-Nummer, anderer Formulardienst,
Analyse-Dienst …), muss die Datenschutzerklärung mitwachsen.
