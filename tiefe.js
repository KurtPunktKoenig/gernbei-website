/* Bauteil Tiefe, Entwurf 23.12.2026: schaltet die räumlichen Teile der Startseite dazu.
   Fällt dieses Skript aus, bleibt die Seite in der flachen Fassung vollständig lesbar und bedienbar (tiefe.css).
   Bewegt werden nur Lage und Deckkraft, der Stand liegt in Attributen. */
(function () {
  var ruhe = !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IO = "IntersectionObserver" in window;
  document.documentElement.classList.add("tiefe-js");
  function alle(s, w) { return [].slice.call((w || document).querySelectorAll(s)); }
  function sicher(f) { try { f(); } catch (e) {} }

  // 1. Kopf: die Bühne neigt sich leicht zur Maus (nur mit Maus, nur solange der Kopf im Bild ist)
  sicher(function () {
    var B = document.querySelector(".gb-hund-buehne"), K = document.getElementById("top");
    if (!B || !K || ruhe || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var wartet = false;
    K.addEventListener("pointermove", function (e) {
      if (wartet) return; wartet = true;
      requestAnimationFrame(function () {
        wartet = false;
        var r = B.getBoundingClientRect();
        var x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width / 2)));
        var y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / r.height));
        B.style.setProperty("--kx", (x * 5).toFixed(2) + "deg");
        B.style.setProperty("--ky", (-y * 3).toFixed(2) + "deg");
      });
    });
    K.addEventListener("pointerleave", function () { B.style.setProperty("--kx", "0deg"); B.style.setProperty("--ky", "0deg"); });
  });

  // 2. Aufgaben: vier Aufgaben sichtbar, der Rest hinter "mehr"; das Gerät dreht sich bei der Wahl einmal mit
  sicher(function () {
    var W = document.getElementById("aufg-wahl"), M = document.querySelector(".aufg-mehr"), G = document.querySelector("#aufg-szene .tiefe-geraet");
    if (W && M) {
      W.classList.add("kurz"); M.hidden = false;
      M.addEventListener("click", function () { W.classList.remove("kurz"); M.hidden = true; });
    }
    if (W && G && !ruhe) alle("button", W).forEach(function (k) {
      k.addEventListener("click", function () {
        G.classList.remove("schwung"); void G.offsetWidth; G.classList.add("schwung");
      });
    });
    if (G) G.addEventListener("animationend", function () { G.classList.remove("schwung"); });
  });

  // Blattstapel: aus einer Liste werden Blätter hintereinander, Tippen legt das vordere nach hinten
  function stapel(L, wort) {
    var B = alle(":scope > li", L);
    if (B.length < 2) return;
    var vorn = 0, sperre = false;
    var leiste = document.createElement("div"); leiste.className = "stapel-leiste";
    var knopf = document.createElement("button"); knopf.type = "button"; knopf.className = "gb-knopf"; knopf.textContent = wort;
    var zahl = document.createElement("span"); zahl.setAttribute("aria-live", "polite");
    leiste.appendChild(knopf); leiste.appendChild(zahl);
    function legen() {
      B.forEach(function (b, i) {
        var l = (i - vorn + B.length) % B.length;
        b.setAttribute("data-l", l);
        if (l) b.setAttribute("aria-hidden", "true"); else b.removeAttribute("aria-hidden");
      });
      zahl.textContent = (vorn + 1) + " von " + B.length;
    }
    function weiter() {
      if (sperre) return;
      if (ruhe) { vorn = (vorn + 1) % B.length; legen(); return; }
      sperre = true;
      var alt = B[vorn]; alt.classList.add("weg");
      setTimeout(function () {
        vorn = (vorn + 1) % B.length; legen();
        alt.style.transition = "none"; alt.classList.remove("weg"); void alt.offsetWidth; alt.style.transition = "";
        sperre = false;
      }, 330);
    }
    L.classList.add("stapel"); legen();
    L.parentNode.insertBefore(leiste, L.nextSibling);
    knopf.addEventListener("click", weiter);
    L.addEventListener("click", weiter);
  }
  alle(".ansagen").forEach(function (l) { sicher(function () { stapel(l, "Nächster Satz"); }); });
  alle(".leute.tiefe .l-zeilen").forEach(function (l) { sicher(function () { stapel(l, "Nächster Betrieb"); }); });

  // 3. Drei Fälle im Raum: einer vorn, die anderen schräg dahinter; Reiter, Tippen auf eine hintere Tafel oder Wischen
  sicher(function () {
    var R = document.querySelector("[data-fall-raum]");
    if (!R) return;
    var F = alle(":scope > .fall", R), T = alle(".fall-sprung a");
    if (F.length !== 3) return;
    var vorn = 0;
    // Klar 23.12.2026: schräg heißt ansehen, gerade heißt tun. Zwei gerade Knöpfe sagen, welche Tafel nach vorn kommt.
    function name(i) { var m = F[(i + F.length) % F.length].querySelector(".marke"); return m ? m.textContent.trim() : ""; }
    var S = [-1, 1].map(function (d) {
      var k = document.createElement("button"); k.type = "button"; k.className = "raum-seite " + (d < 0 ? "links" : "rechts");
      k.addEventListener("click", function (e) { e.stopPropagation(); stellen(vorn + d, true); });
      R.appendChild(k); return k;
    });
    function stellen(n, vonHand) {
      vorn = (n + F.length) % F.length;
      S[0].textContent = "← " + name(vorn - 1); S[1].textContent = name(vorn + 1) + " →";
      F.forEach(function (f, i) {
        var l = (i - vorn + F.length) % F.length; if (l === 2) l = -1;
        f.setAttribute("data-lage", l);
        if (l) f.setAttribute("inert", ""); else f.removeAttribute("inert");
      });
      T.forEach(function (t, i) { t.setAttribute("aria-current", i === vorn ? "true" : "false"); });
      if (vonHand) setTimeout(function () {
        var k = F[vorn].querySelector(".gb-ablauf .gb-knopf");
        if (k && !k.hidden && k.textContent === "Nochmal") k.click();
      }, 760);
    }
    function nummer(hash) { for (var i = 0; i < F.length; i++) if ("#" + F[i].id === hash) return i; return -1; }
    R.classList.add("an"); stellen(Math.max(0, nummer(location.hash)), false);
    if (IO && !ruhe) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { R.classList.add("wink"); o.disconnect(); } }, { threshold: .2 }).observe(R);
    T.forEach(function (t, i) {
      t.addEventListener("click", function (e) {
        e.preventDefault(); stellen(i, true);
        var o = R.getBoundingClientRect().top;
        if (o < 0 || o > innerHeight * .5) t.parentNode.scrollIntoView({ block: "start", behavior: ruhe ? "auto" : "smooth" });
      });
    });
    // inert schluckt den Klick auf der hinteren Tafel, deshalb am Raum selbst nach der Lage fragen
    R.addEventListener("click", function (e) {
      var f = e.target.closest ? e.target.closest(".fall") : null;
      if (f && f.getAttribute("data-lage") !== "0") { stellen(F.indexOf(f), true); return; }
      if (f) return;
      var r = F[vorn].getBoundingClientRect();
      if (e.clientX > r.right) stellen(vorn + 1, true); else if (e.clientX < r.left) stellen(vorn - 1, true);
    });
    window.addEventListener("hashchange", function () { var n = nummer(location.hash); if (n >= 0) stellen(n, true); });
    var x0 = null, y0 = 0;
    R.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    R.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) stellen(vorn + (dx < 0 ? 1 : -1), true);
    }, { passive: true });
  });

  // 4. Einrichtung: die drei Tafeln stellen sich auf, wenn sie ins Bild kommen
  sicher(function () {
    var E = document.querySelector(".e-schritte.tiefe");
    if (!E) return;
    if (!IO || ruhe) { E.classList.add("da"); return; }
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { E.classList.add("da"); o.disconnect(); } }, { threshold: .25 }).observe(E);
    setTimeout(function () { if (E.getBoundingClientRect().top < innerHeight) E.classList.add("da"); }, 3000);
  });

  // 5. Der Verweis im Kopf öffnet die Antwort zum Ort der Daten
  function datenAuf() { var d = document.getElementById("daten"); if (d && location.hash === "#daten") d.open = true; }
  window.addEventListener("hashchange", datenAuf); datenAuf();
})();
