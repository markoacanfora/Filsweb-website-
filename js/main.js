/* Filsweb – main.js
   1. Konfiguration (Formular)
   2. Header-Zustand und Navigation (mobil)
   3. Hero-Abbildung: einmalige Sequenz
   4. Kontaktformular (Formspree, sonst mailto-Fallback)
   5. Jahreszahl im Footer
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
    onScroll();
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

  /* ---------- 4. Kontaktformular ---------- */
  var form = document.getElementById("kontakt-form");

  if (form) {
    var status = form.querySelector(".form-status");
    var submitBtn = form.querySelector('button[type="submit"]');
    var formspreeReady = form.action.indexOf(FORMSPREE_PLACEHOLDER) === -1;

    var showStatus = function (message, isError) {
      if (!status) return;
      status.textContent = message;
      status.classList.remove("is-error", "is-success");
      status.classList.add(isError ? "is-error" : "is-success");
    };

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

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Formspree noch nicht eingerichtet → mailto-Fallback oder Hinweis
      if (!formspreeReady) {
        if (FALLBACK_EMAIL) {
          window.location.href = buildMailto();
          showStatus("Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Einfach absenden.", false);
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

  /* ---------- 5. Jahreszahl ---------- */
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });
})();
