/* Bauteil Hund, 22.12.2026: der Hund holt das richtige Blatt und legt es fertig hin.
   Läuft einmal, wenn die Bühne ins Bild kommt, rund sechs Sekunden. Fällt etwas aus, steht das fertige Bild aus hund.css.
   Alle Spuren laufen auf derselben Uhr (Web Animations), bewegt werden nur Lage und Deckkraft, dazu der Strich des Hakens. */
(function () {
  var ruhe = !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !Element.prototype.animate || !("IntersectionObserver" in window);
  if (ruhe) return;
  var T = 6000, WEICH = "cubic-bezier(.4,0,.3,1)";
  // Zeiten in Millisekunden
  var LOS1 = 1250, DA1 = 1900, GRIFF = 2200, LOS2 = 2750, DA2 = 4100, AB = 4450, HOCH = 4750, HAKEN = 5200;
  var X0 = 108, X1 = 160, X2 = 378, BODEN = 205;

  function buehne(W) {
    var K = W.querySelector(".gb-knopf"), lauf = [], an = false;
    W.gbBereit = true; // das Skript im HTML gibt den Startzustand sonst nach 3 Sekunden auf
    function q(s) { return W.querySelector(s); }
    function alle(s) { return [].slice.call(W.querySelectorAll(s)); }
    // punkte: [Zeit, Werte, Übergang bis zum nächsten Punkt]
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
    function dreh(g) { return { transform: "rotate(" + g + "deg)" }; }
    // Trab: Ausschlag hin und her zwischen von und bis, beginnt und endet in der Mitte
    function trab(von, bis, halbe, wert) {
      var p = [[von, wert(0), "ease-out"]], d = (bis - von) / halbe;
      for (var i = 0; i < halbe; i++) p.push([von + d * (i + .5), wert(i % 2 ? -1 : 1), i === halbe - 1 ? "ease-in" : "ease-in-out"]);
      p.push([bis, wert(0)]);
      return p;
    }
    function bein(s, r) {
      var w = function (v) { return dreh(v * r * 22); };
      alle(s).forEach(function (b) { spur(b, trab(LOS1, DA1, 3, w).concat(trab(LOS2, DA2, 6, w))); });
    }
    function ende() {
      lauf.forEach(function (a) { try { a.cancel(); } catch (e) {} });
      lauf = []; an = false; K.textContent = "Nochmal"; W.classList.remove("gb-wartet");
    }
    function los() {
      ende(); an = true; K.textContent = "Anhalten";
      var ort = function (x) { return { transform: "translate(" + x + "px," + BODEN + "px)" }; };
      spur(q(".gb-hund-tier"), [[0, ort(X0)], [LOS1, ort(X0), "cubic-bezier(.35,0,.5,1)"], [DA1, ort(X1)], [LOS2, ort(X1), "cubic-bezier(.3,0,.45,1)"], [DA2, ort(X2)]]);
      bein(".gb-b1", 1); bein(".gb-b2", -1);
      var huepf = function (v) { return { transform: "translateY(" + (v ? -3 : 0) + "px)" }; };
      alle(".gb-hund-ober").forEach(function (o) { spur(o, trab(LOS1, DA1, 6, huepf).concat(trab(LOS2, DA2, 12, huepf))); });
      var kopf = [[0, dreh(-8)], [650, dreh(6)], [1000, dreh(-12)], [LOS1, dreh(-4)], [DA1 - 100, dreh(0)], [GRIFF, dreh(36)], [GRIFF + 120, dreh(36)],
        [LOS2 - 100, dreh(-6)], [DA2 - 50, dreh(-4)], [AB - 80, dreh(30)], [AB + 60, dreh(30)], [HOCH + 150, dreh(-8)], [HAKEN + 300, dreh(0)]];
      alle(".gb-hund-kopf").forEach(function (k) { spur(k, kopf); });
      spur(q(".gb-hund-ohr"), [[0, dreh(0)], [900, dreh(0)], [1050, dreh(22)], [LOS1, dreh(6)], [DA1, dreh(14)], [GRIFF, dreh(-10)], [GRIFF + 250, dreh(18)],
        [LOS2, dreh(4)], [LOS2 + 300, dreh(16)], [DA2, dreh(12)], [AB, dreh(-6)], [HOCH + 200, dreh(14)], [HAKEN + 350, dreh(0)]]);
      var wedeln = trab(0, LOS1 - 50, 6, function (v) { return dreh(v * 9); })
        .concat([[LOS1 + 200, dreh(14)], [DA1, dreh(8)], [LOS2, dreh(0)], [LOS2 + 250, dreh(14)], [DA2, dreh(10)], [AB, dreh(0)]])
        .concat(trab(HOCH, T - 150, 8, function (v) { return dreh(v * 16); }));
      alle(".gb-hund-rute").forEach(function (r) { spur(r, wedeln); });
      // Das Blatt: fällt in die Ablage, wandert ins Maul, liegt auf dem Tisch, richtet sich auf
      spur(q(".gb-hund-b1"), [[0, { opacity: 0, transform: "translateY(-130px) rotate(-9deg)" }, "linear"], [100, { opacity: 1, transform: "translateY(-120px) rotate(-9deg)" }, "cubic-bezier(.5,0,.4,1)"],
        [750, { opacity: 1, transform: "none" }], [GRIFF - 20, { opacity: 1, transform: "none" }, "linear"], [GRIFF + 60, { opacity: 0, transform: "translateY(-8px)" }]]);
      spur(q(".gb-hund-b2"), [[0, { opacity: 0 }], [GRIFF - 20, { opacity: 0 }, "linear"], [GRIFF + 60, { opacity: 1 }], [AB - 20, { opacity: 1 }, "linear"], [AB + 40, { opacity: 0 }]]);
      spur(q(".gb-hund-fertig svg"), [[0, { opacity: 0, transform: "translateX(-55%) rotateX(82deg)" }], [AB - 20, { opacity: 0, transform: "translateX(-55%) rotateX(82deg)" }, "linear"],
        [AB + 40, { opacity: 1, transform: "translateX(-50%) rotateX(82deg)" }, "ease-out"], [HOCH, { opacity: 1, transform: "translateX(0) rotateX(82deg)" }, "cubic-bezier(.3,1.5,.5,1)"],
        [HAKEN, { opacity: 1, transform: "rotateX(8deg)" }]]);
      spur(q(".gb-hund-haken"), [[0, { strokeDashoffset: 1 }], [HAKEN - 50, { strokeDashoffset: 1 }, "ease-in-out"], [HAKEN + 330, { strokeDashoffset: 0 }]]);
      spur(q(".gb-hund-brief"), [[0, { opacity: 0, transform: "translateY(8px)" }], [HAKEN + 250, { opacity: 0, transform: "translateY(8px)" }, "ease-out"], [HAKEN + 550, { opacity: 1, transform: "none" }]]);
      spur(q(".gb-hund-auge"), [[0, { transform: "none" }], [HAKEN + 380, { transform: "none" }, "linear"], [HAKEN + 450, { transform: "translateY(-32.5px) scaleY(.12)" }, "linear"], [HAKEN + 540, { transform: "none" }]]);
      // Der Satz und die drei Schritte
      spur(q(".gb-hund-satz"), [[0, { opacity: 0, transform: "translateY(8px)" }], [820, { opacity: 0, transform: "translateY(8px)" }, "ease-out"], [1120, { opacity: 1, transform: "none" }]]);
      [100, DA1, AB].forEach(function (t, i) {
        spur(W.querySelectorAll(".gb-hund-schritte li")[i], [[0, { opacity: .3 }], [t, { opacity: .3 }, "ease-out"], [t + 300, { opacity: 1 }]]);
      });
      var letzte = lauf[0];
      if (letzte) letzte.onfinish = function () { if (an) ende(); };
    }
    K.hidden = false;
    K.addEventListener("click", function () { an ? ende() : los(); });
    var war = false;
    new IntersectionObserver(function (e) {
      if (!war && e[0].intersectionRatio >= .6) { war = true; los(); }
      else if (!e[0].isIntersecting && an) ende(); // außerhalb des Bildes steht die Szene still
    }, { threshold: [0, .6] }).observe(W.querySelector(".gb-hund-buehne"));
  }
  [].forEach.call(document.querySelectorAll("[data-gb-hund]"), function (w) { try { buehne(w); } catch (e) { w.classList.remove("gb-wartet"); } });
})();
