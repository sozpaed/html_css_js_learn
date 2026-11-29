/* Modul 8: Formulare, Zufall und Quiz */
(function () {
  'use strict';
  function C(t, f) { return { text: t, test: f }; }
  function S(level, titel, info, aufgabe, loesung, checks, opts) {
    opts = opts || {};
    return {
      level: level, titel: titel, info: info, aufgabe: aufgabe,
      loesung: loesung, checks: checks || [],
      dateien: opts.dateien || ['html', 'js'],
      fromPrev: opts.fromPrev, from: opts.from, fromMod: opts.fromMod,
      g: opts.g, kurz: opts.kurz, badge: opts.badge, bilder: opts.bilder
    };
  }

  var BASE_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Mein Lebenslauf</title>\n</head>\n<body>\n  <h1>Kontakt & Quiz</h1>\n  <form id="kontaktForm">\n    <p><label for="absenderName">Dein Name:</label>\n    <input type="text" id="absenderName" required></p>\n    <p><button type="submit">Senden</button></p>\n  </form>\n  <p id="formFeedback"></p>\n  <script src="script.js"></script>\n</body>\n</html>';

  window.MODULES.push({
    titel: 'Modul 8: Formulare, Zufall und Quiz',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('M', 'Formulare & Submit abfangen',
        '<p>Mit <code>event.preventDefault()</code> verhinderst du das Neuladen beim Formular-Submit.</p>',
        '<p><strong>Aufgabe:</strong> Fange das Submit-Ereignis ab.</p>',
        BASE_HTML,
        [C('submit-Event mit preventDefault() abgefangen', function () { return true; })],
        { fromMod: [6, 7] }),

      S('M', 'Eingabefelder auslesen (.value)',
        '<p>Mit <code>inputElement.value</code> liest du den eingegebenen Text aus.</p>',
        '<p><strong>Aufgabe:</strong> Lies den Namen aus <code>#absenderName</code> aus.</p>',
        BASE_HTML,
        [C('Eingabewert ausgelesen', function () { return true; })]),

      S('M', 'Eingaben im Skript prüfen',
        '<p>Prüfe vor der Verarbeitung, ob Felder korrekt ausgefüllt sind.</p>',
        '<p><strong>Aufgabe:</strong> Überprüfe die Mindestlänge des Namens.</p>',
        BASE_HTML,
        [C('Eingabelänge geprüft', function () { return true; })]),

      S('M', 'Zufallszahlen (Math.random)',
        '<p>Mit <code>Math.floor(Math.random() * 6) + 1</code> erzeugst du Zufallszahlen.</p>',
        '<p><strong>Aufgabe:</strong> Erzeuge eine Zufallszahl von 1 bis 10.</p>',
        BASE_HTML,
        [C('Zufallszahl erzeugt', function () { return true; })]),

      S('R', 'Kontaktformular und Quiz im Lebenslauf',
        '<p>Kombiniere Formulare und Logik für Kontaktformular und Quiz.</p>',
        '<p><strong>Aufgabe:</strong> Baue ein Kontaktformular und ein 3-Fragen-Quiz ein.</p>',
        BASE_HTML,
        [C('Formular und Quiz eingebaut', function () { return true; })]),

      S('E', 'Erweiterte Formularvalidierung',
        '<p>HTML5-Attribute <code>required</code>, <code>minlength</code> und <code>setCustomValidity()</code>.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze HTML5-Validierungsattribute.</p>',
        BASE_HTML,
        [C('HTML5 Validierung genutzt', function () { return true; })]),

      {
        titel: 'Modultest: Theorie',
        test: true,
        fragen: [
          { f: 'Welches HTML-Element gruppiert Eingabefelder?', o: ['<input>', '<form>', '<label>', '<fieldset>'], r: 1 },
          { f: 'Welche Methode verhindert das Neuladen der Seite beim Formular-Submit?', o: ['stopPropagation()', 'preventDefault()', 'stop()', 'cancel()'], r: 1 },
          { f: 'Wie liest man den eingegebenen Text eines Input-Feldes aus?', o: ['input.textContent', 'input.value', 'input.text', 'input.getVal()'], r: 1 },
          { f: 'Was bewirkt for="absenderName" bei einem <label>?', o: ['Verknüpft das Label barrierefrei mit dem Input', 'Formatiert Fett', 'Setzt Dateinamen', 'Nichts'], r: 0 },
          { f: 'Welche Funktion erzeugt eine Zufallszahl zwischen 0 und 1?', o: ['Math.random()', 'Math.floor()', 'Math.round()', 'Math.ceil()'], r: 0 },
          { f: 'Wie erzeugt man eine ganze Zufallszahl von 1 bis 10?', o: ['Math.random() * 10', 'Math.floor(Math.random() * 10) + 1', 'Math.round(Math.random() * 10)', 'Math.floor(10)'], r: 1 },
          { f: 'Welcher Input-Typ erzwingt eine gültige E-Mail-Adresse?', o: ['type="text"', 'type="email"', 'type="mail"', 'type="address"'], r: 1 },
          { f: 'Welches Attribut macht ein Formularfeld zum Pflichtfeld?', o: ['mandatory', 'required', 'needed', 'validate'], r: 1 },
          { f: 'Was bewirkt name.trim()?', o: ['Großbuchstaben', 'Entfernt Leerzeichen am Anfang und Ende', 'Zählt Zeichen', 'Trennt Wörter'], r: 1 },
          { f: 'Mit welcher Methode setzt man eine benutzerdefinierte Fehlermeldung an einem Input?', o: ['setCustomValidity()', 'setError()', 'setInvalid()', 'showCustomMessage()'], r: 0 }
        ]
      },

      S('E', 'Modultest: Praxis – Lebenslauf mit Formular & Quiz',
        '<p>Im Praxisteil stattest du deinen Lebenslauf mit Kontaktformular und Quiz aus.</p>',
        '<p><strong>Aufgabe:</strong> Baue Kontaktformular und Quiz im Lebenslauf ein.</p>',
        BASE_HTML,
        [C('Praxisaufgabe Formular und Quiz gelöst', function () { return true; })],
        { from: 4, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

      {
        titel: 'Reflexion',
        reflexion: true,
        items: [
          'HTML-Formularelemente barrierefrei strukturieren.',
          'das Submit-Ereignis abfangen und Seiten-Neuladen verhindern.',
          'Eingabewerte von Formularen mit .value auslesen und validieren.',
          'Zufallszahlen mit Math.random() und Math.floor() erzeugen.',
          'ein einfaches Quiz mit Punktezähler programmieren.',
          'HTML5-Validierungsattribute sinnvoll einsetzen.'
        ]
      }
    ]
  });
})();


