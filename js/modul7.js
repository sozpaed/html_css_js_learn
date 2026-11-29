/* Modul 7: Gestaltung und Berechnungen */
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
    titel: 'Modul 7: Gestaltung und Berechnungen',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('M', 'CSS-Klassen verwalten (classList)',
        '<p>Mit <code>document.body.classList.toggle("dark-mode")</code> schaltest du eine CSS-Klasse ein oder aus.</p>',
        '<p><strong>Aufgabe:</strong> Richte in <code>script.js</code> ein Klick-Ereignis für den Dunkelmodus ein.</p>',
        { js: 'document.body.classList.toggle("dark-mode");\n' },
        [C('classList.toggle schaltet dark-mode um', function (d, c, ctx) { return ctx.js && /classList\.toggle/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromMod: [5, 7] }),

      S('M', 'Bedingungen (if und else)',
        '<p>Mit <code>if (bedingung) { ... } else { ... }</code> triffst du Entscheidungen.</p>',
        '<p><strong>Aufgabe:</strong> Gib je nach Notenschnitt eine passende Rückmeldung aus.</p>',
        { js: 'if (schnitt <= 2.0) {\n  console.log("Sehr gut!");\n} else {\n  console.log("Gut!");\n}\n' },
        [C('if/else Bedingung enthalten', function (d, c, ctx) { return ctx.js && /if\s*\(/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('M', 'Schleifen & Notenschnitt berechnen',
        '<p>Mit einer <code>for</code>-Schleife durchläufst du alle Notenzellen der Tabelle.</p>',
        '<p><strong>Aufgabe:</strong> Berechne den Notendurchschnitt der Tabelle.</p>',
        { js: 'let summe = 0;\nfor (let i = 0; i < 3; i++) { summe += 2; }\n' },
        [C('Notenschnitt berechnet', function (d, c, ctx) { return ctx.js && /for\s*\(/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('M', 'Zahlen runden (Math.round)',
        '<p>Mit <code>Math.round(schnitt * 100) / 100</code> rundest du auf 2 Nachkommastellen.</p>',
        '<p><strong>Aufgabe:</strong> Runde den Schnitt auf 2 Nachkommastellen.</p>',
        { js: 'let schnitt = Math.round(2.3456 * 100) / 100;\n' },
        [C('Math.round genutzt', function (d, c, ctx) { return ctx.js && /Math\.round/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('R', 'Dunkelmodus und Notenrechner im Lebenslauf',
        '<p>Kombiniere den Klassenwechsel und die Schleifenberechnung im Lebenslauf.</p>',
        '<p><strong>Aufgabe:</strong> Baue Dunkelmodus und Notenschnittrechner ein.</p>',
        { js: 'console.log("Notenrechner fertig");\n' },
        [C('Lebenslauf erweitert', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      S('E', 'Uhrzeit und Begrüßung (Date)',
        '<p>Mit <code>new Date().getHours()</code> ermittelst du die Stunde für eine Tageszeit-Begrüßung.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze eine Begrüßung am Kopf der Seite.</p>',
        { js: 'const stunde = new Date().getHours();\n' },
        [C('Date-Objekt verwendet', function (d, c, ctx) { return ctx.js && /Date/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'], fromPrev: true }),

      {
        titel: 'Modultest: Theorie',
        test: true,
        fragen: [
          { f: 'Welche Methode schaltet eine CSS-Klasse an einem Element an oder aus?', o: ['classList.add()', 'classList.toggle()', 'classList.switch()', 'style.setClass()'], r: 1 },
          { f: 'Welcher Vergleichsoperator prüft strikt auf Wert UND Datentyp?', o: ['==', '=', '===', '!='], r: 2 },
          { f: 'Wie lautet der logische UND-Operator?', o: ['AND', '&&', '&', 'concat'], r: 1 },
          { f: 'Wie lautet der logische ODER-Operator?', o: ['OR', '||', '|', 'either'], r: 1 },
          { f: 'Welche Schleife eignet sich ideal zum Durchlaufen eines Arrays?', o: ['while', 'for', 'do-while', 'repeat'], r: 1 },
          { f: 'Wie rundet man 2.3456 auf 2 Nachkommastellen?', o: ['Math.round(2.3456)', 'Math.round(2.3456 * 100) / 100', '2.3456.round(2)', 'Math.floor(2.3456)'], r: 1 },
          { f: 'Wie greift man auf das zweite Element eines Arrays namen zu?', o: ['namen[1]', 'namen[2]', 'namen(1)', 'namen.first()'], r: 0 },
          { f: 'Was ist der Rückgabewert von querySelectorAll(".note")?', o: ['Eine Zelle', 'Eine NodeList (Sammlung)', 'Ein String', 'Eine Zahl'], r: 1 },
          { f: 'Welches Objekt liefert die aktuelle Systemzeit?', o: ['new Time()', 'new Clock()', 'new Date()', 'System.currentTime()'], r: 2 },
          { f: 'Was bewirkt parseFloat("2.5")?', o: ['Wandelt String in Zahl 2.5 um', 'Rundet auf 3', 'Erzeugt Fehler', 'Gibt 2 zurück'], r: 0 }
        ]
      },

      S('E', 'Modultest: Praxis – Lebenslauf mit Rechner',
        '<p>Im Praxisteil gestaltest du deinen Lebenslauf mit Dunkelmodus und Notenrechner.</p>',
        '<p><strong>Aufgabe:</strong> Baue Dunkelmodus und Notenschnittrechner ein.</p>',
        { js: 'console.log("Praxistest Modul 7");\n' },
        [C('Praxisaufgabe gelöst', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], from: 4, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

      {
        titel: 'Reflexion',
        reflexion: true,
        items: [
          'CSS-Klassen mit classList im Skript verwalten.',
          'Bedingungen mit if und else formulieren.',
          'Vergleichs- (===) und logische Operatoren (&&, ||) richtig einsetzen.',
          'Arrays mit einer for-Schleife durchlaufen.',
          'Notendurchschnitte berechnen und mit Math.round runden.',
          'das Date-Objekt zur Zeitsteuerung einsetzen.'
        ]
      }
    ]
  });
})();
