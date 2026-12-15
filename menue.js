// Menue "Fuer wen?" (Fuehrung, Entwurf 10.12.2026): schliesst bei Klick daneben, mit Escape und nach der Wahl.
(function () {
  var d = document.querySelector(".nav li.fuer details");
  if (!d) return;
  document.addEventListener("click", function (e) { if (d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); } });
  d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { d.open = false; }); });
})();

// Menueknopf am Handy (Entwurf 15.12.2026): oeffnet und schliesst, auch mit Escape, bei Klick daneben und nach der Wahl.
(function () {
  var n = document.querySelector(".nav"), k = n && n.querySelector(".menue-knopf");
  if (!k) return;
  function setze(auf) { n.classList.toggle("offen", auf); k.setAttribute("aria-expanded", auf ? "true" : "false"); }
  k.addEventListener("click", function () { setze(!n.classList.contains("offen")); });
  document.addEventListener("click", function (e) { if (!n.contains(e.target)) setze(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && n.classList.contains("offen")) { setze(false); k.focus(); } });
  n.querySelectorAll("ul a, a.knopf").forEach(function (a) { a.addEventListener("click", function () { setze(false); }); });
})();
