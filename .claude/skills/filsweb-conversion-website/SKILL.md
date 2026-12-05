---
name: filsweb-conversion-website
description: Use for any change to the Filsweb website – copy, layout, design, animation, SEO/GEO, schema or QA. German Sie-form, static HTML/CSS/vanilla JS, no build step. Load before editing index.html, css/style.css, js/main.js or any subpage.
---

# Filsweb Conversion Website

Projektregeln für die Website von Filsweb (Filsweb – Marko Acanfora und Nick Ostwald GbR, Süßen). Fakten, Quellen, Benchmarks und Beispieltexte: `BRIEFING.md`. Textregeln: `copy-rules-de.md`. Animationen: `motion.md`. Strukturierte Daten: `schema-vorlage.json`. Zielbild der Optik: `_referenz/vorher-nachher.png` und `_referenz/demo-dunkel.png` im Projektordner.

## Harte Regeln (nie verletzen)

1. Keine erfundenen Zahlen, Kunden, Logos, Bewertungen, Auszeichnungen, Zitate oder Dringlichkeit. Erlaubt sind nur eigene, datierte, nachprüfbare Fakten (z. B. „Lighthouse mobil 100, gemessen am …“).
2. Deutsch, Sie-Form, „wir“. Kurze Sätze, Szene vor Behauptung. Jeder neue Text läuft durch die Verbotsliste in `copy-rules-de.md`.
3. Jede Seite hat genau einen primären CTA („Kostenlosen Check anfragen“) und höchstens einen sekundären („Demo anhören“, später „Demo anrufen“).
4. KI-Transparenz: Jede Demo und jedes Beispiel beginnt mit dem Hinweis, dass eine KI spricht. Mikrofon oder Audio erst nach Klick. Kein Drittanbieter-Skript ohne Einwilligung.
5. Fehlende Information: sichtbarer Platzhalter `[[PLATZHALTER: …]]` plus Eintrag in `OFFENE_PUNKTE.md`. Nichts raten.
6. Bewegung nur über `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset`. Scroll-Animationen nur in `@supports (animation-timeline: view())`. Vollständiger `prefers-reduced-motion`-Pfad. Keine Animation darf LCP verzögern oder CLS erzeugen. Die H1 ist ohne JavaScript sichtbar.
7. Eine Seite pro Leistung und pro Branche. Keine Stadtseiten nach Schema „Leistung + Ort“. Keine `AggregateRating`/`Review`-Auszeichnung über Filsweb selbst.
8. Kein Framework, kein Build, kein Tracking, keine CDN-Schriften. Dev-Werkzeuge (`package.json`, devDependencies) nur für QA.
9. Nach jeder Änderung QA laufen lassen (siehe unten). Nicht committen, wenn Schwellen verfehlt sind.
10. Git: nie auf `main` oder `website-v1` committen; eigener Branch, Pull Request nach `website-v1`.

## Marke

- Logo: `assets/logo/filsweb-logo.svg` (helle Flächen), `filsweb-logo-hell.svg` (dunkle Flächen), Zeichen allein `filsweb-zeichen.svg`. Nicht nachzeichnen, nicht umfärben. Für die Header-Animation darf ein separates Inline-SVG des Zeichens entstehen, das optisch identisch ist.
- Favicon: `assets/favicon.svg` (wechselt im Dark Mode). Bei 16 px dünn: ggf. fettere Variante bauen.
- Tokens (ersetzen Abschnitt 1 in `css/style.css`, alte Kupfer-/Papier-/Newsreader-Werte vollständig entfernen):

```css
:root{
  --ink:#0E1B2C; --ink-2:#4A5868;          /* 17,3:1 · 7,3:1 auf Weiß */
  --primary:#0B5D73;                        /* Petrol, Links/Rubriken, 7,4:1 */
  --accent:#13A3B8;                         /* Teal, NUR Grafik/Fokus/Knoten, nie Text */
  --paper:#FFFFFF; --band:#F2F6F8; --navy:#0B1422;
  --on-navy:#FFFFFF; --on-navy-2:#C9D6DF; --accent-on-navy:#7FD3E3;
  --rule:#E1E8ED; --rule-strong:#C9D5DD;
  --grad-mark:linear-gradient(180deg,#0B7189 0%,#05476D 50%,#0A1E45 100%);
  --ease-out:cubic-bezier(.23,1,.32,1); --ease-in-out:cubic-bezier(.65,0,.35,1);
  --radius:12px; --radius-lg:16px; --pill:999px;
}
```

- Schrift: Manrope (`fonts/manrope-latin-wght.woff2`, variabel 200–800) für H1–H3 und Zahlen, Gewicht 650–760, Laufweite −0,02 bis −0,035 em. Source Sans 3 für Fließtext. Newsreader entfernen (Datei und `@font-face`).
- Form: Karten 12–16 px Radius, Buttons als Pill, weiche Schatten nur für Produkt-Abbildungen (Telefonnotiz, Demo-Karte). Ein bis zwei dunkle Navy-Sektionen (Demo, Abschluss-CTA) für Rhythmus.
- Motiv: Bogen, der in einem Knoten endet. Nutzen für Pipeline-Linie, Listenpunkte, Schrittverbindungen, Fokus- und Erfolgszustände. Sparsam, nie als Tapete.

## Roter Faden der Startseite

| # | Sektion | Frage des Besuchers | Überleitung in die nächste |
|---|---|---|---|
| 1 | Hero | Was, für wen, wo? | „Wie das im Alltag aussieht:“ |
| 2 | Alltagsszene „Der Moment, in dem es klingelt“ | Kennen die meine Lage? | „Das Problem ist selten die Arbeit. Es ist der Weg zu Ihnen.“ |
| 3 | Pipeline (animiert): Gefunden → Angerufen → Notiert → Zurückgerufen | Wie hängt das zusammen? | „Drei Bausteine, einzeln oder zusammen:“ |
| 4 | Leistungen: Sichtbarkeit · KI-Telefonassistent · Komplettsystem | Was kann ich kaufen? | „Hören Sie selbst, wie sich das anfühlt:“ |
| 5 | Demo (Navy): Gespräch + Telefonnotiz, Branchen Werkstatt/Gutachter, Salon, Hausverwaltung | Funktioniert das wirklich? | „Und so prüfen wir Ihren Betrieb:“ |
| 6 | Kostenloser 15-Minuten-Check | Was habe ich davon, mich zu melden? | „Wer dahintersteht:“ |
| 7 | Gründer | Kann ich denen trauen? | „Was Sie vielleicht noch fragen:“ |
| 8 | FAQ (Einwände) | Was, wenn …? | „Dann schauen wir uns Ihren Betrieb an.“ |
| 9 | Abschluss-CTA (Navy) + Kurzformular | Wie geht es los? | – |

Grundsätze (KI-Hinweis, keine Aufzeichnung ohne Einwilligung, EU, persönlich erreichbar) als kompakter Block in 7 oder 8. Bestehende Bausteine wiederverwenden: Demo-Logik in `main.js`, Formularvalidierung, Barrierefreiheit (Tabs, `details`, Skip-Link).

## Seitenarchitektur

`/` · `sichtbarkeit.html` · `ki-telefonassistent.html` · `komplettsystem.html` · `check.html` · `ueber-uns.html` (optional, sonst Sektion) · Branchen später: `branchen-kfz.html`, `branchen-salon.html`, `branchen-gastro.html`, `branchen-handwerk.html`, `branchen-hausverwaltung.html` · `impressum.html` · `datenschutz.html` · `bewertungen.html` (auf „wir“ umstellen, als Baustein der Sichtbarkeit). Jede Seite: eigener Title (≤ 60 Zeichen, Leistung + Region), eigene Description (Sie-Form, mit Check-Angebot), eine H1, interne Links zu `check.html` und zur Demo.

## CTA und Formular

- Primär: „Kostenlosen Check anfragen“. Darunter: „15 Minuten, kostenlos, ohne Vertrag. Sie bekommen das Ergebnis auch, wenn Sie nichts kaufen.“
- Mobil: Sticky-Leiste mit „Anrufen“ (`tel:`) und „Check anfragen“, erscheint nach dem Hero, verdeckt nie Formularfelder, `env(safe-area-inset-bottom)`. Ersetzt den bisherigen `call-fab`.
- Formular: Pflicht Name, Betrieb + Ort, Telefon oder E-Mail; optional Branche (Select), Nachricht. Labels über den Feldern. Button „Check anfragen“. Fehler- und Erfolgstexte aus `copy-rules-de.md`.

## SEO und GEO

- JSON-LD nach `schema-vorlage.json` (`@graph` mit ProfessionalService, zwei Person, WebSite, OfferCatalog). Platzhalter nur füllen, wenn die Angabe feststeht.
- `robots.txt` mit Freigabe für OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot; `sitemap.xml` mit allen indexierbaren Seiten.
- Sichtbare FAQ für Menschen und KI-Antworten; `FAQPage`-Markup optional (Google zeigt keine FAQ-Rich-Results mehr).
- `llms.txt` nur als Hygiene, kein Versprechen.
- Zitierfähige Faktensätze: „Filsweb ist eine Agentur aus Süßen im Landkreis Göppingen. Wir bauen …“.
- Neues OG-Bild 1200×630 mit Logo (Vorlage `_entwurf/og-vorlage.html` anpassen).

## QA (Windows, PowerShell)

```powershell
npm install                      # einmalig, installiert nur Dev-Werkzeuge
npx playwright install chromium  # einmalig
npm run serve                    # zweites Terminal, http://localhost:8080
npm run qa                       # html-validate + Playwright + Lighthouse CI
```

Schwellen: Lighthouse mobil Performance ≥ 95, Accessibility/Best Practices/SEO = 100, CLS ≤ 0,05, LCP ≤ 2,0 s, TBT ≤ 150 ms, axe 0 Verstöße, html-validate 0 Fehler, JSON-LD parst. Zusätzlich Screenshots in `qa/shots/` ansehen (360, 768, 1280, 1920 px), Tastatur-Durchgang, reduced motion.

## Hilfs-Skills im Projekt

- `frontend-design` – Gestaltungsentscheidungen, Klischees vermeiden.
- `copywriting`, `copy-editing`, `cro`, `marketing-psychology` – Struktur und Überzeugungslogik. Englischsprachig: Die deutschen Regeln in `copy-rules-de.md` haben Vorrang.
- `ai-seo` – KI-Suche, Crawler, Zitierfähigkeit.
- `animate`, `review-animations`, `emil-design-eng` – Bewegung bauen und prüfen.
- `impeccable` (`/impeccable critique`, `/impeccable polish`) – Designkritik.
- `web-design-guidelines` – UX/Accessibility-Prüfung.
