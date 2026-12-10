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

  // Vorauswahl (Fuehrung, Entwurf 10.12.2026): der Knopf sagt, woher der Besucher kommt und was er will.
  // Aus der Adresse (?fuer=Handwerk&anliegen=preis&thema=chatbot) oder vom Knopf auf derselben Seite
  // (data-fuer, data-anliegen). Kein neues Feld in Brevo: das Anliegen reist in SEITE mit.
  var ANLIEGEN = {
    gespraech: ['Gespräch', 'Ich melde mich persönlich, meist am selben Werktag.'],
    preis: ['Preis', 'Ich nenne Ihnen den Preis passend zu Ihrer Firma, meist am selben Werktag.'],
    einfuehrung: ['Anmeldung zur Einführung', 'Ich schicke Ihnen Termin und Anmeldelink per Mail, meist am selben Werktag.'],
    inhaber: ['Anmeldung zum Inhaber-Termin', 'Ich schicke Ihnen Termin und Anmeldelink per Mail, meist am selben Werktag.']
  };
  var THEMA = { chatbot: 'zum Website-Chatbot', telefon: 'zum KI-Telefonassistenten' };
  var zusage = f.querySelector('.zusage'), zusageAlt = zusage ? zusage.textContent : '';
  var zeile = document.createElement('p');
  zeile.className = 'anliegen-zeile'; zeile.hidden = true;
  f.insertBefore(zeile, f.querySelector('.wahl'));
  var gewaehltesAnliegen = '';
  function vorwahl(fuer, anliegen, thema) {
    if (fuer) {
      var r = f.querySelector('.wahl input[value="' + fuer + '"]');
      if (r) { r.checked = true; satz.textContent = r.getAttribute('data-satz'); }
    }
    var a = ANLIEGEN[anliegen];
    if (!a) return;
    gewaehltesAnliegen = a[0] + (THEMA[thema] ? ' ' + THEMA[thema] : '');
    zeile.textContent = 'Worum es geht: ' + gewaehltesAnliegen;
    zeile.hidden = false;
    if (zusage) zusage.textContent = a[1] || zusageAlt;
  }
  var q = new URLSearchParams(location.search);
  vorwahl(q.get('fuer'), q.get('anliegen'), q.get('thema'));
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-anliegen]');
    if (a && a.getAttribute('href') === '#anfrage') vorwahl(a.getAttribute('data-fuer'), a.getAttribute('data-anliegen'), a.getAttribute('data-thema'));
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
    f.elements.SEITE.value = (wahl === seite ? seite : seite + ' · ' + wahl) + (gewaehltesAnliegen ? ' · ' + gewaehltesAnliegen : '');
    // Die Auswahl reist in SEITE mit; das Feld selbst kennt Brevo nicht und wird nicht mitgeschickt
    f.querySelectorAll('.wahl input').forEach(function (r) { r.disabled = true; });
    window.addEventListener('pageshow', function () {
      f.querySelectorAll('.wahl input').forEach(function (r) { r.disabled = false; });
    }, { once: true });
  });
})();
