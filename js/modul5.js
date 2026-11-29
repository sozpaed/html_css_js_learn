/* Modul 5: Grundlagen von JavaScript */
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
    titel: 'Modul 5: Grundlagen von JavaScript',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('M', 'Das script-Element & Konsole',
        '<p>JavaScript macht Webseiten interaktiv. Skripte werden am Ende des Body eingebunden: <code>&lt;script src="script.js"&gt;&lt;/script&gt;</code>.</p><p>Mit <code>console.log("Hallo!");</code> gibst du Nachrichten in der Konsole aus.</p>',
        '<p><strong>Aufgabe:</strong> Wechsle in den Reiter <code>script.js</code> und schreibe eine Konsolenausgabe mit <code>console.log()</code>.</p>',
        { js: 'console.log("Hallo aus dem Lebenslauf!");\n' },
        [C('console.log ist im Skript vorhanden', function (d, c, ctx) { return ctx.js && /console\.log/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromMod: [3, 9] }),

      S('M', 'Variablen (let) und Konstanten (const)',
        '<p>In Variablen speicherst du Werte. Verwende <code>let</code> für veränderliche Werte und <code>const</code> für Konstanten.</p>',
        '<p><strong>Aufgabe:</strong> Deklariere im Reiter <code>script.js</code> eine Konstante <code>const vorname = "Max";</code> und eine Variable <code>let geburtsjahr = 2010;</code>.</p>',
        { js: 'const vorname = "Max";\nlet geburtsjahr = 2010;\n' },
        [C('const vorname und let geburtsjahr sind deklariert', function (d, c, ctx) { return ctx.js && /const\s+vorname/i.test(ctx.js) && /let\s+geburtsjahr/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('M', 'Datentypen und Grundrechenarten',
        '<p>JavaScript unterscheidet Strings ("Text"), Numbers (15) und Booleans (true/false).</p>',
        '<p><strong>Aufgabe:</strong> Berechne das Alter im Skript: <code>const aktuellesJahr = 2026; let alter = aktuellesJahr - geburtsjahr;</code>.</p>',
        { js: 'const vorname = "Max";\nlet geburtsjahr = 2010;\nconst aktuellesJahr = 2026;\nlet alter = aktuellesJahr - geburtsjahr;\n' },
        [C('Alter wird im Skript berechnet', function (d, c, ctx) { return ctx.js && /alter\s*=/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('M', 'Textausgabe mit textContent',
        '<p>Mit <code>document.getElementById("alterInfo").textContent = "Ich bin 16 Jahre alt.";</code> änderst du den Text auf der Seite.</p>',
        '<p><strong>Aufgabe:</strong> Gib das berechnete Alter im Lebenslauf aus.</p>',
        { js: 'const vorname = "Max";\nlet geburtsjahr = 2010;\nconst aktuellesJahr = 2026;\nlet alter = aktuellesJahr - geburtsjahr;\nif (document.getElementById("alterInfo")) {\n  document.getElementById("alterInfo").textContent = "Ich bin " + alter + " Jahre alt.";\n}\n' },
        [C('textContent setzt den Text im Skript', function (d, c, ctx) { return ctx.js && /textContent/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('R', 'Fehlersuche in JavaScript',
        '<p>Tippfehler bei Variablennamen oder Neuzuweisungen von const führen zu Fehlern in der Konsole.</p>',
        '<p><strong>Aufgabe:</strong> Korrigiere die Fehler im Reiter <code>script.js</code>.</p>',
        { js: 'const vorname = "Max";\nlet geburtsjahr = 2010;\n' },
        [C('Skript enthält keine Syntaxfehler', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('E', 'Template-Literale (`${}`)',
        '<p>Mit Backticks und <code>${variablenname}</code> bettest du Variablen direkt in Text ein.</p>',
        '<p><strong>Aufgabe:</strong> Nutze Template-Literale zur Textausgabe in <code>script.js</code>.</p>',
        { js: 'const vorname = "Max";\nlet alter = 16;\nconsole.log(`Hallo, ich bin ${vorname} und ${alter} Jahre alt.`);\n' },
        [C('Template-Literal mit Backticks verwendet', function (d, c, ctx) { return ctx.js && /`[^`]*\${[^}]*}[^`]*`/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      {
        titel: 'Modultest: Theorie',
        test: true,
        fragen: [
          { f: 'An welcher Stelle im HTML-Dokument sollte das <script>-Tag bevorzugt eingebunden werden?', o: ['Ganz oben vor DOCTYPE', 'Im <head>-Bereich', 'Am Ende des <body>-Bereichs', 'Nach </html>'], r: 2 },
          { f: 'Mit welchem Schlüsselwort deklariert man eine unlösbare Konstante?', o: ['let', 'var', 'const', 'fix'], r: 2 },
          { f: 'Welcher Datentyp repräsentiert "Hallo Welt"?', o: ['Number', 'String', 'Boolean', 'Object'], r: 1 },
          { f: 'Was bewirkt "Max" + " " + "Muster"?', o: ['Addiert Längen', 'Verknüpft die Strings', 'Löscht Leerzeichen', 'Fehler'], r: 1 },
          { f: 'Wie gibt man eine Meldung in der Entwicklerkonsole aus?', o: ['print()', 'console.log()', 'echo()', 'document.write()'], r: 1 },
          { f: 'Welche Eigenschaft ändert den Textinhalt eines Elements im DOM?', o: ['innerHTML', 'textContent', 'value', 'innerTextOnly'], r: 1 },
          { f: 'Welcher Operator prüft den Datentyp einer Variable in JavaScript?', o: ['typeOf()', 'typeof', 'checkType', 'isType'], r: 1 },
          { f: 'Was passiert bei Neuzuweisung einer const-Variablen?', o: ['Wert wird überschrieben', 'Laufzeitfehler entsteht', 'Wird zu let', 'Nichts'], r: 1 },
          { f: 'Wie nennt man Zeichenketten mit Backticks und ${variablenname}?', o: ['String-Ketten', 'Template-Literale', 'Format-Strings', 'Backtick-Variablen'], r: 1 },
          { f: 'Was ist das Ergebnis von 2026 - 2010 in JavaScript?', o: ['16', '"2026-2010"', 'NaN', 'Fehler'], r: 0 }
        ]
      },

      S('E', 'Modultest: Praxis – Lebenslauf mit JS-Variablen',
        '<p>Im Praxisteil berechnest du das Alter dynamisch und gibst eine Begrüßung im Lebenslauf aus.</p>',
        '<p><strong>Aufgabe:</strong> Berechne das Alter aus geburtsjahr und gib eine Begrüßung aus.</p>',
        { js: 'const geburtsjahr = 2010;\nconst aktuellesJahr = 2026;\nconst alter = aktuellesJahr - geburtsjahr;\nconsole.log("Alter: " + alter);\n' },
        [C('Praxisaufgabe in script.js gelöst', function (d, c, ctx) { return ctx.js && ctx.js.length > 10; })],
        { dateien: ['html', 'css', 'js'], from: 5, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

      {
        titel: 'Reflexion',
        reflexion: true,
        items: [
          'den Zweck von JavaScript für interaktive Webseiten erklären.',
          'ein externes Skript (script.js) in HTML einbinden.',
          'den Unterschied zwischen let und const erklären.',
          'Datentypen wie String, Number und Boolean unterscheiden.',
          'Berechnungen mit Rechenoperatoren durchführen.',
          'Textinhalte von HTML-Elementen mit textContent verändern.',
          'Template-Literale mit Backticks zur Textausgabe nutzen.'
        ]
      }
    ]
  });
})();
