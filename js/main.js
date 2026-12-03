/* Filsweb – main.js
   1. Konfiguration (Formular)
   2. Header-Zustand, Navigation (mobil), aktiver Abschnitt, Anruf-Button
   3. Hero-Abbildung: einmalige Sequenz
   4. Beispielgespräch: Reiter, Abspielen/Pause, Alles zeigen
   5. Kontaktformular (Formspree, sonst mailto-Fallback)
   6. Jahreszahl im Footer
*/

(function () {
  "use strict";

  /* ---------- 1. Konfiguration ----------
     FALLBACK_EMAIL: Solange die Formspree-ID im HTML noch "DEIN_FORMULAR_ID"
     ist, öffnet das Formular das E-Mail-Programm des Besuchers mit fertig
     ausgefüllter Nachricht an diese Adresse. Details in der README.md. */
  var FALLBACK_EMAIL = "info@markoraffaele.com";
  var FORMSPREE_PLACEHOLDER = "DEIN_FORMULAR_ID";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 2. Header und Navigation ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Erst nach dem ersten Bild prüfen: scrollY beim Start zu lesen erzwingt ein zusätzliches Layout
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

    // Escape schließt und setzt den Fokus zurück auf den Menü-Knopf
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Klick auf einen Link oder außerhalb des Headers schließt das Menü
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("pointerdown", function (e) {
      if (isOpen() && header && !header.contains(e.target)) setOpen(false);
    });

    // Wechsel auf Desktop-Breite: Menü-Zustand zurücksetzen
    var desktop = window.matchMedia("(min-width: 64rem)");
    var onDesktop = function () {
      if (desktop.matches) setOpen(false);
    };
    if (desktop.addEventListener) desktop.addEventListener("change", onDesktop);
  }

  // Aktiver Abschnitt: Der Menüpunkt des Abschnitts, der gerade auf 40 % der
  // Fensterhöhe liegt, bekommt aria-current. Ein Abschnitt ohne eigenen
  // Menüpunkt kann mit data-nav auf einen anderen zeigen.
  var navLinks = nav ? [].slice.call(nav.querySelectorAll('.nav-list a[href^="#"]')) : [];

  if (navLinks.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var href = "#" + (entry.target.getAttribute("data-nav") || entry.target.id);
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

  // Anruf-Button (Handy): steht nur, wo unter ihm kein Abschnitt mit
  // data-hide-fab liegt (Hero, Kontaktbereich, Footer). Beobachtet wird dafür
  // das untere Fünftel des Fensters, in dem der Button sitzt.
  var fab = document.querySelector(".call-fab");

  if (fab) {
    var fabZones = document.querySelectorAll("[data-hide-fab]");
    if ("IntersectionObserver" in window && fabZones.length) {
      var under = [];
      var fabSpy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var i = under.indexOf(entry.target);
          if (entry.isIntersecting && i < 0) under.push(entry.target);
          else if (!entry.isIntersecting && i > -1) under.splice(i, 1);
        });
        fab.classList.toggle("is-shown", under.length === 0);
      }, { rootMargin: "-80% 0px 0px 0px" });
      fabZones.forEach(function (zone) {
        fabSpy.observe(zone);
      });
    } else {
      fab.classList.add("is-shown");
    }
  }

  /* ---------- 3. Hero-Abbildung ----------
     Läuft einmal, sobald die Abbildung zu einem Drittel sichtbar ist.
     Bei reduzierter Bewegung steht sofort der Endzustand da. */
  var heroFigure = document.querySelector(".hero-figure");

  if (heroFigure) {
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      heroFigure.classList.add("is-done");
    } else {
      var heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            heroFigure.classList.add("is-playing");
            heroObserver.disconnect();
          }
        });
      }, { threshold: 0.3 });
      heroObserver.observe(heroFigure);
    }
  }

  /* ---------- 4. Beispielgespräch (Demo-Stufe A) ----------
     Zeilen erscheinen nacheinander, die Notiz füllt sich, sobald eine Zeile
     „ausgesprochen" ist. Startet einmal von selbst, wenn das Gespräch ins Bild
     kommt. Pause, Weiter, Alles zeigen und Reiter (Pfeiltasten) sind bedienbar.
     Die erste Zeile steht schon vorher da (CSS). Der ganze Text steht immer
     im HTML, Screenreader lesen ihn vollständig. */
  var demo = document.querySelector("[data-demo]");

  if (demo) {
    var tabs = [].slice.call(demo.querySelectorAll('[role="tab"]'));
    var panels = [].slice.call(demo.querySelectorAll('[role="tabpanel"]'));
    var playBtn = demo.querySelector(".demo-play");
    var playLabel = demo.querySelector(".demo-play-label");
    var allBtn = demo.querySelector(".demo-all");
    var current = 0;
    var step = 0;
    var timer = null;
    var state = "idle"; // idle | playing | paused | done | static
    var resumeOnShow = false;
    var labels = { idle: "Abspielen", playing: "Pause", paused: "Weiter", done: "Nochmal abspielen", "static": "Abspielen" };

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
      playBtn.classList.toggle("is-playing", state === "playing");
      // „Alles zeigen" ruht, solange ohnehin das ganze Gespräch dasteht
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
      [].slice.call(panel.querySelectorAll(".is-shown, .is-active, .is-filled, .is-checked")).forEach(function (el) {
        el.classList.remove("is-shown", "is-active", "is-filled", "is-checked");
      });
      panel.classList.remove("is-complete");
      void panel.offsetWidth; // Zustand ohne Übergang übernehmen
      panel.classList.remove("is-resetting");
      step = 0;
    };

    var showAll = function (panel) {
      linesOf(panel).forEach(function (line) {
        line.classList.remove("is-active");
        line.classList.add("is-shown");
        fill(panel, line);
      });
      panel.classList.add("is-complete");
    };

    var duration = function (line) {
      var chars = line.textContent.length;
      return Math.min(4600, Math.max(1500, 700 + chars * 38));
    };

    var advance = function () {
      var panel = panels[current];
      var lines = linesOf(panel);
      if (step > 0) {
        lines[step - 1].classList.remove("is-active");
        fill(panel, lines[step - 1]);
      }
      if (step >= lines.length) {
        removeTalk();
        panel.classList.add("is-complete");
        setState("done");
        return;
      }
      var line = lines[step];
      step += 1;
      line.classList.add("is-shown", "is-active");
      line.querySelector(".who").appendChild(talk);
      timer = setTimeout(advance, duration(line));
    };

    var play = function () {
      if (state === "done" || state === "static") reset(panels[current]);
      setState("playing");
      advance();
    };

    var pause = function () {
      clearTimeout(timer);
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

    var select = function (index, focusTab) {
      clearTimeout(timer);
      reset(panels[current]);
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        panels[i].classList.toggle("is-inactive", !on);
      });
      current = index;
      if (focusTab) tabs[index].focus();
      if (reduceMotion.matches) {
        showAll(panels[current]);
        setState("static");
      } else {
        reset(panels[current]);
        setState("idle");
        play();
      }
    };

    // Ausgangszustand
    demo.classList.add("is-ready");
    panels.forEach(function (panel, i) {
      panel.classList.toggle("is-inactive", i !== 0);
    });

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      showAll(panels[0]);
      setState("static");
    } else {
      setState("idle");
      // Startet, sobald das Gespräch das untere Drittel des Fensters verlassen hat.
      // Bewusst kein Schwellenwert in Prozent der Höhe: auf kleinen Bildschirmen
      // ist das Gespräch höher als das Fenster.
      var demoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (state === "idle") play();
          demoObserver.disconnect();
        });
      }, { rootMargin: "0px 0px -30% 0px" });
      demoObserver.observe(demo.querySelector(".demo-panels"));
    }

    playBtn.addEventListener("click", function () {
      if (state === "playing") pause();
      else if (state === "paused") resume();
      else play();
    });

    // Ganzes Gespräch sofort zeigen, zum Lesen im eigenen Tempo.
    // „Abspielen" startet danach wieder von vorn.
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
      });
    });

    // Im Hintergrund-Tab anhalten, beim Zurückkommen weiterlaufen lassen
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && state === "playing") {
        pause();
        resumeOnShow = true;
      } else if (!document.hidden && resumeOnShow) {
        resumeOnShow = false;
        resume();
      }
    });
  }

  /* ---------- 5. Kontaktformular ---------- */
  var form = document.getElementById("kontakt-form");

  if (form) {
    var status = form.querySelector(".form-status");
    var submitBtn = form.querySelector('button[type="submit"]');
    var sendNote = form.querySelector("[data-send-note]");
    var formspreeReady = form.action.indexOf(FORMSPREE_PLACEHOLDER) === -1;
    var requiredFields = [].slice.call(form.querySelectorAll("[required]"));

    // Der Hinweis „E-Mail-Programm öffnet sich" gilt nur, solange Formspree fehlt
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
        return "Das sieht weder nach einer Telefonnummer noch nach einer E-Mail-Adresse aus. Bitte prüfen Sie Ihre Angabe.";
      }
      return "";
    };

    // Fehlertext unter dem Feld zeigen und per aria-describedby mit dem Feld verbinden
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

    // Beim Tippen nur Fehler entfernen, nie neue zeigen. Geprüft wird beim Verlassen des Feldes
    requiredFields.forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true" && !errorFor(field)) setError(field, "");
      });
      field.addEventListener("blur", function () {
        if (field.getAttribute("aria-invalid") === "true") setError(field, errorFor(field));
      });
    });

    var buildMailto = function () {
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (key.charAt(0) === "_" || key === "Seite" || !value) return;
        lines.push(key + ": " + value);
      });
      var subject = data.get("_subject") || "Anfrage über filsweb.de";
      return (
        "mailto:" + FALLBACK_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n\n"))
      );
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

      // Formspree noch nicht eingerichtet → mailto-Fallback oder Hinweis
      if (!formspreeReady) {
        if (FALLBACK_EMAIL) {
          window.location.href = buildMailto();
          showStatus("Ihr E-Mail-Programm sollte sich jetzt mit der fertigen Nachricht öffnen. Schicken Sie sie dort ab. Falls sich nichts tut, schreiben Sie uns direkt an " + FALLBACK_EMAIL + ".", false);
        } else {
          showStatus("Das Formular ist noch nicht freigeschaltet. Rufen Sie uns gern direkt an: +49 151 20467972.", true);
        }
        return;
      }

      // Formspree-Versand ohne Seitenwechsel
      if (submitBtn) submitBtn.disabled = true;
      showStatus("Wird gesendet …", false);

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          var card = form.closest(".form-card") || form;
          card.innerHTML =
            '<div class="form-success">' +
            "<h3>Danke für Ihre Anfrage!</h3>" +
            "<p>Ihre Nachricht ist angekommen. Wir melden uns so schnell wie möglich bei Ihnen – in dringenden Fällen erreichen Sie uns unter " +
            '<a href="tel:+4915120467972">+49 151 20467972</a>.</p>' +
            "</div>";
          card.setAttribute("role", "status");
        })
        .catch(function () {
          if (submitBtn) submitBtn.disabled = false;
          showStatus("Das hat leider nicht geklappt. Versuchen Sie es später noch einmal – oder rufen Sie uns an: +49 151 20467972.", true);
        });
    });
  }

  /* ---------- 6. Jahreszahl ---------- */
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });
})();
