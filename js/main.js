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
    var labels = { idle: "Gespräch starten", ringing: "Pause", playing: "Pause", paused: "Weiter", done: "Nochmal abspielen", "static": "Gespräch starten" };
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

    var select = function (index, focusTab) {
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
      if (reduceMotion.matches) {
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

    if (reduceMotion.matches || !hasIO) {
      showAll(panels[0]);
      setState("static");
    } else {
      setState("idle");
      // Startet, sobald das Gespräch das untere Drittel des Fensters verlassen hat
      var demoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (state === "idle") play(false);
          demoObserver.disconnect();
        });
      }, { rootMargin: "0px 0px -30% 0px" });
      demoObserver.observe(demo.querySelector(".demo-panels"));
    }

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
      if (document.hidden && (state === "playing" || state === "ringing")) {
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

    var buildMailto = function () {
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (value, key) {
        if (key.charAt(0) === "_" || key === "Seite" || !value) return;
        lines.push(key + ": " + value);
      });
      var subject = data.get("_subject") || "Anfrage über filsweb.de";
      return "mailto:" + FALLBACK_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n\n"));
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
        showStatus("Ihr E-Mail-Programm sollte sich jetzt mit der fertigen Nachricht öffnen. Schicken Sie sie dort ab. Falls sich nichts tut, schreiben Sie uns an " + FALLBACK_EMAIL + " oder rufen Sie an: " + PHONE + ".", false);
        return;
      }

      submitBtn.disabled = true;
      showStatus("Wird gesendet …", false);

      fetch(form.action, {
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
