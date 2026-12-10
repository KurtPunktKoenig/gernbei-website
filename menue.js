// Menue "Fuer wen?" (Fuehrung, Entwurf 10.12.2026): schliesst bei Klick daneben, mit Escape und nach der Wahl.
(function () {
  var d = document.querySelector(".nav li.fuer details");
  if (!d) return;
  document.addEventListener("click", function (e) { if (d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); } });
  d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { d.open = false; }); });
})();
