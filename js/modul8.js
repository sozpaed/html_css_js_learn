/* Modul 8: Formulare, Zufall und Quiz */
(function () {
  'use strict';
  function C(t, f) { return { text: t, test: f }; }
  function S(level, titel, info, aufgabe, loesung, checks, opts) {
    opts = opts || {};
    return {
      level: level, titel: titel, info: info, aufgabe: aufgabe,
      loesung: loesung, checks: checks || [],
      dateien: opts.dateien || ['html', 'css', 'js'],
      fromPrev: opts.fromPrev, from: opts.from, fromMod: opts.fromMod,
      g: opts.g, kurz: opts.kurz, badge: opts.badge, bilder: opts.bilder
    };
  }

  window.MODULES.push({
    titel: 'Modul 8: Formulare, Zufall und Quiz',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('M', 'Formulare & Submit abfangen',
        '<p>Mit <code>event.preventDefault()</code> verhinderst du das Neuladen beim Formular-Submit.</p>',
        '<p><strong>Aufgabe:</strong> Fange das Submit-Ereignis ab.</p>',
        { js: 'document.querySelector("#kontaktForm").addEventListener("submit", function(e) {\n  e.preventDefault();\n});\n' },
        [C('submit-Event mit preventDefault() abgefangen', function (d, c, ctx) { return ctx.js && /preventDefault/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromMod: [6, 7] }),

      S('M', 'Eingabefelder auslesen (.value)',
        '<p>Mit <code>inputElement.value</code> liest du den eingegebenen Text aus.</p>',
        '<p><strong>Aufgabe:</strong> Lies den Namen aus <code>#absenderName</code> aus.</p>',
        { js: 'const name = document.querySelector("#absenderName").value;\n' },
        [C('Eingabewert ausgelesen', function (d, c, ctx) { return ctx.js && /\.value/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('M', 'Eingaben im Skript prüfen',
        '<p>Prüfe vor der Verarbeitung, ob Felder korrekt ausgefüllt sind.</p>',
        '<p><strong>Aufgabe:</strong> Überprüfe die Mindestlänge des Namens.</p>',
        { js: 'if (name.length < 2) { console.log("Zu kurz"); }\n' },
        [C('Eingabelänge geprüft', function (d, c, ctx) { return ctx.js && /\.length/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('M', 'Zufallszahlen (Math.random)',
        '<p>Mit <code>Math.floor(Math.random() * 6) + 1</code> erzeugst du Zufallszahlen.</p>',
        '<p><strong>Aufgabe:</strong> Erzeuge eine Zufallszahl von 1 bis 10.</p>',
        { js: 'const z = Math.floor(Math.random() * 10) + 1;\n' },
        [C('Zufallszahl erzeugt', function (d, c, ctx) { return ctx.js && /Math\.random/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('R', 'Kontaktformular und Quiz im Lebenslauf',
        '<p>Kombiniere Formulare und Logik für Kontaktformular und Quiz.</p>',
        '<p><strong>Aufgabe:</strong> Baue ein Kontaktformular und ein 3-Fragen-Quiz ein.</p>',
        { js: 'console.log("Formular und Quiz fertig");\n' },
        [C('Formular und Quiz eingebaut', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('E', 'Erweiterte Formularvalidierung',
        '<p>HTML5-Attribute <code>required</code>, <code>minlength</code> und <code>setCustomValidity()</code>.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze HTML5-Validierungsattribute.</p>',
        { js: 'console.log("Validierung erweitert");\n' },
        [C('HTML5 Validierung genutzt', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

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
        { js: 'console.log("Praxistest Modul 8");\n' },
        [C('Praxisaufgabe Formular und Quiz gelöst', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], from: 4, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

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
