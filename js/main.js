/* Filsweb – main.js
   1. Konfiguration (Formular)
   2. Header, Navigation (mobil), aktiver Abschnitt
   3. Sticky-Leiste (Handy)
   4. Beispielgespräch: Reiter, Klingeln, Starten/Pause, Alles zeigen
   5. Kontaktformular (Formspree, sonst mailto-Fallback)
   6. Jahreszahl im Footer
*/

(function () {
  "use strict";

  /* ---------- 1. Konfiguration ----------
     Solange die Formspree-ID im HTML noch "DEIN_FORMULAR_ID" ist, öffnet das
     Formular das E-Mail-Programm mit fertig ausgefüllter Nachricht an
     FALLBACK_EMAIL (OFFENE_PUNKTE.md, T1 und I1). */
  var FALLBACK_EMAIL = "info@markoraffaele.com";
  var FORMSPREE_PLACEHOLDER = "DEIN_FORMULAR_ID";
  var PHONE = "+49 151 20467972";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hasIO = "IntersectionObserver" in window;

  /* ---------- 2. Header und Navigation ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Erst nach dem ersten Bild prüfen: scrollY beim Start erzwingt sonst ein Layout
    requestAnimationFrame(function () { setTimeout(onScroll, 0); });
  }

  if (toggle && nav) {
    var isOpen = function () {
      return nav.classList.contains("is-open");
    };
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("pointerdown", function (e) {
      if (isOpen() && header && !header.contains(e.target)) setOpen(false);
    });
    var desktop = window.matchMedia("(min-width: 64rem)");
    if (desktop.addEventListener) {
      desktop.addEventListener("change", function () {
        if (desktop.matches) setOpen(false);
      });
    }
  }

  // Aktiver Abschnitt: Der Menüpunkt des Abschnitts auf 40 % Fensterhöhe bekommt aria-current
  var navLinks = nav ? [].slice.call(nav.querySelectorAll('.nav-list a[href^="#"]')) : [];
  if (navLinks.length && hasIO) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var href = "#" + entry.target.id;
        navLinks.forEach(function (link) {
          if (link.getAttribute("href") === href) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -59% 0px" });
    document.querySelectorAll("main > section[id]").forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ---------- 2b. Aqua-Hintergrund: Parallaxe ----------
     Die Flächen treiben per CSS. Hier gehen sie zusätzlich bis 24 px mit, beim
     Scrollen (über die ganze Seite verteilt) und mit der Maus. Nur bei feinem
     Zeiger und ohne Wunsch nach reduzierter Bewegung; ein Bild pro Frame. */
  var blobs = [].slice.call(document.querySelectorAll(".bg-blob"));
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (blobs.length && finePointer.matches && !reduceMotion.matches) {
    var depth = [1, -.7, .55];
    var target = { x: 0, y: 0, s: 0 };
    var now = { x: 0, y: 0, s: 0 };
    var frame = 0;
    var tick = function () {
      frame = 0;
      now.x += (target.x - now.x) * .08;
      now.y += (target.y - now.y) * .08;
      now.s += (target.s - now.s) * .12;
      blobs.forEach(function (blob, i) {
        var d = depth[i] || 1;
        var x = now.x * 12 * d;
        var y = (now.y * 8 + now.s * 16) * d;   // höchstens 24 px
        blob.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0)";
      });
      var moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.s - now.s) > .002;
      if (moving) frame = requestAnimationFrame(tick);
    };
    var kick = function () {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    var maxScroll = function () {
      return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    window.addEventListener("pointermove", function (e) {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;   // −1 … 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      kick();
    }, { passive: true });
    window.addEventListener("scroll", function () {
      target.s = -(window.scrollY / maxScroll());           // 0 … −1
      kick();
    }, { passive: true });
  }

  /* ---------- 2c. Hero: Beispiel wechselt alle ~5 s die Branche ----------
     Erfundene Betriebe („… Muster“), als Beispiel gekennzeichnet. Das erste
     Beispiel steht im HTML. Auf dem Handy zeigt eine Karte nacheinander Suche,
     Anruf und Notiz (data-step 0–2). Hält an bei Hover, Fokus, verstecktem Tab
     und auf Knopfdruck; bei reduzierter Bewegung kein Wechsel, nur „Nächstes“. */
  var EXAMPLES = [
    { branche: "Sanitärbetrieb", q: "heizung notdienst in der nähe", n: "Sanitär Muster", m: "Sanitär und Heizung · bis 17 Uhr", t: "7:12", g: "Guten Morgen, hier spricht der KI-Assistent von Sanitär Muster.", name: "Jonas Weber", a: "Heizung ausgefallen", r: "bis mittags", c: "dringend" },
    { branche: "Friseursalon", q: "friseur termin samstag", n: "Salon Muster", m: "Friseursalon · bis 19 Uhr", t: "14:31", g: "Hallo, hier spricht der KI-Assistent vom Salon Muster.", name: "Murat Yilmaz", a: "Haarschnitt am Samstag", r: "nach 17 Uhr", c: "Terminwunsch" },
    { branche: "Kfz-Werkstatt", q: "werkstatt inspektion in der nähe", n: "Autowerkstatt Muster", m: "Kfz-Werkstatt · bis 18 Uhr", t: "7:42", g: "Guten Morgen, hier spricht der KI-Assistent der Autowerkstatt Muster.", name: "Lena Brandt", a: "Inspektion und Bremsen", r: "in der Mittagspause", c: "Terminwunsch" },
    { branche: "Restaurant", q: "restaurant tisch für 6 personen", n: "Restaurant Muster", m: "Restaurant · Küche ab 17 Uhr", t: "11:05", g: "Guten Tag, hier spricht der KI-Assistent vom Restaurant Muster.", name: "Novak", a: "Tisch für 6, Freitag", r: "zur Bestätigung", c: "Reservierungswunsch" },
    { branche: "Hausverwaltung", q: "hausverwaltung wasserschaden", n: "Hausverwaltung Muster", m: "Hausverwaltung · bis 16 Uhr", t: "18:20", g: "Guten Abend, hier spricht der KI-Assistent der Hausverwaltung Muster.", name: "Sabine Roth", a: "Wasserschaden im Bad", r: "heute Abend", c: "dringend" },
    { branche: "Fahrschule", q: "fahrschule anmelden klasse b", n: "Fahrschule Muster", m: "Fahrschule · Büro bis 18 Uhr", t: "16:48", g: "Hallo, hier spricht der KI-Assistent der Fahrschule Muster.", name: "Mia Schuster", a: "Anmeldung Klasse B", r: "nach der Schule", c: "Neuanmeldung" },
    { branche: "Immobilienbüro", q: "makler wohnung besichtigung", n: "Immobilien Muster", m: "Immobilienbüro · bis 18 Uhr", t: "12:20", g: "Guten Tag, hier spricht der KI-Assistent von Immobilien Muster.", name: "Daniel Hofer", a: "Besichtigung 3 Zimmer", r: "ab 17 Uhr", c: "Besichtigungswunsch" },
    { branche: "Reinigungsfirma", q: "büroreinigung angebot", n: "Reinigung Muster", m: "Gebäudereinigung · bis 17 Uhr", t: "9:35", g: "Guten Morgen, hier spricht der KI-Assistent von Reinigung Muster.", name: "Petra Lang", a: "Angebot Büroreinigung", r: "morgen früh", c: "Angebot gewünscht" },
    { branche: "Pension", q: "pension zimmer frei", n: "Pension Muster", m: "Pension · Rezeption bis 20 Uhr", t: "21:10", g: "Guten Abend, hier spricht der KI-Assistent der Pension Muster.", name: "Thomas Berger", a: "Doppelzimmer, 2 Nächte", r: "morgen Vormittag", c: "Buchungsanfrage" },
    { branche: "Gutachterbüro", q: "kfz gutachter nach unfall", n: "Gutachterbüro Muster", m: "Kfz-Sachverständiger · bis 18 Uhr", t: "10:15", g: "Guten Tag, hier spricht der KI-Assistent vom Gutachterbüro Muster.", name: "Anna Keller", a: "Gutachten nach Unfall", r: "heute noch", c: "Besichtigung vor Ort" }
  ];

  var chain = document.querySelector("[data-chain]");
  var heroChain = null;
  var demoApi = null;
  // Demo-Schlüssel → Branche im Hero-Beispiel
  var PICK_TO_HERO = { handwerk: "Sanitärbetrieb", werkstatt: "Kfz-Werkstatt", salon: "Friseursalon", restaurant: "Restaurant", hausverwaltung: "Hausverwaltung" };
  var branchPicked = function (key, from) {
    [].forEach.call(document.querySelectorAll("[data-pick]"), function (chip) {
      chip.setAttribute("aria-pressed", chip.getAttribute("data-pick") === key ? "true" : "false");
    });
    if (heroChain && PICK_TO_HERO[key]) heroChain.showBranche(PICK_TO_HERO[key]);
    if (from !== "demo" && demoApi) demoApi.selectKey(key);
  };
  if (chain) {
    heroChain = (function () {
      var hero = chain.closest(".hero");
      var stage = chain.querySelector(".chain-stage");
      var pauseBtn = chain.querySelector(".chain-pause");
      var nextBtn = chain.querySelector(".chain-next");
      var slots = {};
      [].slice.call(chain.querySelectorAll("[data-k]")).forEach(function (el) {
        (slots[el.getAttribute("data-k")] = slots[el.getAttribute("data-k")] || []).push(el);
      });
      var mobile = window.matchMedia("(max-width: 39.99rem)");
      var index = 0;
      var userPaused = false;
      var hovered = false;
      var focused = false;
      var timers = [];   // Schritte innerhalb eines Beispiels
      var rotation = 0;  // nächster Branchenwechsel
      var SWAP_MS = 5200;
      var OUT_MS = 260;

      var clearTimers = function () {
        timers.forEach(clearTimeout);
        timers = [];
      };
      var later = function (fn, ms) {
        timers.push(setTimeout(fn, ms));
      };
      var halted = function () {
        return userPaused || hovered || focused || document.hidden || reduceMotion.matches;
      };
      var fillIn = function (ex) {
        Object.keys(slots).forEach(function (key) {
          if (ex[key] === undefined) return;
          slots[key].forEach(function (el) { el.textContent = ex[key]; });
        });
      };
      // Handy: Suche → Anruf → Notiz innerhalb eines Beispiels
      var runSteps = function () {
        if (reduceMotion.matches) {
          stage.setAttribute("data-step", "2");
          return;
        }
        stage.setAttribute("data-step", "0");
        later(function () { stage.setAttribute("data-step", "1"); }, 2400);
        later(function () { stage.setAttribute("data-step", "2"); }, 4800);
      };
      var show = function (i) {
        clearTimers();
        index = (i + EXAMPLES.length) % EXAMPLES.length;
        chain.classList.add("is-out");
        if (mobile.matches) stage.setAttribute("data-step", "-1");
        later(function () {
          fillIn(EXAMPLES[index]);
          chain.classList.remove("is-new");
          void chain.offsetWidth; // Animationen der neuen Branche neu starten
          chain.classList.add("is-new");
          chain.classList.remove("is-out");
          if (mobile.matches) runSteps();
        }, reduceMotion.matches ? 0 : (mobile.matches ? 440 : OUT_MS));
      };
      var schedule = function (first) {
        clearTimeout(rotation);
        if (halted()) return;
        rotation = setTimeout(function () {
          show(index + 1);
          schedule();
        }, first || (mobile.matches ? 8400 : SWAP_MS));
      };
      var sync = function () {
        if (pauseBtn) {
          pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
          pauseBtn.setAttribute("aria-label", userPaused ? "Wechselnde Beispiele weiterlaufen lassen" : "Wechselnde Beispiele anhalten");
        }
        if (hero) hero.classList.toggle("is-paused", userPaused);
      };

      var start = function () {
        chain.classList.add("is-cycling");
        stage.setAttribute("data-step", "2");
        if (reduceMotion.matches && pauseBtn) pauseBtn.hidden = true;
        schedule(mobile.matches ? 2400 : 400); // das erste Beispiel steht schon seit dem Laden
      };

      if (pauseBtn) {
        pauseBtn.addEventListener("click", function () {
          userPaused = !userPaused;
          sync();
          schedule();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          show(index + 1);
          schedule();
        });
      }
      chain.addEventListener("mouseenter", function () { hovered = true; schedule(); });
      chain.addEventListener("mouseleave", function () { hovered = false; schedule(); });
      chain.addEventListener("focusin", function () { focused = true; schedule(); });
      chain.addEventListener("focusout", function () { focused = false; schedule(); });
      document.addEventListener("visibilitychange", function () { schedule(); });

      // Erst übernehmen, wenn der Auftritt beim Laden (Handy: bis zur Notiz) durch ist
      setTimeout(start, Math.max(0, (mobile.matches ? 5800 : 4600) - (window.performance ? performance.now() : 0)));

      return {
        // Für die Branchenwahl (D3): bestimmtes Beispiel zeigen und anhalten
        showBranche: function (name) {
          for (var i = 0; i < EXAMPLES.length; i++) {
            if (EXAMPLES[i].branche === name) {
              userPaused = true;
              sync();
              schedule();
              show(i);
              return;
            }
          }
        }
      };
    })();
  }

  /* ---------- 2d. Sektionen gleiten beim ersten Sichtkontakt herein ----------
     Überschrift, Text und Karten gestaffelt (70 ms), einmalig. Was beim Laden
     schon im Bild ist, bleibt stehen. Danach werden die Klassen entfernt, damit
     die eigenen Übergänge der Karten (Hover) wieder gelten. CSS: bewegung.css. */
  var REVEAL = [
    ".section-head > *", ".scenes > li", ".stations > li", ".offers > *", ".offers-price",
    ".demo", ".demo-after", ".steps > li", ".checklist", ".founders > *", ".principles",
    ".faq-side > *", ".faq-list", ".end-copy > *", ".form-card", ".section-close",
    ".section-grid > *", ".parts > *", ".split > *", ".calc"
  ].join(",");
  if (hasIO && !reduceMotion.matches) {
    var revealSpy = new IntersectionObserver(function (entries) {
      var k = 0; // Versatz innerhalb dessen, was gemeinsam ins Bild kommt
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Math.min(k, 6) * 70;
        k += 1;
        revealSpy.unobserve(el);
        el.style.transitionDelay = delay + "ms";
        el.classList.add("is-in");
        setTimeout(function () {
          el.classList.remove("reveal", "is-in");
          el.style.transitionDelay = "";
        }, 700 + delay);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    var viewH = window.innerHeight;
    document.querySelectorAll("main > section:not(.hero):not(.page-hero)").forEach(function (section) {
      [].slice.call(section.querySelectorAll(REVEAL)).forEach(function (el) {
        if (el.parentElement.closest(".reveal")) return; // nicht verschachtelt
        if (el.getBoundingClientRect().top < viewH) return; // schon sichtbar: stehen lassen
        el.classList.add("reveal");
        revealSpy.observe(el);
      });
    });
    document.documentElement.classList.add("reveal-ready");
  }

  /* ---------- 3. Sticky-Leiste (Handy) ----------
     Steht erst, wenn der Hero (bzw. der Seitenkopf) aus dem Bild ist, und
     verschwindet, sobald Formular oder Footer unten ins Bild kommen. */
  var bar = document.querySelector("[data-action-bar]");
  if (bar) {
    // Sobald der Haupt-Button aus dem Bild ist (ohne Button: der Seitenkopf)
    var top = document.querySelector("main > section .cta-row") || document.querySelector("main > section");
    var hideZones = [].slice.call(document.querySelectorAll("[data-hide-bar], .site-footer"));
    if (hasIO && top) {
      var pastTop = false;
      var covering = [];
      var update = function () {
        bar.classList.toggle("is-shown", pastTop && covering.length === 0);
      };
      new IntersectionObserver(function (entries) {
        pastTop = !entries[0].isIntersecting;
        update();
      }).observe(top);
      var zoneSpy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var i = covering.indexOf(entry.target);
          if (entry.isIntersecting && i < 0) covering.push(entry.target);
          else if (!entry.isIntersecting && i > -1) covering.splice(i, 1);
        });
        update();
      }, { rootMargin: "0px 0px -15% 0px" });
      hideZones.forEach(function (zone) {
        zoneSpy.observe(zone);
      });
    } else {
      bar.classList.add("is-shown");
    }
  }

  /* ---------- 3b. Pipeline ohne scroll-gekoppelte Animationen ----------
     Wo der Browser animation-timeline nicht kennt, zeichnet sich der Bogen
     einmal, sobald die Pipeline ins Bild kommt (CSS: .is-visible). */
  var pipeline = document.querySelector("[data-pipeline]");
  var scrollDriven = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
  if (pipeline && !scrollDriven) {
    if (hasIO && !reduceMotion.matches) {
      var pipeSpy = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        pipeline.classList.add("is-visible");
        pipeSpy.disconnect();
      }, { rootMargin: "0px 0px -25% 0px" });
      pipeSpy.observe(pipeline);
    } else {
      pipeline.classList.add("is-visible");
    }
  }

  /* ---------- 4. Beispielgespräch ----------
     Erst klingelt es kurz, dann erscheinen die Zeilen nacheinander, und die
     Notiz füllt sich, sobald eine Zeile „ausgesprochen" ist. Startet einmal von
     selbst, wenn das Gespräch ins Bild kommt. Der ganze Text steht immer im HTML;
     startet jemand die Wiedergabe selbst, liest eine Live-Region die Zeilen vor. */
  var demo = document.querySelector("[data-demo]");

  if (demo) {
    var tabs = [].slice.call(demo.querySelectorAll('[role="tab"]'));
    var panels = [].slice.call(demo.querySelectorAll('[role="tabpanel"]'));
    var playBtn = demo.querySelector(".demo-play");
    var playLabel = demo.querySelector(".demo-play-label");
    var allBtn = demo.querySelector(".demo-all");
    var live = demo.querySelector("[data-demo-live]");
    var current = 0;
    var step = 0;
    var timer = null;
    var state = "idle"; // idle | ringing | playing | paused | done | static
    var announce = false;
    var resumeOnShow = false;
    var labels = { idle: "Gespräch abspielen", ringing: "Pause", playing: "Pause", paused: "Weiter", done: "Nochmal abspielen", "static": "Gespräch abspielen" };
    var RING_MS = 1100;

    var talk = document.createElement("span");
    talk.className = "talk";
    talk.setAttribute("aria-hidden", "true");
    talk.innerHTML = "<i></i><i></i><i></i><i></i>";

    var linesOf = function (panel) {
      return [].slice.call(panel.querySelectorAll(".line"));
    };

    var setState = function (next) {
      state = next;
      playLabel.textContent = labels[state];
      playBtn.classList.toggle("is-playing", state === "playing" || state === "ringing");
      allBtn.setAttribute("aria-disabled", state === "done" || state === "static" ? "true" : "false");
    };

    var fill = function (panel, line) {
      (line.getAttribute("data-fill") || "").split(" ").forEach(function (key) {
        if (!key) return;
        var target = panel.querySelector('[data-key="' + key + '"]');
        if (target) target.classList.add(target.tagName === "DD" ? "is-filled" : "is-checked");
      });
    };

    var removeTalk = function () {
      if (talk.parentNode) talk.parentNode.removeChild(talk);
    };

    var reset = function (panel) {
      clearTimeout(timer);
      removeTalk();
      panel.classList.add("is-resetting");
      panel.classList.remove("is-ringing", "is-complete");
      [].slice.call(panel.querySelectorAll(".is-shown, .is-active, .is-filled, .is-checked")).forEach(function (el) {
        el.classList.remove("is-shown", "is-active", "is-filled", "is-checked");
      });
      void panel.offsetWidth; // Zustand ohne Übergang übernehmen
      panel.classList.remove("is-resetting");
      step = 0;
    };

    var showAll = function (panel) {
      panel.classList.remove("is-ringing");
      linesOf(panel).forEach(function (line) {
        line.classList.remove("is-active");
        line.classList.add("is-shown");
        fill(panel, line);
      });
      panel.classList.add("is-complete");
    };

    var duration = function (line) {
      return Math.min(4600, Math.max(1500, 700 + line.textContent.length * 38));
    };

    var advance = function () {
      var panel = panels[current];
      var lines = linesOf(panel);
      panel.classList.remove("is-ringing");
      if (step > 0) {
        lines[step - 1].classList.remove("is-active");
        fill(panel, lines[step - 1]);
      }
      if (step >= lines.length) {
        removeTalk();
        panel.classList.add("is-complete");
        if (announce && live) live.textContent = "Ende des Beispielgesprächs. Die Telefonnotiz ist vollständig.";
        setState("done");
        return;
      }
      var line = lines[step];
      step += 1;
      line.classList.add("is-shown", "is-active");
      line.querySelector(".who").appendChild(talk);
      if (announce && live) live.textContent = line.textContent;
      setState("playing");
      timer = setTimeout(advance, duration(line));
    };

    var play = function (byUser) {
      announce = !!byUser;
      if (state === "done" || state === "static") reset(panels[current]);
      // Klingel-Moment vor der ersten Zeile
      panels[current].classList.add("is-ringing");
      setState("ringing");
      timer = setTimeout(advance, RING_MS);
    };

    var pause = function () {
      clearTimeout(timer);
      panels[current].classList.remove("is-ringing");
      var active = panels[current].querySelector(".line.is-active");
      if (active) active.classList.remove("is-active");
      setState("paused");
    };

    var resume = function () {
      setState("playing");
      var lines = linesOf(panels[current]);
      if (step > 0) lines[step - 1].classList.add("is-active");
      timer = setTimeout(advance, 700);
    };

    // Spielt das Gespräch ab, sobald es das untere Drittel des Fensters verlassen hat
    var armPlay = function () {
      if (reduceMotion.matches || !hasIO) {
        showAll(panels[current]);
        setState("static");
        return;
      }
      setState("idle");
      var demoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (state === "idle") play(false);
          demoObserver.disconnect();
        });
      }, { rootMargin: "0px 0px -30% 0px" });
      demoObserver.observe(demo.querySelector(".demo-panels"));
    };

    // quiet: von der Branchenwahl oben, dann erst abspielen, wenn das Gespräch im Bild ist
    var select = function (index, focusTab, quiet) {
      clearTimeout(timer);
      reset(panels[current]);
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      current = index;
      if (focusTab) tabs[index].focus();
      if (quiet) {
        armPlay();
      } else if (reduceMotion.matches) {
        showAll(panels[current]);
        setState("static");
      } else {
        setState("idle");
        play(true);
      }
    };

    // Ausgangszustand: nur das gewählte Gespräch steht im Layout
    // ohne Übergang: sonst blenden die Zeilen nach dem Laden sichtbar aus
    demo.classList.add("is-resetting", "is-ready");
    void demo.offsetWidth;
    demo.classList.remove("is-resetting");
    panels.forEach(function (panel, i) {
      panel.hidden = i !== 0;
    });

    armPlay();

    playBtn.addEventListener("click", function () {
      if (state === "playing" || state === "ringing") pause();
      else if (state === "paused") resume();
      else play(true);
    });

    allBtn.addEventListener("click", function () {
      if (state === "done" || state === "static") return;
      clearTimeout(timer);
      removeTalk();
      showAll(panels[current]);
      setState("static");
    });

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        if (i !== current) select(i, false);
        branchPicked(tab.getAttribute("data-branche"), "demo");
      });
      tab.addEventListener("keydown", function (e) {
        var to = null;
        if (e.key === "ArrowRight") to = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") to = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = tabs.length - 1;
        if (to === null) return;
        e.preventDefault();
        select(to, true);
        branchPicked(tabs[to].getAttribute("data-branche"), "demo");
      });
    });

    demoApi = {
      selectKey: function (key) {
        for (var i = 0; i < tabs.length; i++) {
          if (tabs[i].getAttribute("data-branche") === key) {
            if (i !== current) select(i, false, true);
            return;
          }
        }
      }
    };

    // Im Hintergrund-Tab anhalten, beim Zurückkommen weiterlaufen lassen
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && (state === "playing" || state === "ringing")) {
        pause();
        resumeOnShow = true;
      } else if (!document.hidden && resumeOnShow) {
        resumeOnShow = false;
        resume();
      }
    });
  }

  /* ---------- 4b. Branchenwahl (RUNDE_2 D3) ----------
     Chips im Hero (Desktop) und die Demo-Reiter zeigen denselben Fall:
     Hero-Beispiel und Beispielgespräch wechseln zusammen. Nur im Browser,
     nichts wird gespeichert oder gesendet. */
  var pickChips = [].slice.call(document.querySelectorAll("[data-pick]"));
  pickChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      branchPicked(chip.getAttribute("data-pick"), "chip");
    });
  });

  /* ---------- 4c. Rechner „Was kostet ein verpasster Anruf?“ (RUNDE_2 D1) ----------
     Alle Werte stellt der Besucher ein; die Formel steht offen darunter. */
  var calc = document.querySelector("[data-calc]");
  if (calc) {
    var NTH = ["jeder", "jeder zweite", "jeder dritte", "jeder vierte", "jeder fünfte", "jeder sechste", "jeder siebte", "jeder achte", "jeder neunte", "jeder zehnte"];
    var euro = function (n) { return Math.round(n).toLocaleString("de-DE") + " €"; };
    var dec = function (n) { return n.toLocaleString("de-DE", { maximumFractionDigits: 1 }); };
    var cCalls = calc.querySelector("#calc-calls");
    var cValue = calc.querySelector("#calc-value");
    var cRate = calc.querySelector("#calc-rate");
    var update = function () {
      var calls = +cCalls.value, value = +cValue.value, rate = +cRate.value;
      var perMonth = calls * 52 / 12;
      var orders = perMonth / rate;
      var nth = NTH[rate - 1];
      calc.querySelector("#calc-calls-out").textContent = calls;
      calc.querySelector("#calc-value-out").textContent = euro(value);
      calc.querySelector("#calc-rate-out").textContent = nth;
      cCalls.setAttribute("aria-valuetext", calls + " Anrufe pro Woche");
      cValue.setAttribute("aria-valuetext", euro(value));
      cRate.setAttribute("aria-valuetext", nth + " Anruf");
      calc.querySelector("[data-calc-sum]").textContent = euro(orders * value);
      var sum = orders * value;
      calc.querySelector("[data-calc-formula]").textContent =
        calls + (calls === 1 ? " Anruf" : " Anrufe") + " × 52 Wochen ÷ 12 Monate ÷ " + rate + " × " + euro(value) +
        (Math.abs(sum - Math.round(sum)) < 0.005 ? " = " : " ≈ ") + euro(sum) +
        " (rund " + dec(orders) + (Math.abs(orders - 1) < 0.05 ? " Auftrag" : " Aufträge") + " im Monat)";
    };
    calc.addEventListener("input", update);
    update();
  }

  /* ---------- 5. Kontaktformular ---------- */
  var form = document.getElementById("kontakt-form");

  if (form) {
    var status = form.querySelector(".form-status");
    var submitBtn = form.querySelector('button[type="submit"]');
    var sendNote = form.querySelector("[data-send-note]");
    // Ohne JS sendet das Formular per mailto (action); mit JS geht es an Formspree, sobald die ID eingetragen ist
    var endpoint = form.getAttribute("data-endpoint") || "";
    var formspreeReady = endpoint.indexOf("https://formspree.io/f/") === 0 && endpoint.indexOf(FORMSPREE_PLACEHOLDER) === -1;
    var requiredFields = [].slice.call(form.querySelectorAll("[required]"));

    if (formspreeReady && sendNote) sendNote.hidden = true;

    var showStatus = function (message, isError) {
      if (!status) return;
      status.textContent = message;
      status.classList.remove("is-error", "is-success");
      if (message) status.classList.add(isError ? "is-error" : "is-success");
    };

    // Telefon (mind. 6 Ziffern) oder E-Mail (etwas@etwas.de)
    var looksLikeContact = function (value) {
      if (value.indexOf("@") !== -1) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      return value.replace(/\D/g, "").length >= 6;
    };

    var errorFor = function (field) {
      var value = field.value.trim();
      if (!value) return field.getAttribute("data-error") || "Bitte füllen Sie dieses Feld aus.";
      if (field.getAttribute("data-check") === "kontakt" && !looksLikeContact(value)) {
        return "Das sieht weder nach einer Telefonnummer noch nach einer E-Mail-Adresse aus, z.\u00a0B. 07162 123456 oder name@betrieb.de.";
      }
      return "";
    };

    var setError = function (field, message) {
      var errorId = field.id + "-error";
      var box = document.getElementById(errorId);
      var described = (field.getAttribute("aria-describedby") || "").split(" ").filter(function (id) {
        return id && id !== errorId;
      });
      if (message) {
        described.push(errorId);
        field.setAttribute("aria-invalid", "true");
      } else {
        field.removeAttribute("aria-invalid");
      }
      if (box) {
        box.textContent = message;
        box.hidden = !message;
      }
      if (described.length) field.setAttribute("aria-describedby", described.join(" "));
      else field.removeAttribute("aria-describedby");
    };

    var validate = function () {
      var firstInvalid = null;
      requiredFields.forEach(function (field) {
        var message = errorFor(field);
        setError(field, message);
        if (message && !firstInvalid) firstInvalid = field;
      });
      return firstInvalid;
    };

    // Beim Tippen nur Fehler entfernen, nie neue zeigen. Geprüft wird beim Verlassen
    requiredFields.forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true" && !errorFor(field)) setError(field, "");
      });
      field.addEventListener("blur", function () {
        if (field.getAttribute("aria-invalid") === "true") setError(field, errorFor(field));
      });
    });

    var mailBody = function () {
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (key.charAt(0) === "_" || key === "Seite" || !value) return;
        lines.push(key + ": " + value);
      });
      return lines.join("\n\n");
    };

    var buildMailto = function () {
      var subject = new FormData(form).get("_subject") || "Anfrage über filsweb.de";
      return "mailto:" + FALLBACK_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(mailBody());
    };

    // Öffnet sich kein E-Mail-Programm, geht die Anfrage trotzdem nicht verloren:
    // fertige Nachricht zum Kopieren, Adresse und Telefonnummer daneben
    var showFallback = function () {
      var old = form.querySelector(".mail-fallback");
      if (old) old.parentNode.removeChild(old);
      var box = document.createElement("div");
      box.className = "mail-fallback";
      var hint = document.createElement("p");
      var mailLink = document.createElement("a");
      mailLink.href = "mailto:" + FALLBACK_EMAIL;
      mailLink.textContent = FALLBACK_EMAIL;
      var telLink = document.createElement("a");
      telLink.href = "tel:" + PHONE.replace(/\s/g, "");
      telLink.textContent = PHONE;
      hint.appendChild(document.createTextNode("Kein E-Mail-Programm aufgegangen? Kopieren Sie den Text und schicken Sie ihn an "));
      hint.appendChild(mailLink);
      hint.appendChild(document.createTextNode(", oder rufen Sie an: "));
      hint.appendChild(telLink);
      hint.appendChild(document.createTextNode("."));
      var text = document.createElement("pre");
      text.className = "mail-text";
      text.textContent = mailBody();
      box.appendChild(hint);
      box.appendChild(text);
      if (navigator.clipboard && window.isSecureContext) {
        var copy = document.createElement("button");
        copy.type = "button";
        copy.className = "btn btn--navy mail-copy";
        copy.textContent = "Text kopieren";
        copy.addEventListener("click", function () {
          navigator.clipboard.writeText(mailBody()).then(function () {
            copy.textContent = "Kopiert";
          }, function () {
            copy.textContent = "Bitte Text markieren und kopieren";
          });
        });
        box.appendChild(copy);
      }
      var anchor = form.querySelector(".form-status");
      if (anchor) anchor.insertAdjacentElement("afterend", box);
      else form.appendChild(box);
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var firstInvalid = validate();
      if (firstInvalid) {
        showStatus("Bitte prüfen Sie die markierten Felder.", true);
        firstInvalid.focus();
        return;
      }
      showStatus("", false);

      // Formspree noch nicht eingerichtet → mailto-Fallback, ehrlich angesagt
      if (!formspreeReady) {
        window.location.href = buildMailto();
        showStatus("Ihr E-Mail-Programm sollte sich jetzt mit der fertigen Nachricht öffnen. Erst wenn Sie sie dort abschicken, ist Ihre Anfrage bei uns.", false);
        showFallback();
        var submitLabel = submitBtn.querySelector(".form-submit-label") || submitBtn;
        submitLabel.textContent = "E-Mail nochmal öffnen";
        submitBtn.classList.add("btn--navy");
        return;
      }

      submitBtn.disabled = true;
      showStatus("Wird gesendet …", false);

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          // Der Button wird zum Häkchen, danach steht die Bestätigung da
          submitBtn.classList.add("is-done");
          showStatus("", false);
          setTimeout(function () {
            var card = form.closest(".form-card") || form;
            card.innerHTML =
              '<div class="form-success" tabindex="-1">' +
              "<h3>Danke, Ihre Anfrage ist da.</h3>" +
              "<p>Wir melden uns so schnell wie möglich. Sie müssen nichts vorbereiten. " +
              'Wenn es eilt: <a href="tel:+4915120467972">' + PHONE + "</a>.</p>" +
              "</div>";
            card.setAttribute("role", "status");
            card.querySelector(".form-success").focus();
          }, reduceMotion.matches ? 0 : 900);
        })
        .catch(function () {
          submitBtn.disabled = false;
          showStatus("Das hat leider nicht geklappt. Versuchen Sie es später noch einmal oder rufen Sie an: " + PHONE + ".", true);
        });
    });
  }

  /* ---------- 6. Jahreszahl ---------- */
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });
})();
