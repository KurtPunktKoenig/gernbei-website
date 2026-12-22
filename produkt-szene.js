/* Produkt-Szenen, 22.12.2026: spielt eine Szene einmal ab, wenn sie ins Bild kommt und die Gerätebühne oben
   (szene.js) nicht mehr zu sehen ist. Der Ablauf liegt in produkt-szene.css: die Klasse gp-vorN heißt, Schritt N
   ist noch nicht geschehen. Dieses Skript nimmt die Klassen nach den Zeiten in data-zeiten weg.
   Fällt es aus, nimmt das kleine Skript im HTML sie nach 3 Sekunden weg, dann steht das fertige Bild. */
(function () {
  var ruhe = !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
  function szene(W) {
    var K = W.querySelector(".gp-knopf"), B = W.querySelector(".gp-buehne");
    var Z = (W.getAttribute("data-zeiten") || "").split(",").map(Number);
    var uhr = [], an = false, war = false, da = false, obenDa = false;
    function stand(n) { for (var i = 1; i <= Z.length; i++) W.classList.toggle("gp-vor" + i, i > n); }
    function ende() {
      uhr.forEach(clearTimeout); uhr = []; an = false;
      W.classList.remove("gp-laeuft"); stand(Z.length); K.textContent = "Nochmal";
    }
    function los() {
      ende(); an = true; K.textContent = "Anhalten";
      // ohne Übergang auf Anfang, dann laufen lassen
      W.classList.add("gp-sprung"); stand(0); W.offsetWidth; W.classList.remove("gp-sprung"); W.classList.add("gp-laeuft");
      Z.forEach(function (t, i) { uhr.push(setTimeout(function () { stand(i + 1); }, t)); });
      uhr.push(setTimeout(ende, Z[Z.length - 1] + 1300));
    }
    if (ruhe || !K || !B) { stand(Z.length); return; }
    W.gpBereit = true;
    K.hidden = false;
    K.addEventListener("click", function () { an ? ende() : los(); });
    function start() { if (!war && da && !obenDa) { war = true; los(); } }
    new IntersectionObserver(function (e) {
      var x = e[e.length - 1];
      da = x.intersectionRatio >= .6;
      if (!x.isIntersecting && an) ende(); // außerhalb des Bildes steht die Szene still
      start();
    }, { threshold: [0, .6] }).observe(B);
    var oben = document.querySelector(".szene[data-szenen]");
    if (oben) new IntersectionObserver(function (e) { obenDa = e[e.length - 1].isIntersecting; start(); }).observe(oben);
  }
  [].forEach.call(document.querySelectorAll("[data-gp-szene]"), function (w) {
    try { szene(w); } catch (e) { w.className = w.className.replace(/ ?gp-vor\d+/g, ""); }
  });
})();
