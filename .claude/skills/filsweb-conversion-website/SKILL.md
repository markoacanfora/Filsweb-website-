---
name: filsweb-conversion-website
description: Use for any change to the Filsweb website – copy, layout, design, animation, SEO/GEO, schema or QA. German Sie-form, static HTML/CSS/vanilla JS, no build step. Load before editing index.html, css/style.css, js/main.js or any subpage.
---

# Filsweb Conversion Website

Projektregeln für die Website von Filsweb (Filsweb – Marko Acanfora und Nick Ostwald GbR, Süßen). Fakten, Quellen, Benchmarks und Beispieltexte: `BRIEFING.md`. Textregeln: `copy-rules-de.md`. Animationen: `motion.md`. Strukturierte Daten: `schema-vorlage.json`. Aktuelle Arbeitsrunde mit allen Befunden: `RUNDE_2.md` im Projektordner. Die Bilder in `_referenz/` zeigen nur Farbwelt und Logo, nicht das Ziel-Layout.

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

## Positionierung (gilt für alle Texte)

- **Keine regionale Eingrenzung im Text.** Sitz ist Süßen bei Stuttgart; wir arbeiten per Video und Telefon mit Betrieben in ganz Deutschland, Österreich und der Schweiz, vor Ort, wo es passt. Formulierungen wie „für Betriebe zwischen Stuttgart und Ulm“ sind verboten. Der Sitz darf als Vertrauenssignal vorkommen („Filsweb sitzt in Süßen bei Stuttgart“), nie als Grenze.
- **Keine Branchen-Eingrenzung auf der Website.** Unsere Fokus-Branchen gelten nur für die eigene Akquise. Die Website spricht jeden Betrieb an, über die **Situation**, nicht über die Branche: „Betriebe, bei denen das Telefon klingelt, während alle arbeiten“ und „Betriebe, die man online kaum findet“. Branchen erscheinen nur als wechselnde Beispiele (mindestens 8, rotierend), nie als Liste „für Werkstätten, Salons …“.
- Beispiel-Branchen für Rotation: Handwerksbetrieb, Kfz-Werkstatt, Friseursalon, Restaurant, Hausverwaltung, Immobilienbüro, Gutachterbüro, Reinigungsfirma, Fahrschule, Fitnessstudio, Einzelhandel, Pension/Hotel, Dienstleister. Nicht: Arztpraxis, Kanzlei, Steuerberatung (Berufsgeheimnis, kommt später).
- **Ein Angebot, zwei Hebel, klar geordnet:** Filsweb sorgt dafür, dass Kunden einen Betrieb finden und erreichen. Hebel 1 Sichtbarkeit (Website, Google, KI-Suche), Hebel 2 Erreichbarkeit (KI-Telefonassistent). Nie als Aufzählung „Wir bauen X. Dazu Y.“ schreiben, das klingt nach Bauchladen. Erst das Ergebnis, dann die Hebel.
- **Keine Fotos der Gründer.** Persönlichkeit entsteht über Namen, Rollen, Ich-Sätze, direkte Erreichbarkeit und gestaltete Monogramm-Avatare (siehe unten).

## Marke

- Logo: `assets/logo/filsweb-logo.svg` (helle Flächen), `filsweb-logo-hell.svg` (dunkle Flächen), Zeichen allein `filsweb-zeichen.svg`. Nicht nachzeichnen, nicht umfärben. Für die Header-Animation darf ein separates Inline-SVG des Zeichens entstehen, das optisch identisch ist.
- Favicon: `assets/favicon.svg` (wechselt im Dark Mode). Bei 16 px dünn: ggf. fettere Variante bauen.
- Tokens (ersetzen Abschnitt 1 in `css/style.css`, alte Kupfer-/Papier-/Newsreader-Werte vollständig entfernen):

```css
:root{
  --ink:#0E1B2C; --ink-2:#4A5868;          /* 17,3:1 · 7,3:1 auf Weiß */
  --primary:#0B5D73;                        /* Petrol, Links/Rubriken, 7,4:1 */
  --accent:#13A3B8;                         /* Teal, NUR Grafik/Fokus/Knoten, nie Text */
  --signal:#FF6B4A; --signal-hover:#FF5A36;  /* Signal-Koralle: NUR primärer CTA + 1-2 Hervorhebungen */
  --on-signal:#0E1B2C;                       /* Text auf Koralle 6,2:1; nie weiße Schrift auf Koralle */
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
- **Signalfarbe Koralle `#FF6B4A`** (Komplementär zu Teal, gehört zur Marke und sticht trotzdem heraus): Hintergrund des primären CTA „Kostenlosen Check anfragen“ überall (Header, Hero, Sticky-Leiste, Abschluss), Text immer Navy, dazu 1 px dunklerer Rand oder weicher farbiger Schatten. Sonst höchstens ein Akzent pro Sektion. Nie für Fließtext, nie flächig.
- **Header:** Glas-Effekt (Weiß 72–80 %, `backdrop-filter: blur(14px) saturate(1.4)`), feine Unterkante und weicher Schatten, sobald gescrollt wird; hebt sich klar vom Hero ab. Menü-Icon als Inline-SVG mit zwei gleich dicken Linien, keine CSS-Balken mit Subpixel-Positionen.
- **Hintergrund:** Weiß mit weichem, glasigem Aqua-Verlauf (2–3 große unscharfe Flächen aus `#E3F4F8`, `#D6EEF3`, `#EAF7F1`, höchstens 35 % Deckkraft), die langsam treiben (40–60 s pro Zyklus, nur `transform`) und beim Scrollen und bei Mausbewegung leicht mitgehen (Parallaxe ≤ 24 px, `requestAnimationFrame`, aus bei Touch und reduced motion). Der Verlauf läuft sanft ins Weiß aus, Text bleibt auf ruhigem Grund lesbar.
- **Gründer ohne Foto:** Monogramm-Avatare „MA“ und „NO“ als runde Fläche im Logo-Verlauf mit Bogen-Knoten-Detail, darunter Name, Rolle, zwei Ich-Sätze, direkter Kontaktweg.
- Motiv: Bogen, der in einem Knoten endet. Nutzen für Pipeline-Linie, Listenpunkte, Schrittverbindungen, Fokus- und Erfolgszustände. Sparsam, nie als Tapete.

## Roter Faden der Startseite

| # | Sektion | Frage des Besuchers | Überleitung in die nächste |
|---|---|---|---|
| 1 | Hero | Was bringt mir das? | Scroll-Hinweis statt Überleitung |
| 2 | Alltagsszenen, branchenübergreifend, wechselnd | Kennen die meine Lage? | „Das Problem ist selten die Arbeit. Es ist der Weg zu Ihnen.“ |
| 3 | Pipeline (animiert): Gefunden → Angerufen → Notiert → Zurückgerufen | Wie hängt das zusammen? | „Drei Bausteine, einzeln oder zusammen:“ |
| 4 | Leistungen: Sichtbarkeit · KI-Telefonassistent · Komplettsystem | Was kann ich kaufen? | „Hören Sie selbst, wie sich das anfühlt:“ |
| 5 | Demo (Navy): Gespräch + Telefonnotiz, Besucher wählt aus 4–6 Branchen-Beispielen per Tab | Funktioniert das wirklich? | „Und so prüfen wir Ihren Betrieb:“ |
| 6 | Kostenloser 15-Minuten-Check | Was habe ich davon, mich zu melden? | „Wer dahintersteht:“ |
| 7 | Gründer | Kann ich denen trauen? | „Was Sie vielleicht noch fragen:“ |
| 8 | FAQ (Einwände) | Was, wenn …? | „Dann schauen wir uns Ihren Betrieb an.“ |
| 9 | Abschluss-CTA (Navy) + Kurzformular | Wie geht es los? | – |

Überleitungen sind Teil des letzten Absatzes einer Sektion, keine einzelnen Zeilen mit Doppelpunkt und großem Abstand.

### Hero-Regeln (wichtigster Bereich)

- Über dem Falz (auch bei 390×700 px) sichtbar: Logo, H1 (höchstens 8 Wörter), eine Subline (höchstens 18 Wörter), Koralle-CTA, Mikrozeile **und** das animierte Visual. Kein Absatz mit mehr als 2 Zeilen.
- Mobil steht eine kompakte Fassung des Visuals direkt unter der H1 (eine Karte, die Suche → Anruf → Notiz durchläuft), Subline und CTA darunter, alles im ersten Bildschirm.
- Das Visual zeigt die Kette Suche → Anruf → Notiz und **wechselt alle ~5 s die Branche** (anderer Suchbegriff, anderer Betrieb „… Muster“, anderes Anliegen). Kein Text „nachgestellt/erfunden“; ein kleines Etikett „Beispiel“ an der Karte reicht.
- Beim Laden: gestaffelter Auftritt (Header, H1 Wort für Wort, Subline, CTA, Karten), insgesamt ≤ 1,2 s. Die H1 ist sofort lesbar (nur `transform`/`clip-path`, keine Opacity 0 auf der H1), LCP ≤ 2,0 s.
- Darunter ein langsames Band mit Beispiel-Branchen (pausiert bei Hover, aus bei reduced motion).

Grundsätze (KI-Hinweis, keine Aufzeichnung ohne Einwilligung, EU, persönlich erreichbar) als kompakter Block in 7 oder 8. Bestehende Bausteine wiederverwenden: Demo-Logik in `main.js`, Formularvalidierung, Barrierefreiheit (Tabs, `details`, Skip-Link).

## Seitenarchitektur

`/` · `sichtbarkeit.html` · `ki-telefonassistent.html` · `komplettsystem.html` · `check.html` · `ueber-uns.html` (optional, sonst Sektion) · Branchen später: `branchen-kfz.html`, `branchen-salon.html`, `branchen-gastro.html`, `branchen-handwerk.html`, `branchen-hausverwaltung.html` · `impressum.html` · `datenschutz.html` · `bewertungen.html` (auf „wir“ umstellen, als Baustein der Sichtbarkeit). Jede Seite: eigener Title (≤ 60 Zeichen, Leistung + Region), eigene Description (Sie-Form, mit Check-Angebot), eine H1, interne Links zu `check.html` und zur Demo.

## CTA und Formular

- Primär: „Kostenlosen Check anfragen“ (Koralle). Mikrozeile darunter: „Kostenlos · 15 Minuten · unverbindlich“.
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

- `humanizer` – jeden deutschen Text nach dem Schreiben auf KI-Muster prüfen (zusammen mit `copy-rules-de.md`).
- `offers` – Check-Angebot und Risikoumkehr formulieren.
- `schema`, `seo-audit` – strukturierte Daten und SEO-Prüfung.
- `frontend-design` – Gestaltungsentscheidungen, Klischees vermeiden.
- `copywriting`, `copy-editing`, `cro`, `marketing-psychology` – Struktur und Überzeugungslogik. Englischsprachig: Die deutschen Regeln in `copy-rules-de.md` haben Vorrang.
- `ai-seo` – KI-Suche, Crawler, Zitierfähigkeit.
- `animate`, `review-animations`, `emil-design-eng` – Bewegung bauen und prüfen.
- `impeccable` (`/impeccable critique`, `/impeccable polish`) – Designkritik.
- `web-design-guidelines` – UX/Accessibility-Prüfung.
