# Filsweb – Website

Statische Website ohne Framework und ohne Build-Prozess. Alle Dateien in diesem
Ordner einfach per FTP/Dateimanager auf den Webspace hochladen – fertig.
Läuft auf jedem einfachen Hosting (IONOS, Strato, Netcup, all-inkl, …).

## Dateien

| Datei / Ordner       | Inhalt                                              |
| -------------------- | --------------------------------------------------- |
| `index.html`         | Startseite (Hero, Leistungen, Über mich, NFC-Teaser, Arbeitsweise, häufige Fragen, Kontaktformular) |
| `bewertungen.html`   | Eigenständige Seite zum NFC-Bewertungsaufsteller    |
| `impressum.html`     | Impressum – fertig bis auf die Anschrift            |
| `datenschutz.html`   | Datenschutzerklärung – fertig bis auf Anschrift und Hosting-Anbieter |
| `css/style.css`      | Komplettes Design (eine Datei)                      |
| `js/main.js`         | Navigation, Formular-Versand, Jahreszahl            |
| `fonts/`             | Schrift „Manrope" – lokal, kein Google-CDN          |
| `assets/`            | Favicon und Vorschaubild für Link-Teilen (`og.png`) |

## Bereits erledigt

- **E-Mail-Adresse:** Aktuell ist überall `info@markoraffaele.com` eingetragen
  (Kontakt, Footer, Impressum, Datenschutz), weil `info@filsweb.de` noch nicht
  eingerichtet ist. Sobald das Filsweb-Postfach steht, in allen fünf Dateien
  (`index.html`, `bewertungen.html`, `impressum.html`, `datenschutz.html`,
  `js/main.js`) `info@markoraffaele.com` durch `info@filsweb.de` ersetzen.
- **Formular funktioniert ab sofort:** Solange Formspree nicht eingerichtet
  ist, öffnet der Absenden-Button das E-Mail-Programm des Besuchers mit fertig
  ausgefüllter Nachricht an `info@markoraffaele.com` (mailto-Fallback,
  konfiguriert in `js/main.js`). Formspree ist trotzdem die bessere
  Dauerlösung – siehe unten.
- **Rechtstexte:** Impressum und Datenschutzerklärung sind ausformuliert und
  passen zu dem, was die Seite tatsächlich tut (Formspree-Formular, keine
  Cookies, lokale Schriften, Instagram nur als Link). Kein Umsatzsteuer-Absatz
  im Impressum, weil noch keine USt-IdNr. existiert – falls später eine erteilt
  wird: in `impressum.html` ist die Stelle als HTML-Kommentar vorbereitet.
- **Anschrift:** Kolpingweg 4, 73079 Süßen ist in Impressum, Datenschutz-
  erklärung und Structured Data eingetragen.
- **Domain:** Alle Meta-Tags, Canonicals und Structured Data gehen von
  `https://filsweb.de` aus.

## Vor dem Livegang: 3 Dinge erledigen

### 1. Hosting-Anbieter in der Datenschutzerklärung nennen (Pflicht)

Sobald das Hosting feststeht: In `datenschutz.html`, Abschnitt „3. Hosting",
den Platzhalter `[HOSTING-ANBIETER, ANSCHRIFT]` durch Name und Anschrift des
Hosters ersetzen (steht im Vertrag). Beim Hoster außerdem den Vertrag zur
Auftragsverarbeitung (AVV) abschließen – geht bei den meisten online mit zwei
Klicks.

### 2. Formspree einrichten (empfohlen, ~5 Minuten)

1. Auf [formspree.io](https://formspree.io) ein Konto anlegen (mit der Adresse,
   auf der du Anfragen empfangen willst – aktuell `info@markoraffaele.com`).
2. **„New Form"** anlegen, z. B. „Filsweb Kontakt".
3. Formspree zeigt eine URL wie `https://formspree.io/f/abcdwxyz` – der Teil
   nach `/f/` ist die Formular-ID.
4. In **beiden** Dateien `index.html` und `bewertungen.html` nach
   `DEIN_FORMULAR_ID` suchen und ersetzen (je 1 Fundstelle im `<form action>`).
5. Testanfrage schicken; die erste Anfrage einmalig bei Formspree bestätigen.

### 3. Eigenes Foto einsetzen (empfohlen)

Im Hero von `index.html` und `bewertungen.html` steht ein Kreis mit den
Initialen „MA". Ein echtes Foto wirkt deutlich stärker – gerade weil die Seite
ohne Referenzen auskommen muss:

1. Quadratisches Foto (mindestens 160 × 160 px, gut belichtet, freundlich)
   als `assets/marko.jpg` speichern.
2. In beiden Dateien die Zeile
   `<span class="avatar" aria-hidden="true">MA</span>`
   ersetzen durch
   `<img class="avatar" src="assets/marko.jpg" alt="Marko Acanfora" width="56" height="56">`.

## Rechtlicher Hinweis

Die Texte in Impressum und Datenschutzerklärung sind sorgfältig auf diese
Website zugeschnitten, aber keine Rechtsberatung. Vor dem Livegang einmal
gegenprüfen – z. B. mit dem eRecht24-Generator oder anwaltlich. Wenn sich an
der Website etwas ändert (Newsletter, Buchungs-Tool, Analyse-Dienst, …), muss
die Datenschutzerklärung mitwachsen.

## Sonstiges

- **Formular-Felder:** Pflicht sind nur Name, „Telefon oder E-Mail" und (auf
  der Startseite) das Anliegen. Alles andere ist bewusst optional – jedes
  zusätzliche Pflichtfeld kostet Anfragen. Bitte nicht wieder mehr Felder
  zur Pflicht machen.
- **Kritisches CSS:** Der sichtbare Startbereich (Header, Hero, Anruf-Button)
  ist als `<style>`-Block direkt in `index.html` und `bewertungen.html`
  eingebettet, damit die Seite ohne Wartezeit rendert; `css/style.css` lädt
  danach asynchron nach. Wenn du Farben, Schrift oder Hero-Layout in
  `style.css` änderst, die gleichen Werte auch im `<style>`-Block beider
  Dateien anpassen.
- **Anruf-Button (Mobil):** Unten rechts schwebt auf Handys ein
  „Anrufen"-Button (`.call-fab`), weil viele Betriebsinhaber lieber anrufen
  als schreiben. Auf Bildschirmen ab Tablet-Breite ist er ausgeblendet.
- **Vorschaubild:** `assets/og.png` erscheint beim Teilen per WhatsApp/
  LinkedIn. Kann jederzeit durch ein eigenes Bild (1200 × 630 px) ersetzt
  werden.
- **Lokal ansehen:** Doppelklick auf `index.html` reicht für einen ersten
  Blick. Für eine echte Vorschau z. B. `python -m http.server` im Ordner
  starten oder die Live-Server-Erweiterung in VS Code nutzen.
- **Keine Cookies, kein Tracking:** Die Seite lädt nichts von fremden Servern.
  Das darf auch so bleiben – es hält die Datenschutzerklärung einfach.
