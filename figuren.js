/* Probe Kopfszene mit gemalten Figuren, 24.12.2026: Meister, Hund und Blatt erscheinen nacheinander an ihrem Platz.
   Läuft einmal, wenn die Bühne ins Bild kommt, drei Sekunden. Fällt etwas aus, steht das fertige Bild aus figuren.css.
   Bewegt werden nur Lage und Deckkraft. Die Tiefe entsteht aus zwei Ebenen, die sich gegeneinander verschieben. */
(function () {
  var ruhe = !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !Element.prototype.animate || !("IntersectionObserver" in window);
  if (ruhe) return;
  var T = 2600, WEICH = "cubic-bezier(.4,0,.3,1)";
  var LOS = 700, DA = 1900;

  function buehne(W) {
    var K = W.querySelector(".gb-knopf"), B = W.querySelector(".gb-fig-buehne"), lauf = [], an = false;
    W.gbBereit = true;
    function q(s) { return W.querySelector(s); }
    function spur(x, punkte) {
      if (!x) return;
      var f = punkte.map(function (p) {
        var k = { offset: p[0] / T, easing: p[2] || WEICH };
        for (var n in p[1]) k[n] = p[1][n];
        return k;
      });
      if (f[0].offset > 0) { var a = {}; for (var n in f[0]) a[n] = f[0][n]; a.offset = 0; f.unshift(a); }
      var z = f[f.length - 1];
      if (z.offset < 1) { var e = {}; for (var m in z) e[m] = z[m]; e.offset = 1; f.push(e); }
      lauf.push(x.animate(f, { duration: T, fill: "both" }));
    }
    function ende() {
      lauf.forEach(function (a) { try { a.cancel(); } catch (e) {} });
      lauf = []; an = false; if (K) K.textContent = "Nochmal"; W.classList.remove("gb-wartet");
    }
    function los() {
      ende(); an = true; if (K) K.textContent = "Anhalten";
      // Ruhiger Auftritt (Kurt, 24.12.2026: die Bewegungen der Bilder wirken komisch): nichts gleitet, nichts hüpft.
      // Jede Figur erscheint an ihrem Platz, mit einem kleinen Schritt aus ihrer Richtung.
      spur(q(".gb-fig-meister"), [[0, { opacity: 0, transform: "translateX(3%)" }, "ease-out"], [500, { opacity: 1, transform: "none" }], [DA, { opacity: 1, transform: "none" }, "linear"], [DA + 120, { opacity: 0, transform: "none" }]]);
      spur(q(".gb-hund-satz"), [[0, { opacity: 0, transform: "translateY(8px)" }], [300, { opacity: 0, transform: "translateY(8px)" }, "ease-out"], [600, { opacity: 1, transform: "none" }]]);
      // Der Hund kommt mit dem Blatt an
      spur(q(".gb-fig-hund"), [[0, { opacity: 0, transform: "translateX(-5%)" }], [LOS, { opacity: 0, transform: "translateX(-5%)" }, "ease-out"],
        [LOS + 450, { opacity: 1, transform: "none" }], [DA, { opacity: 1, transform: "none" }, "linear"], [DA + 120, { opacity: 0, transform: "none" }]]);
      // Angekommen: der Hund steht ohne Blatt, das Blatt ist übergeben
      spur(q(".gb-fig-stand"), [[0, { opacity: 0 }], [DA, { opacity: 0 }, "linear"], [DA + 120, { opacity: 1 }]]);
      // Der Meister hält das fertige Blatt in der Hand
      spur(q(".gb-fig-meister2"), [[0, { opacity: 0 }], [DA, { opacity: 0 }, "linear"], [DA + 120, { opacity: 1 }]]);
      // Die Schatten kommen mit ihrer Figur
      spur(q(".gb-fs-meister"), [[0, { opacity: 0 }, "ease-out"], [500, { opacity: .13 }]]);
      spur(q(".gb-fs-hund"), [[0, { opacity: 0 }], [LOS, { opacity: 0 }, "ease-out"], [LOS + 450, { opacity: .13 }]]);
      if (lauf[0]) lauf[0].onfinish = function () { if (an) ende(); };
    }
    if (K) { K.hidden = false; K.addEventListener("click", function () { an ? ende() : los(); }); }
    var war = false;
    new IntersectionObserver(function (e) {
      if (!war && e[0].intersectionRatio >= .6) { war = true; los(); }
      else if (!e[0].isIntersecting && an) ende();
    }, { threshold: [0, .6] }).observe(B);

    // Tiefe: vorn bewegt sich mehr als hinten, mit dem Zeiger und beim Scrollen
    var hinten = q(".gb-fig-hinten"), vorn = q(".gb-fig-vorn"), zx = 0, sy = 0, wartet = false;
    function setzen() {
      wartet = false;
      hinten.style.transform = "translate(" + (zx * -2).toFixed(1) + "px,0)";
      vorn.style.transform = "translate(" + (zx * -6).toFixed(1) + "px," + (sy * -3).toFixed(1) + "px)";
    }
    function bitte() { if (!wartet) { wartet = true; requestAnimationFrame(setzen); } }
    if (matchMedia("(hover: hover)").matches) window.addEventListener("pointermove", function (e) {
      zx = Math.max(-1, Math.min(1, (e.clientX / innerWidth - .5) * 2)); bitte();
    }, { passive: true });
    window.addEventListener("scroll", function () {
      var r = B.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      sy = Math.max(-1, Math.min(1, ((r.top + r.height / 2) / innerHeight - .5) * -2)); bitte();
    }, { passive: true });
  }
  [].forEach.call(document.querySelectorAll("[data-gb-fig]"), function (w) { try { buehne(w); } catch (e) { w.classList.remove("gb-wartet"); } });
  // Haltungswechsel: einmal, wenn die Szene im Bild ist. Anfang steht, nach gut einer Sekunde wechselt sie ins Ende.
  function tausch(W) {
    W.gbBereit = true;
    var B = W.querySelector(".gb-tausch-buehne"), war = false;
    new IntersectionObserver(function (e) {
      if (war || e[0].intersectionRatio < .5) return;
      war = true;
      var f = { duration: 140, delay: 1100, fill: "both", easing: "linear" };
      [].forEach.call(W.querySelectorAll(".gb-t1"), function (x) { x.animate([{ opacity: 1 }, { opacity: 0 }], f); });
      var l = null;
      [].forEach.call(W.querySelectorAll(".gb-t2"), function (x) { l = x.animate([{ opacity: 0 }, { opacity: 1 }], f); });
      if (l) l.onfinish = function () { W.classList.remove("gb-wartet"); };
    }, { threshold: [0, .5] }).observe(B);
  }
  [].forEach.call(document.querySelectorAll("[data-gb-tausch]"), function (w) { try { tausch(w); } catch (e) { w.classList.remove("gb-wartet"); } });
})();

/* Tiefe, Entwurf 24.12.2026: schaltet nur dazu. Fällt dieser Teil aus, steht alles im fertigen Zustand aus figuren-kurz.css. */
(function () {
  var ruhe = !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IO = "IntersectionObserver" in window;
  function sicher(f) { try { f(); } catch (e) {} }
  // Tafeln und Karten richten sich auf, wenn sie ins Bild kommen
  sicher(function () {
    var A = [].slice.call(document.querySelectorAll(".e-schritte.tiefe,.gb-kurz.tiefe"));
    if (!A.length || !IO || ruhe) return;
    document.documentElement.classList.add("tiefe-js");
    A.forEach(function (E) {
      new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { E.classList.add("da"); o.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" }).observe(E);
    });
    // Sicherung: nach drei Sekunden steht alles, was schon im Bild sein müsste
    setTimeout(function () { A.forEach(function (E) { if (E.getBoundingClientRect().top < innerHeight) E.classList.add("da"); }); }, 3000);
    // Sprung per Anker oder Suche im Text: nichts bleibt unsichtbar
    window.addEventListener("hashchange", function () { A.forEach(function (E) { E.classList.add("da"); }); });
  });
  // Das Gerät dreht sich bei der Wahl einer Aufgabe einmal mit
  sicher(function () {
    var W = document.getElementById("aufg-wahl"), G = document.querySelector("#aufg-szene .tiefe-geraet");
    if (!W || !G || ruhe) return;
    W.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest("button")) return;
      G.classList.remove("schwung"); void G.offsetWidth; G.classList.add("schwung");
    });
    G.addEventListener("animationend", function () { G.classList.remove("schwung"); });
  });
})();
