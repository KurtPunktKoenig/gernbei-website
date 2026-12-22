/* Bauteil Anruf-Ablauf, 22.12.2026: die vier Schritte eines Anrufs laufen einmal nacheinander ab, rund sieben Sekunden.
   Fällt etwas aus, steht das fertige Bild aus anruf-ablauf.css. Alle Spuren laufen auf derselben Uhr (Web Animations),
   bewegt werden nur Lage und Deckkraft, dazu der Strich von Haken und Pfeil. */
(function () {
  if (!window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !Element.prototype.animate || !("IntersectionObserver" in window)) return;
  var T = 7000, WEICH = "cubic-bezier(.4,0,.3,1)", FEDER = "cubic-bezier(.3,1.5,.5,1)";
  var AB = "translate(-24px,-26px) rotate(-20deg)"; // der abgenommene Hörer, wie in anruf-ablauf.css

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
    function sicht(o, t) { return { opacity: o, transform: t || "none" }; }
    function ein(s, t, von, d, wie) { spur(s, [[0, sicht(0, von)], [t, sicht(0, von), wie || "ease-out"], [t + (d || 300), sicht(1)]]); }
    function strich(s, t, d) { spur(s, [[0, { strokeDashoffset: 1 }], [t, { strokeDashoffset: 1 }, "ease-in-out"], [t + d, { strokeDashoffset: 0 }]]); }
    function hoerer(s, t) { spur(s + " .gb-ruf-hoerer", [[0, { transform: "none" }], [t, { transform: "none" }, FEDER], [t + 380, { transform: AB }]]); }
    // ein Schritt wird hell, wenn er an der Reihe ist
    function dran(s, t) { spur(s + " .gb-ruf-bild," + s + " .gb-ruf-nr", [[0, { opacity: .3 }], [t, { opacity: .3 }, "ease-out"], [t + 250, { opacity: 1 }]]); }
    function los() {
      ende(); an = true; K.textContent = "Anhalten";
      // 1 Es klingelt, er nimmt ab und sagt, dass er eine KI ist
      spur(".gb-ruf-kling", [[0, sicht(1)], [130, sicht(1, "rotate(2.5deg)"), "linear"], [260, sicht(.2, "rotate(-2.5deg)"), "linear"], [420, sicht(1, "rotate(2.5deg)"), "linear"],
        [560, sicht(.2, "rotate(-2.5deg)"), "linear"], [720, sicht(1, "rotate(2.5deg)"), "linear"], [900, sicht(1), "linear"], [1050, sicht(0)]]);
      spur(".gb-ruf-s1 .gb-ruf-hoerer", [[0, { transform: "none" }], [130, { transform: "rotate(2.5deg)" }, "linear"], [260, { transform: "rotate(-2.5deg)" }, "linear"], [420, { transform: "rotate(2.5deg)" }, "linear"],
        [560, { transform: "rotate(-2.5deg)" }, "linear"], [720, { transform: "rotate(2.5deg)" }, "linear"], [900, { transform: "none" }, FEDER], [1280, { transform: AB }]]);
      ein(".gb-ruf-ki", 1250, "scale(.5)", 280, FEDER);
      // 2 Die Antwort kommt aus den Inhalten
      dran(".gb-ruf-s2", 1750);
      ein(".gb-ruf-pfeil", 2150, "translateX(-8px)", 250);
      ein(".gb-ruf-antwort", 2450, "scale(.5)", 280, FEDER);
      spur(".gb-ruf-fund", [[0, sicht(0, "translate(-93px,6px)")], [2050, sicht(0, "translate(-93px,6px)"), "linear"], [2150, sicht(1, "translate(-93px,6px)")], [2850, sicht(1)]]);
      // 3 Der Rückrufwunsch: vier Angaben, das Ja, dann in die Ablage
      dran(".gb-ruf-s3", 3050);
      [1, 2, 3, 4].forEach(function (i) { ein(".gb-ruf-z" + i, 3050 + i * 230, "translateX(-6px)", 200); });
      ein(".gb-ruf-ja", 4250, "scale(.5)", 280, FEDER);
      spur(".gb-ruf-karte", [[0, { transform: "none" }], [4750, { transform: "none" }, "cubic-bezier(.4,0,.6,1)"], [5050, { transform: "translateY(0) rotateX(48deg)" }, "cubic-bezier(.5,0,.3,1)"], [5350, { transform: "translateY(36%) rotateX(48deg)" }]]);
      strich(".gb-ruf-haken", 5350, 320);
      // 4 Sie rufen zurück
      dran(".gb-ruf-s4", 5800);
      hoerer(".gb-ruf-s4", 5950);
      strich(".gb-ruf-zurueck", 6250, 420);
      ein(".gb-ruf-spitze", 6620, "none", 120);
      if (lauf[0]) lauf[0].onfinish = function () { if (an) ende(); };
    }
    K.hidden = false;
    K.addEventListener("click", function () { an ? ende() : los(); });
    new IntersectionObserver(function (e) {
      var x = e[e.length - 1];
      if (!war && x.intersectionRatio >= .6) { war = true; los(); }
      else if (!x.isIntersecting && an) ende(); // außerhalb des Bildes steht die Szene still
    }, { threshold: [0, .6] }).observe(W.querySelector(".gb-ruf-schritte"));
  }
  [].forEach.call(document.querySelectorAll("[data-gb-ruf]"), function (w) { try { buehne(w); } catch (e) { w.classList.remove("gb-wartet"); } });
})();
