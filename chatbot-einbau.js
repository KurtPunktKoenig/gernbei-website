/* Bauteil Chatbot-Einbau, 22.12.2026: die eine Zeile senkt sich in die Website, die Seite richtet sich auf,
   unten rechts erscheint das Fenster und antwortet mit Quelle. Läuft einmal, rund sieben Sekunden.
   Fällt etwas aus, steht das fertige Bild aus chatbot-einbau.css. Bewegt werden nur Lage und Deckkraft. */
(function () {
  if (!window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !Element.prototype.animate || !("IntersectionObserver" in window)) return;
  var T = 7000, WEICH = "cubic-bezier(.4,0,.3,1)", FEDER = "cubic-bezier(.3,1.4,.5,1)";
  var LIEGT = "rotateX(40deg) rotateZ(-4deg) scale(.9)", STEHT = "rotateX(0deg) rotateZ(0deg) scale(1)";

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
    function los() {
      ende(); an = true; K.textContent = "Anhalten";
      // Die Zeile schwebt über der liegenden Seite und senkt sich hinein
      spur(".gb-bau-code", [[0, { transform: "translateZ(120px)" }], [500, { transform: "translateZ(120px)" }, "cubic-bezier(.5,0,.7,.6)"],
        [1350, { transform: "translateZ(0px)" }, "ease-out"], [1450, { transform: "translateZ(9px)" }, "ease-in"], [1560, { transform: "translateZ(0px)" }]]);
      // Die Seite richtet sich auf
      spur(".gb-bau-seite", [[0, { transform: LIEGT }], [1750, { transform: LIEGT }, "cubic-bezier(.45,0,.2,1)"], [2700, { transform: STEHT }]]);
      // Unten rechts erscheint erst der Knopf, daraus das Fenster
      spur(".gb-bau-knopf", [[0, sicht(0, "scale(.4)")], [2800, sicht(0, "scale(.4)"), FEDER], [3100, sicht(1)], [3600, sicht(1), "linear"], [3750, sicht(0)]]);
      ein(".gb-bau-fenster", 3600, "scale(.25)", 380, "cubic-bezier(.2,.9,.3,1)");
      ein(".gb-bau-frage", 4150, "translateY(8px)");
      ein(".gb-bau-antwort span", 4950, "translateY(8px)");
      ein(".gb-bau-antwort small", 5600, "translateY(4px)");
      if (lauf[0]) lauf[0].onfinish = function () { if (an) ende(); };
    }
    K.hidden = false;
    K.addEventListener("click", function () { an ? ende() : los(); });
    new IntersectionObserver(function (e) {
      var x = e[e.length - 1];
      if (!war && x.intersectionRatio >= .6) { war = true; los(); }
      else if (!x.isIntersecting && an) ende(); // außerhalb des Bildes steht die Szene still
    }, { threshold: [0, .6] }).observe(W.querySelector(".gb-bau-buehne"));
  }
  [].forEach.call(document.querySelectorAll("[data-gb-bau]"), function (w) { try { buehne(w); } catch (e) { w.classList.remove("gb-wartet"); } });
})();
