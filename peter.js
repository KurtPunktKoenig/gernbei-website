/* Bauteil Peter, 22.12.2026: erst das Bild ohne Gedächtnis, dann das Bild mit. In beiden geht Peter durch die Tür.
   Läuft einmal, wenn die Bilder im Blick sind, rund sieben Sekunden. Fällt etwas aus, steht das fertige Bild aus peter.css.
   Alle Spuren laufen auf derselben Uhr (Web Animations), bewegt werden nur Lage und Deckkraft, dazu der Strich des Hakens. */
(function () {
  if (!window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !Element.prototype.animate || !("IntersectionObserver" in window)) return;
  var T = 6900, WEICH = "cubic-bezier(.4,0,.3,1)";

  function buehne(W) {
    var K = W.querySelector(".gb-knopf"), lauf = [], an = false, war = false;
    W.gbBereit = true; // das Skript im HTML gibt den Startzustand sonst nach 3 Sekunden auf
    // punkte: [Zeit in ms, Werte, Übergang bis zum nächsten Punkt]
    function spur(s, punkte) {
      var f = punkte.map(function (p) {
        var k = { offset: p[0] / T, easing: p[2] || WEICH };
        for (var n in p[1]) k[n] = p[1][n];
        return k;
      });
      if (f[0].offset > 0) { var a = {}; for (var n in f[0]) a[n] = f[0][n]; a.offset = 0; f.unshift(a); }
      var z = f[f.length - 1];
      if (z.offset < 1) { var e = {}; for (var m in z) e[m] = z[m]; e.offset = 1; f.push(e); }
      [].forEach.call(W.querySelectorAll(s), function (x) { lauf.push(x.animate(f, { duration: T, fill: "both" })); });
    }
    function ende() {
      lauf.forEach(function (a) { try { a.cancel(); } catch (e) {} });
      lauf = []; an = false; K.textContent = "Nochmal"; W.classList.remove("gb-wartet");
    }
    function dreh(g) { return { transform: "rotate(" + g + "deg)" }; }
    function ort(x, y, s) { return { transform: "translate(" + x + "px," + y + "px) scale(" + s + ")" }; }
    function sicht(o, t) { return { opacity: o, transform: t || "none" }; }
    // erscheint zur Zeit t
    function ein(s, t, von, d) { spur(s, [[0, sicht(0, von)], [t, sicht(0, von), "ease-out"], [t + (d || 300), sicht(1)]]); }
    // Ausschlag hin und her zwischen von und bis, beginnt und endet in der Mitte
    function trab(von, bis, halbe, wert) {
      var p = [[von, wert(0), "ease-out"]], d = (bis - von) / halbe;
      for (var i = 0; i < halbe; i++) p.push([von + d * (i + .5), wert(i % 2 ? -1 : 1), i === halbe - 1 ? "ease-in" : "ease-in-out"]);
      p.push([bis, wert(0)]);
      return p;
    }
    // Peter geht von seinem Platz durch die Tür, die kurz vorher aufschwingt
    function gang(p, t0, t1) {
      spur(p + " .gb-p-blatt", [[0, { transform: "none" }], [t0 - 350, { transform: "none" }, "cubic-bezier(.3,0,.3,1)"], [t0 + 250, { transform: "rotateY(74deg)" }]]);
      spur(p + " .gb-p-peter", [[0, ort(196, 180, 1)], [t0, ort(196, 180, 1), "cubic-bezier(.4,0,.6,1)"], [t1, ort(281, 177, .72)]]);
      spur(p + " .gb-b1", trab(t0, t1, 6, function (v) { return dreh(v * 20); }));
      spur(p + " .gb-b2", trab(t0, t1, 6, function (v) { return dreh(v * -20); }));
    }
    function los() {
      ende(); an = true; K.textContent = "Anhalten";
      var A = ".gb-p-a", B = ".gb-p-b";
      ein(".gb-peter-satz", 100, "translateY(8px)");
      // Alle fragen Peter
      spur(".gb-p-q1", [[0, sicht(0, "scale(.6)")], [350, sicht(0, "scale(.6)"), "cubic-bezier(.3,1.5,.5,1)"], [600, sicht(1)], [1500, sicht(1), "linear"], [1750, sicht(0)]]);
      spur(A + " .gb-p-q2", [[0, sicht(0, "scale(.6)")], [650, sicht(0, "scale(.6)"), "cubic-bezier(.3,1.5,.5,1)"], [900, sicht(1)], [2950, sicht(1), "ease-out"], [3100, sicht(1, "scale(1.25)"), "ease-in-out"], [3350, sicht(1)]]);
      spur(B + " .gb-p-q2", [[0, sicht(0, "scale(.6)")], [650, sicht(0, "scale(.6)"), "cubic-bezier(.3,1.5,.5,1)"], [900, sicht(1)], [6000, sicht(1), "linear"], [6100, sicht(0)]]);
      // Bild eins: Peter geht, das Regal bleibt leer, die Frage bleibt stehen
      gang(A, 1500, 2950);
      spur(A + ">p", [[0, { opacity: .3 }], [2950, { opacity: .3 }, "ease-out"], [3250, { opacity: 1 }]]);
      // Bild zwei: erst wandert sein Wissen ins Regal, dann geht er
      [0, 1, 2].forEach(function (i) {
        var t = 3350 + i * 280, y = -41 - i * 39, von = "translate(133px," + y + "px)";
        spur(B + " .gb-p-f" + (i + 1), [[0, sicht(0, von)], [t, sicht(0, von), "linear"], [t + 80, sicht(1, von), "cubic-bezier(.4,0,.8,.6)"],
          [t + 380, sicht(1, "translate(70px," + (y - 22) + "px)"), "cubic-bezier(.2,.4,.5,1)"], [t + 700, sicht(1), "linear"], [t + 800, sicht(0)]]);
        ein(B + " .gb-p-r" + (i + 1), t + 680, "translateY(-5px)", 220);
      });
      gang(B, 4700, 6000);
      ein(B + " .gb-p-ja", 6000, "scale(.6)", 200);
      spur(".gb-p-haken", [[0, { strokeDashoffset: 1 }], [6150, { strokeDashoffset: 1 }, "ease-in-out"], [6480, { strokeDashoffset: 0 }]]);
      spur(B + ">p", [[0, { opacity: .3 }], [6100, { opacity: .3 }, "ease-out"], [6400, { opacity: 1 }]]);
      // Der Hund schaut den Blättern nach und wedelt
      spur(".gb-hund-kopf", [[0, dreh(0)], [3300, dreh(0)], [3700, dreh(-16)], [4300, dreh(-10)], [4800, dreh(0)], [6100, dreh(0)], [6350, dreh(-8)], [6700, dreh(0)]]);
      spur(".gb-hund-ohr", [[0, dreh(0)], [3300, dreh(0)], [3550, dreh(20)], [4400, dreh(8)], [4900, dreh(0)], [6100, dreh(0)], [6300, dreh(16)], [6700, dreh(0)]]);
      spur(".gb-hund-rute", trab(3300, 4700, 8, function (v) { return dreh(v * 14); }).concat(trab(6000, T - 100, 6, function (v) { return dreh(v * 14); })));
      if (lauf[0]) lauf[0].onfinish = function () { if (an) ende(); };
    }
    K.hidden = false;
    K.addEventListener("click", function () { an ? ende() : los(); });
    new IntersectionObserver(function (e) {
      var x = e[e.length - 1];
      if (!war && x.intersectionRatio >= .6) { war = true; los(); }
      else if (!x.isIntersecting && an) ende(); // außerhalb des Bildes steht die Szene still
    }, { threshold: [0, .6] }).observe(W.querySelector(".gb-peter-paar"));
  }
  [].forEach.call(document.querySelectorAll("[data-gb-peter]"), function (w) { try { buehne(w); } catch (e) { w.classList.remove("gb-wartet"); } });
})();
