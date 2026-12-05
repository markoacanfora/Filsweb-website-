# Bewegung – Filsweb

Ziel: Die Seite lebt und erzeugt Neugier („da passiert ja wirklich was“), ohne zu zappeln. Jede Animation erklärt etwas oder führt zum nächsten Schritt. Keine Bibliothek nötig (GSAP ist seit v3.13 kostenlos, wird aber nicht gebraucht; Lottie/Rive vermeiden).

## Plattformstand (Dez. 2026)

- CSS scroll-driven animations (`animation-timeline: view()/scroll()`) sind seit 27.10.2026 Baseline (Firefox 159). Trotzdem in `@supports` kapseln. `animation-timeline` immer NACH der `animation`-Kurzschreibweise setzen; Firefox braucht `animation-duration` > 0.
- Same-document View Transitions: Baseline seit Oktober 2025. Cross-document (`@view-transition { navigation: auto; }`): Chrome/Safari, nicht Firefox – nur als Verbesserung.
- `@starting-style` für Einblendungen ohne JS-Zustand.

## Regeln

- Nur `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset`. Nie Layout-Eigenschaften.
- UI-Reaktionen 150–300 ms, Ease-out `var(--ease-out)`, nie ease-in bei Einblendungen. Scroll-Reveals dürfen länger wirken (scroll-gekoppelt oder 400–700 ms).
- Häufige Aktionen (Menü, Tabs) nicht aufwendig animieren.
- `prefers-reduced-motion: reduce`: Endzustand sofort, Bewegung weg, sanfte Opacity bleibt erlaubt.
- Nichts, was für LCP nötig ist, wird ausgeblendet. Höhen reservieren (CLS 0).
- Keine Endlosschleifen neben Lesetext; Wellenform „atmet“ nur, solange eine Zeile gesprochen wird.

## Die sechs Animationen

1. **Logo im Header (einmal, ≤ 900 ms):** Bogen zeichnet sich (`pathLength="1"`, Strich), Knoten ploppt von 0,6 auf 1 mit kurzem Teal-Schein. Danach statisch.
2. **Hero-Kette:** Suchtreffer-Karte „filsweb · Süßen“ erscheint → Telefon klingelt (zweistufiges Wackeln, einmal) → Wellenform → Telefonnotiz füllt sich Feld für Feld, Häkchen zeichnen sich. Einmalig beim ersten Sichtkontakt; Endzustand ohne JS.
3. **Pipeline (scroll-gekoppelt):** langer Bogen durch vier Stationen (Gefunden → Angerufen → Notiert → Zurückgerufen). Der Strich zeichnet sich mit `animation-timeline: view()`, jeder Knoten leuchtet auf, sobald der Strich ihn erreicht. Fallback: IntersectionObserver setzt `.is-visible`.
4. **Demo (Navy-Sektion):** wie bisher Zeile für Zeile mit Sprech-Anzeige, Notiz füllt sich; neu: Klingel-Moment zu Beginn, Karte mit weichem Schatten, „Nochmal abspielen“. `aria-live="polite"` für die Zeilen.
5. **Leistungskarten:** Hover hebt 2 px, Bogen-Pfeil läuft zum Knoten (`stroke-dashoffset`), Fokus zeigt dasselbe.
6. **Mikro-Interaktionen:** Buttons Druck `scale(.97)`, Fokusring Teal 3 px Abstand, Formular-Erfolg: Button wird zum Häkchen, das sich zeichnet. Sticky-Leiste mobil fährt weich ein.

Optional: Zahlen nur für echte eigene Werte (z. B. Lighthouse 100). Seitenwechsel mit 200-ms-Fade per cross-document View Transition.

## Snippets

```css
/* 1 Logo: Pfad mit pathLength="1" */
.mark-arc{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 800ms var(--ease-out) 100ms forwards}
.mark-node{transform-box:fill-box;transform-origin:center;transform:scale(.6);opacity:0;animation:pop 300ms var(--ease-out) 750ms forwards}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes pop{to{transform:scale(1);opacity:1}}

/* 3 Pipeline scroll-gekoppelt */
@supports (animation-timeline: view()){
  .pipeline-path{stroke-dasharray:1;stroke-dashoffset:1;
    animation:draw linear both;animation-duration:1ms;
    animation-timeline:view();animation-range:entry 10% cover 60%}
  .reveal{animation:rise linear both;animation-duration:1ms;
    animation-timeline:view();animation-range:entry 0% cover 30%}
}
@keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}

/* Einblenden ohne JS-Zustand */
.note-card{transition:opacity 300ms var(--ease-out),transform 300ms var(--ease-out)}
@starting-style{.note-card{opacity:0;transform:translateY(12px)}}

@view-transition{navigation:auto}

@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important;scroll-behavior:auto!important}
  .mark-arc,.pipeline-path{stroke-dashoffset:0}
  .mark-node,.reveal{opacity:1;transform:none}
}
```

Prüfen mit den Skills `review-animations` und `emil-design-eng` und dem Playwright-Test „reduced motion“.
