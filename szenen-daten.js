// Szenen aller Bühnen, einmal für alle Seiten (08.11.2026, Startseite und Produktseiten zeigen dieselben).
// echt: Bitte und Haken aus einem Lauf auf mithand-t1 (Szenen-Echtlauf-2026-11-07), gekuerzt, nichts hinzugefuegt;
// am 08.11.2026 positiv gefasst, gleicher Sinn (Kurt: keine Verneinungen).
window.SZENEN_DATEN = {
 "handwerk": [
  {
   "echt": true,
   "geraet": "handy",
   "icon": "foto",
   "art": "am Handy, Foto vom Zettel",
   "zettel": true,
   "dauer": "in unter 3 Minuten",
   "text": "Ich hab dir das Foto vom Regiezettel hingelegt. Mach den Regiebericht für Berger draus.",
   "haken": [
    "Regiebericht R001 für Berger liegt unter Dokumente",
    "Peter 3,5 Stunden, Jonas 3 Stunden, Material übernommen",
    "Bitte prüfen: die Zahlen sind vom Zettel gelesen"
   ]
  },
  {
   "echt": true,
   "geraet": "rechner",
   "icon": "tasten",
   "art": "am Rechner, getippt",
   "zettel": false,
   "dauer": "in unter 3 Minuten",
   "text": "Angebot für Familie Wolf, Bad: 8 m² Fliesen, Duschwanne tauschen. Wie beim Bad Schmitt.",
   "haken": [
    "Angebot 2026-001 als Entwurf angelegt",
    "Zum Vergleich Bad Schmitt: 7,5 m² für 8.950 € brutto",
    "Es fehlen noch: Adresse, Aufmaß und Einzelpreise"
   ]
  },
  {
   "echt": true,
   "geraet": "handy",
   "icon": "mikro",
   "art": "am Handy, gesprochen",
   "zettel": false,
   "dauer": "in unter 4 Minuten",
   "text": "Mach einen Beitrag fürs Google-Unternehmensprofil zum Bad Schmitt.",
   "haken": [
    "Beitrag fürs Google-Profil entworfen, Kundenname weggelassen",
    "Den Namen nur mit Einverständnis der Schmitts",
    "Erst posten, wenn Handwerkskammer und Handwerksrolle im Impressum stehen"
   ]
  },
  {
   "echt": true,
   "geraet": "rechner",
   "icon": "tasten",
   "art": "am Rechner, abends",
   "zettel": false,
   "dauer": "in unter 1 Minute",
   "text": "Was ist eigentlich mit dem Angebot Bad Müller?",
   "haken": [
    "9.480 € brutto, seit dem 17.10. bei Frau Müller",
    "Das Nachfassschreiben liegt fertig im Entwurf",
    "Aufgefallen: die Postleitzahl von Frau Müller fehlt noch"
   ]
  },
  {
   "echt": true,
   "geraet": "handy",
   "icon": "mikro",
   "art": "am Handy, gesprochen, 16 Uhr",
   "zettel": false,
   "text": "Huber hat angerufen, wann wir kommen. Die Heizung tropft wieder.",
   "haken": [
    "Anruf von Herrn Huber festgehalten",
    "Letzter Einsatz bei Huber: 12.09., Ventil getauscht",
    "Aufgefallen: der Rückruf war bis gestern zugesagt"
   ]
  },
  {
   "echt": true,
   "geraet": "handy",
   "icon": "mikro",
   "art": "am Handy, morgens im Transporter",
   "zettel": false,
   "text": "Was steht heute an?",
   "haken": [
    "Herr Huber: ihm heute einen Termin zum Nachsehen nennen",
    "Frau Berger: Wartung der Gastherme, für heute zugesagt",
    "Bis 14.11.: bei Müller nachfassen, Angebot für Wolf"
   ]
  }
 ],
 "dienstleister": {
  "berufe": [
   {
    "name": "Projektleitung",
    "szenen": [
     2,
     3
    ]
   },
   {
    "name": "Immobilien",
    "szenen": [
     0,
     1,
     4,
     5
    ],
    "band": true
   },
   {
    "name": "Versicherung",
    "szenen": [
     6,
     7
    ],
    "band": true
   },
   {
    "name": "Gutachten",
    "szenen": [
     8,
     9
    ]
   },
   {
    "name": "Freelance",
    "szenen": [
     10
    ]
   }
  ],
  "szenen": [
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, Sonntagabend",
    "zettel": false,
    "text": "Angebot für Familie Wolf, Wertermittlung Einfamilienhaus in Gerbrunn, wie für Schmitt im März.",
    "haken": [
     "Angebot 2026-001 für Familie Wolf als Entwurf",
     "Aufbau: Besichtigung, Wertermittlung, klare Abgrenzung",
     "Für Sie offen: Preise und Anschrift, die setzen Sie ein"
    ],
    "knopf": "Angebot wie das letzte"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, Montagmorgen",
    "zettel": false,
    "text": "Was habe ich diese Woche wem versprochen?",
    "haken": [
     "Herr Albers: Exposé Sanderstraße 8, bis 11.11.",
     "Frau Kraus: Bericht zum Hausverkauf, jeden Freitag",
     "Der nächste Bericht ist Freitag, 13.11., fällig"
    ],
    "knopf": "Zusagen der Woche"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, vor dem Lenkungskreis",
    "zettel": false,
    "text": "Statusbericht für den Lenkungskreis am 16.11. aus meinen Notizen: Design abgenommen, Shop-Anbindung zwei Wochen später, 21.400 Euro verbraucht, Texte vom Kunden fehlen.",
    "haken": [
     "Statusbericht als Word-Datei, Gesamtampel Gelb",
     "Für den Lenkungskreis: Texte bis 1.12. zusagen, Schnittstelle klären",
     "Nachgerechnet: 45 Prozent Budget bei 31 Prozent Laufzeit"
    ],
    "knopf": "Statusbericht aus Notizen"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, Projektstart",
    "zettel": false,
    "text": "Mach mir einen Projektstrukturplan für den Relaunch: Konzept, Design, Shop mit Warenwirtschaft, Texte und Bilder, Test, Go-live mit Schulung.",
    "haken": [
     "Projektstrukturplan als Excel-Tabelle, 30 Arbeitspakete",
     "Ergänzt: Projektleitung und Rechtstexte für den Shop",
     "Kritisch: Schnittstelle und Produkttexte, beide liegen außerhalb der Agentur"
    ],
    "knopf": "Projektstrukturplan"
   },
   {
    "echt": true,
    "geraet": "handy",
    "icon": "mikro",
    "art": "am Handy, zwischen zwei Terminen",
    "zettel": false,
    "text": "Wo steht die Sache Albers?",
    "haken": [
     "Wohnung Sanderstraße 8, Interessent Herr Albers",
     "Besichtigung Donnerstag, 12.11., 17 Uhr",
     "Offen: Exposé bis Mittwoch, steht noch aus"
    ],
    "knopf": "Stand zwischen zwei Terminen"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, getippt",
    "zettel": false,
    "text": "Mach einen LinkedIn-Beitrag zur verkauften Wohnung im Frauenland.",
    "haken": [
     "Fragt zuerst, was der Beitrag erzählen soll",
     "Rät: Straße, Preis und Namen weglassen, Einverständnis der Verkäufer einholen",
     "Hinweis: Zeigt der Beitrag die Wohnung, gehören die Energieangaben hinein"
    ],
    "knopf": "LinkedIn-Beitrag"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, neuer Kunde",
    "zettel": false,
    "text": "Herr Krämer wechselt mit drei Verträgen zu mir: Hausrat und Privathaftpflicht bei der Mainland Versicherung, Wohngebäude bei der Frankenland.",
    "haken": [
     "Vier Blätter für den Wechsel als Entwurf, drei Verträge erfasst",
     "Jetzt hinaus: das Anschreiben an Herrn Krämer, der Rest wartet auf die Vollmacht",
     "Fehlt noch: die Policen, Vertragsnummern kommen allein aus Ihren Unterlagen"
    ],
    "knopf": "Bestandswechsel"
   },
   {
    "echt": true,
    "geraet": "handy",
    "icon": "mikro",
    "art": "am Handy, gesprochen",
    "zettel": false,
    "text": "Schadenmeldung: Wasserschaden bei Familie Ott, in der Küche ist am 5.11. eine Leitung unter der Spüle geplatzt.",
    "haken": [
     "Schadenmeldung als Word-Datei, Entwurf",
     "Hergang wie geschildert, Ursache und Schuldfrage bleiben bei Ihnen",
     "Fehlt noch: Vertragsnummer, Anschrift, beschädigte Gegenstände"
    ],
    "knopf": "Schadenmeldung"
   },
   {
    "echt": true,
    "geraet": "handy",
    "icon": "mikro",
    "art": "am Handy, nach dem Ortstermin",
    "zettel": false,
    "text": "Meine Notizen vom Ortstermin in Höchberg, erfasse den Befund: Kellerwand Nord, waagrechter Riss, etwa 1,80 m lang, bis 0,5 mm breit, Ausblühungen darunter, Feuchte 6,8, 7,1 und 4,2 Prozent.",
    "haken": [
     "Befund vom Ortstermin als Word-Datei, Entwurf",
     "Riss, Ausblühungen, drei Messwerte und Anwesende erfasst",
     "Ursache und Bewertung bleiben leer, die gehören Ihnen"
    ],
    "knopf": "Befund vom Ortstermin"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, Gerichtsauftrag",
    "zettel": false,
    "text": "Kostenschätzung nach § 407a für das Landgericht im Fall Weber gegen Hofmann. 14 Stunden Gutachten, dazu Ortstermin mit Fahrt 4 Stunden.",
    "haken": [
     "Kostenschätzung als Entwurf, 18 Stunden zusammengerechnet",
     "Mit Hinweis an das Gericht und Freigabevermerk für Sie",
     "Fehlt noch: Ihr Stundensatz nach JVEG, den Betrag setzen Sie ein"
    ],
    "knopf": "Kostenschätzung fürs Gericht"
   },
   {
    "echt": true,
    "geraet": "rechner",
    "icon": "tasten",
    "art": "am Rechner, Projekt vom Portal",
    "zettel": false,
    "text": "Hier ist ein Projekt von einem Portal, passt das zu mir? UX Designer für ein B2B-Kundenportal, Start 04.01.2027, 3 bis 4 Tage pro Woche, Nürnberg, bis 85 Euro die Stunde.",
    "haken": [
     "Einstufung: passt, mit einer Lücke",
     "Passt: Figma, Usability-Tests, Start im Januar, Nürnberg",
     "Satz bis 85 Euro: rund 100 Euro am Tag unter Ihrem"
    ],
    "knopf": "Projekt vom Portal"
   }
  ]
 },
 "chatbot": [
  {
   "echt": true,
   "unter": "Echte Antwort des Chatbots auf gernbei.de, 07.11.2026, gekürzt.",
   "geraet": "handy",
   "icon": "blase",
   "art": "Besucherin, am Handy",
   "zettel": false,
   "text": "Muss ich dafür etwas installieren?",
   "haken": [
    "Läuft im Browser, am Rechner oder am Handy",
    "Quelle: Häufige Fragen und Startseite",
    "Wörtlich belegt aus den Häufigen Fragen"
   ]
  },
  {
   "echt": true,
   "unter": "Echte Antwort des Chatbots auf gernbei.de, 10.12.2026, gekürzt.",
   "geraet": "rechner",
   "icon": "blase",
   "art": "Besucher, am Rechner",
   "zettel": false,
   "text": "Was kostet Gernbei fürs Handwerk?",
   "haken": [
    "99 EUR je Zugang im Monat, dazu rund 42 EUR an Anthropic",
    "Quelle: Leistungen und Preise, Gernbei fürs Handwerk",
    "Jede Angabe steht so auf der Website"
   ]
  },
  {
   "echt": true,
   "unter": "Echte Antwort des Chatbots auf gernbei.de, 07.11.2026, gekürzt.",
   "geraet": "handy",
   "icon": "blase",
   "art": "Besucherin, am Handy",
   "zettel": false,
   "text": "Kann ich bei Ihnen am Samstag vorbeikommen?",
   "haken": [
    "Sagt offen, dass ihm dazu eine Auskunft fehlt",
    "Termin direkt: Mail und Telefon des Betriebs genannt",
    "Auf Wunsch ein Anliegen hinterlassen, für den Betrieb abgelegt"
   ]
  }
 ],
 "telefon": [
  {
   "echt": true,
   "unter": "Testanruf vom 07.11.2026, so gespeichert. Der Satz des Anrufers steht wie auf seinem Testzettel. Gespeichert wird allein der Rückrufwunsch.",
   "geraet": "handy",
   "icon": "hoerer",
   "art": "Anrufer, am Telefon",
   "zettel": false,
   "text": "Rufen Sie mich bitte zurück. Aber erst ab 16 Uhr.",
   "haken": [
    "Nummer Ziffer für Ziffer vorgelesen, vom Anrufer bestätigt",
    "Erst nach seinem Ja als bestätigt gespeichert",
    "Wunschzeit festgehalten: ab 16 Uhr"
   ]
  },
  {
   "echt": true,
   "unter": "Testanruf vom 07.11.2026, so gespeichert. Der Satz des Anrufers steht wie auf seinem Testzettel. Gespeichert wird allein der Rückrufwunsch.",
   "geraet": "handy",
   "icon": "hoerer",
   "art": "Anrufer, am Telefon",
   "zettel": false,
   "text": "Ich möchte ein Angebot.",
   "haken": [
    "Anliegen: Angebot angefragt, Rückruf gewünscht",
    "Nummer bestätigt, nach Name und Wunschzeit gefragt",
    "Steht beim Betrieb als offener Rückruf"
   ]
  },
  {
   "echt": true,
   "unter": "Testanruf vom 07.11.2026, so gespeichert. Der Satz des Anrufers steht wie auf seinem Testzettel. Gespeichert wird allein der Rückrufwunsch.",
   "geraet": "handy",
   "icon": "hoerer",
   "art": "Anrufer, legt vor dem Ja auf",
   "zettel": false,
   "text": "Rufen Sie mich zurück, ich möchte ein Angebot …",
   "haken": [
    "Anrufer legt vor der Bestätigung auf",
    "Anliegen und Nummer trotzdem gespeichert",
    "Steht als unvollständig da, zum Nachfassen"
   ]
  },
  {
   "echt": true,
   "unter": "Testanrufe vom 07.11.2026, so gemeldet. Nummern hier weggelassen.",
   "geraet": "rechner",
   "icon": "tasten",
   "art": "beim Betrieb, am Rechner",
   "zettel": false,
   "text": "Rückrufe offen: 3",
   "haken": [
    "13:28, bestätigt: Angebot angefragt, Rückruf gewünscht",
    "13:25, bestätigt: Wunsch ab 16 Uhr",
    "13:26, unvollständig: Er möchte ein Angebot haben"
   ]
  }
 ],
 "gedaechtnis": [
  {
   "echt": true,
   "geraet": "rechner",
   "icon": "tasten",
   "art": "Lukas, Woche zwei, am Rechner",
   "zettel": false,
   "weg": "aus Peters Notiz, März 2024 → für Lukas, heute",
   "unter": "Erfundenes Büro, echte Antwort, gekürzt.",
   "dauer": "in unter 1 Minute",
   "text": "Wie machen wir bei uns den Brandschutznachweis?",
   "haken": [
    "Fünf Schritte, so wie Peter Brandt sie festgehalten hat",
    "Rettungswege zuerst, dann die Grundrisse",
    "Quelle: Projektnotiz Schulstraße 14, 21.03.2024"
   ]
  },
  {
   "echt": true,
   "geraet": "handy",
   "icon": "tasten",
   "art": "Sandra, Projektleitung, auf der Baustelle",
   "zettel": false,
   "weg": "aus dem Protokoll vom 17.03.2025 → für Sandra, auf der Baustelle",
   "unter": "Erfundenes Büro, echte Antwort, gekürzt.",
   "dauer": "in unter 1 Minute",
   "text": "Warum haben wir beim Sonnenhof damals Variante B genommen?",
   "haken": [
    "Entschieden am 17.03.2025 für Variante B, das Holztragwerk",
    "Rund 18 Prozent günstiger, die Statik ist freigegeben",
    "Quelle: Protokoll der Baubesprechung, Sandra Vogt"
   ]
  },
  {
   "echt": true,
   "geraet": "rechner",
   "icon": "tasten",
   "art": "Thomas, Inhaber, nach dem Urlaub",
   "zettel": false,
   "weg": "aus den Notizen des Teams → für Thomas, am ersten Morgen",
   "unter": "Erfundenes Büro, echte Antwort, gekürzt.",
   "text": "Ich bin zurück aus dem Urlaub. Was hat das Team in den zwei Wochen notiert?",
   "haken": [
    "Diese Woche laufen drei Fristen aus",
    "Für Sie zu entscheiden: Gemeinde Zell und Vertrag Klinikum",
    "Quelle: Wochennotizen von Sandra, Lukas und Anna"
   ]
  },
  {
   "echt": true,
   "geraet": "rechner",
   "icon": "tasten",
   "art": "Anna, Sekretariat, am Rechner",
   "zettel": false,
   "weg": "aus der gemeinsamen Ablage → für Anna, im Sekretariat",
   "unter": "Erfundenes Büro, echte Antwort, gekürzt.",
   "dauer": "in unter 1 Minute",
   "text": "Wo ist der Wartungsvertrag Klinikum von 2024?",
   "haken": [
    "Liegt im gemeinsamen Bereich bei den Verträgen",
    "Kündigungsfrist am 30.09. abgelaufen, läuft vermutlich bis Ende 2027",
    "Quelle: Wartungsvertrag WV-2024-07"
   ]
  },
  {
   "echt": true,
   "geraet": "handy",
   "icon": "tasten",
   "art": "Lukas, ein Jahr später, am Handy",
   "zettel": false,
   "weg": "Peter ist seit März in Rente. Seine Notiz von 2024 → für Lukas, heute",
   "unter": "Erfundenes Büro, echte Antwort, gekürzt.",
   "text": "Welche Prüfstelle hatte beim Brandschutz Ärger gemacht?",
   "haken": [
    "Prüfstelle Müller in Würzburg",
    "Will die Pläne vorab als PDF, sonst gibt es eine Nachforderung",
    "Quelle: Peter Brandts Notiz vom 21.03.2024"
   ]
  }
 ]
};

// Teil 0, Einstieg ueber die Aufgabe (Ausarbeitung Website-Fuehrung 10.12.2026). Neue Szenen aus echten Laeufen auf
// mithand-t1, Stand 154: werkstatt-20261210-1406 (Handwerk) und -1407 (Verein); Beleg aus werkstatt-20261126-0007.
// Die uebrigen Szenen sind dieselben Objekte wie auf den anderen Buehnen, nur zusammengestellt.
(function () {
  var D = window.SZENEN_DATEN, H = D.handwerk, L = D.dienstleister.szenen, G = D.gedaechtnis;
  function als(s, knopf) { var o = {}; for (var k in s) o[k] = s[k]; o.knopf = knopf; return o; }
  var verein1 = {
    "echt": true, "geraet": "handy", "icon": "mikro", "art": "Vereinsvorstand, abends am Handy, gesprochen",
    "unter": "Erfundener Verein, echte Antwort, gekürzt.", "zettel": false, "dauer": "in unter 1 Minute",
    "text": "antworte frau keller probetraining donnerstag um achtzehn uhr passt sportsachen und eine flasche wasser mitbringen die erste stunde kostet nichts",
    "haken": ["Antwort an Frau Keller als Entwurf",
              "Donnerstag 18 Uhr, Sportsachen und Wasser, die erste Stunde kostenlos",
              "Bitte prüfen: heute ist Donnerstag, heute Abend gemeint?"],
    "knopf": "Verein: Probetraining"
  };
  var verein2 = {
    "echt": true, "geraet": "handy", "icon": "mikro", "art": "nächste Anfrage, gesprochen",
    "unter": "Erfundener Verein, echte Antwort, gekürzt. Vorher einmal gesagt: kürzer, per Du, Sportliche Grüße.",
    "zettel": false, "dauer": "in unter 1 Minute",
    "text": "antworte herrn yilmaz sein sohn kann ab januar in die anfängergruppe montags und mittwochs siebzehn uhr anmeldung liegt in der halle",
    "haken": ["Antwort an Herrn Yilmaz als Entwurf",
              "Im Ton wie bei Frau Keller: per Du, Sportliche Grüße",
              "Fehlt noch: der Vorname des Sohns"],
    "knopf": "In Ihrem Ton"
  };
  var sattler = {
    "echt": true, "geraet": "handy", "icon": "mikro", "art": "am Handy, gesprochen, im Transporter",
    "zettel": false, "dauer": "in unter 1 Minute",
    "text": "antworte herrn sattler wir kommen dienstag ab acht der zählerschrank ist bestellt wenn der keller zu ist soll er den schlüssel beim nachbarn lassen",
    "haken": ["Antwort an Herrn Sattler als Entwurf",
              "Dienstag ab 8 Uhr, Zählerschrank bestellt, Schlüssel beim Nachbarn",
              "Bitte prüfen: Dienstag als 15.12. gelesen"],
    "knopf": "Handwerk: Terminzusage"
  };
  var erinnerung = {
    "echt": true, "geraet": "rechner", "icon": "tasten", "art": "am Rechner, getippt",
    "zettel": false, "dauer": "in unter 1 Minute",
    "text": "Zahlungserinnerung an Familie Dörfler, Lindenweg 5, Musterstadt: Rechnung 2026-041 über 1.840 Euro vom 12.11. ist noch offen. Freundlich, ohne Gebühr, Zahlung bis 18.12.",
    "haken": ["Zahlungserinnerung an Familie Dörfler als Brief entworfen",
              "Rechnung 2026-041, 1.840 Euro, Zahlung bis 18.12.2026",
              "Fehlt noch: Ihre Anschrift im Briefkopf"],
    "knopf": "Zahlungserinnerung"
  };
  var beleg = {
    "echt": true, "geraet": "handy", "icon": "foto", "art": "am Handy, Foto vom Kassenbon",
    "zettel": true, "dauer": "in unter 1 Minute",
    "text": "Leg diesen Beleg ab: bon-baumarkt.jpg",
    "haken": ["Durchsuchbares PDF unter Dokumente abgelegt",
              "Baumarkt Musterstadt, 24.11.2026, 148,94 €",
              "Bitte prüfen: die Zahlen sind vom Foto gelesen"],
    "knopf": "Beleg vom Foto"
  };
  var monat = {
    "echt": true, "geraet": "rechner", "icon": "tasten", "art": "am Rechner, Monatsende",
    "zettel": false, "dauer": "in unter 1 Minute",
    "text": "Was hat mich der November gekostet und was kam rein? Hier ist mein Kontoauszug: konto-november.csv",
    "haken": ["Reingekommen 8.735,00 €, rausgegangen 8.996,39 €",
              "Größter Block die Löhne mit 57 %, danach das Material mit 22 %",
              "Steuern und Abgaben fehlen im Auszug, der Fehlbetrag ist nicht der Gewinn"],
    "knopf": "Kosten und Einnahmen"
  };
  var S = [
    verein1, verein2, sattler,                                                      // 0 1 2
    als(H[0], "Regiebericht vom Zettel"), als(L[8], "Befund vom Ortstermin"), als(L[2], "Statusbericht"), // 3 4 5
    als(H[1], "Angebot wie beim letzten Mal"), als(L[0], "Angebot Wertermittlung"),  // 6 7
    als(H[3], "Nachfassen"), erinnerung, als(L[1], "Zusagen der Woche"),             // 8 9 10
    als(H[2], "Google-Beitrag, gesprochen"), als(L[5], "LinkedIn-Beitrag"),         // 11 12
    als(L[4], "Stand einer Sache"), als(G[3], "Vertrag wiederfinden"), als(G[1], "Warum so entschieden?"), // 13 14 15
    beleg, monat                                                                    // 16 17
  ];
  D.aufgaben = {
    "berufe": [
      { "name": "Die Mail, die seit Tagen liegt", "szenen": [0, 1, 2], "wem": "Vereinsvorstände, Handwerker, Makler, Berater", "probe": "dienstleister" },
      { "name": "Der Bericht, den keiner schreiben will", "szenen": [3, 4, 5], "wem": "Handwerker, Sachverständige, Projektleitung", "probe": "handwerk" },
      { "name": "Das Angebot am Küchentisch", "szenen": [6, 7], "wem": "Handwerker, Makler, Berater", "probe": "handwerk" },
      { "name": "Nachfassen, ohne daran zu denken", "szenen": [8, 9, 10], "wem": "Handwerker, Makler, Selbständige", "probe": "handwerk" },
      { "name": "Der Beitrag, für den nie Zeit ist", "szenen": [11, 12], "wem": "Handwerker, Makler, Selbständige", "probe": "dienstleister" },
      { "name": "Wo war das nochmal?", "szenen": [13, 14, 15], "wem": "Makler, Büros mit Team", "probe": "firmengedaechtnis" },
      { "name": "Der Belegstapel am Monatsende", "szenen": [16, 17], "wem": "Handwerker, Selbständige, kleine Büros", "probe": "handwerk" }
    ],
    "szenen": S
  };
})();
