/* Bauteil Fall-Bühne, 22.12.2026: spielt die vier Bilder eines Falls einmal ab, wenn die Bühne ins Bild kommt.
   Der Stand selbst liegt in den vier Wahlknöpfen (faelle-buehne.css), dieses Skript setzt nur den Haken weiter.
   Fällt es aus, bleibt die Bühne bedienbar und zeigt das letzte Bild. */
(function () {
  var ruhe = !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
  if (ruhe) return;
  var SCHRITT = 1450; // vier Schritte, zusammen 5,8 Sekunden

  function buehne(W) {
    var R = [].slice.call(W.querySelectorAll(".gb-ablauf-schritte input"));
    var B = [].slice.call(W.querySelectorAll(".gb-ablauf-blatt img"));
    var K = W.querySelector(".gb-knopf");
    if (R.length < 2 || !K) return;
    var uhr = [], an = false, war = false, bereit = false;
    function halt(amEnde) {
      uhr.forEach(clearTimeout); uhr = []; an = false;
      W.classList.remove("gb-laeuft");
      if (amEnde) R[R.length - 1].checked = true;
      K.textContent = "Nochmal";
    }
    function los() {
      halt(false); an = true; K.textContent = "Anhalten";
      R[0].checked = true; W.classList.add("gb-laeuft");
      R.forEach(function (r, i) { if (i) uhr.push(setTimeout(function () { r.checked = true; }, i * SCHRITT)); });
      uhr.push(setTimeout(function () { halt(true); }, R.length * SCHRITT));
    }
    // Bilder laden rund 900 Pixel vor der Bühne (bis dahin loading=lazy); vor dem Start müssen alle dekodiert sein
    var bilder = null;
    function laden() {
      if (!bilder) bilder = Promise.all(B.map(function (b) { b.loading = "eager"; return b.decode ? b.decode() : 0; }));
      return bilder;
    }
    function erstBilder(dann) {
      var fertig = false, weiter = function () { if (!fertig) { fertig = true; dann(); } };
      laden().then(weiter, weiter);
      setTimeout(weiter, 4000);
    }
    var nah = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { nah.disconnect(); laden().catch(function () {}); } }, { rootMargin: "900px 0px" });
    nah.observe(W);
    R.forEach(function (r) { r.addEventListener("change", function () { if (an) halt(false); }); });
    K.hidden = false;
    K.addEventListener("click", function () { an ? halt(false) : los(); });
    new IntersectionObserver(function (e) {
      var x = e[e.length - 1];
      if (!war && x.intersectionRatio >= .5) { war = true; erstBilder(function () { if (war && !an) los(); }); }
      else if (!war && !bereit && !x.isIntersecting) { bereit = true; R[0].checked = true; } // ungesehen auf Anfang stellen
      else if (an && !x.isIntersecting) halt(true); // außerhalb des Bildes steht die Bühne still
    }, { threshold: [0, .5] }).observe(W.querySelector(".gb-ablauf-stapel"));
  }
  [].forEach.call(document.querySelectorAll("[data-gb-ablauf]"), function (w) { try { buehne(w); } catch (e) {} });
})();
