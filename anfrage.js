// Kontaktformular: ein Feld "Telefon oder E-Mail", Auswahl was passt (Kurt 01.12.2026)
(function () {
  var f = document.getElementById('anfrage');
  if (!f) return;
  var feld = document.getElementById('kontaktweg');
  var fehler = document.getElementById('fehler');
  var satz = document.getElementById('wahlsatz');

  f.querySelectorAll('.wahl input').forEach(function (r) {
    r.addEventListener('change', function () { satz.textContent = r.getAttribute('data-satz'); });
  });

  // Einladung unter einem Beispiel fuellt das Nachrichtenfeld: dann die Zusatzfelder aufklappen
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-thema]');
    if (a) { var d = f.querySelector('details.zusatz'); if (d) d.open = true; }
  });

  feld.addEventListener('input', function () { fehler.classList.remove('an'); });

  f.addEventListener('submit', function (e) {
    var w = feld.value.trim();
    var mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w);
    var tel = /^[\d\s+()\/.-]+$/.test(w) && w.replace(/\D/g, '').length >= 6;
    if (!mail && !tel) {
      e.preventDefault();
      fehler.classList.add('an');
      feld.focus();
      return;
    }
    // Brevo verlangt eine E-Mail-Adresse. Bei reiner Telefonnummer steht dort eine Kennadresse,
    // die nie angeschrieben wird (Subdomain ohne Postfach); die Nummer steht in TELEFON.
    f.elements.EMAIL.value = mail ? w : 'rueckruf-' + w.replace(/\D/g, '') + '@anfrage.gernbei.de';
    f.elements.TELEFON.value = tel ? w : '';
    // Brevo verlangt auch VORNAME; ohne Angabe steht dort ein Hinweis statt einer Fehlerseite
    if (!f.elements.VORNAME.value.trim()) f.elements.VORNAME.value = 'ohne Namen';
    var gewaehlt = f.querySelector('.wahl input:checked');
    var seite = f.getAttribute('data-seite'), wahl = gewaehlt ? gewaehlt.value : 'ohne Auswahl';
    f.elements.SEITE.value = wahl === seite ? seite : seite + ' · ' + wahl;
    // Die Auswahl reist in SEITE mit; das Feld selbst kennt Brevo nicht und wird nicht mitgeschickt
    f.querySelectorAll('.wahl input').forEach(function (r) { r.disabled = true; });
    window.addEventListener('pageshow', function () {
      f.querySelectorAll('.wahl input').forEach(function (r) { r.disabled = false; });
    }, { once: true });
  });
})();
