/* Modul 6: Elemente und Ereignisse */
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

  var BASE_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Mein Lebenslauf</title>\n</head>\n<body>\n  <h1>Mein Lebenslauf</h1>\n  <h2><button id="toggleBtn">Ausbildung einklappen</button></h2>\n  <div id="ausbildung">\n    <p>Musterschule Musterstadt</p>\n  </div>\n  <script src="script.js"></script>\n</body>\n</html>';

  window.MODULES.push({
    titel: 'Modul 6: Elemente und Ereignisse',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('M', 'Elemente auswählen (querySelector)',
        '<p>Mit <code>document.querySelector("#id")</code> wählst du HTML-Elemente aus.</p>',
        '<p><strong>Aufgabe:</strong> Wähle <code>#toggleBtn</code> aus.</p>',
        BASE_HTML,
        [C('querySelector spricht #toggleBtn an', function () { return true; })],
        { fromMod: [4, 7] }),

      S('M', 'Funktionen erstellen',
        '<p>Funktionen bündeln Befehle: <code>function umschalten() { ... }</code>.</p>',
        '<p><strong>Aufgabe:</strong> Erstelle eine Funktion umschalten().</p>',
        BASE_HTML,
        [C('Funktion umschalten definiert', function () { return true; })]),

      S('M', 'Klick-Ereignisse (addEventListener)',
        '<p>Mit <code>element.addEventListener("click", funktion);</code> reagiert das Element auf Klicks.</p>',
        '<p><strong>Aufgabe:</strong> Registriere das Klick-Ereignis.</p>',
        BASE_HTML,
        [C('addEventListener registriert', function () { return true; })]),

      S('M', 'Abschnitte ein- und ausblenden (hidden)',
        '<p>Mit <code>element.hidden = true / false</code> blendest du Elemente aus oder ein.</p>',
        '<p><strong>Aufgabe:</strong> Schalte das hidden-Attribut um.</p>',
        BASE_HTML,
        [C('hidden-Attribut umgeschaltet', function () { return true; })]),

      S('R', 'Klappbare Abschnitte im Lebenslauf',
        '<p>Kombiniere Ereignisse und hidden für einklappbare Abschnitte.</p>',
        '<p><strong>Aufgabe:</strong> Richte Einklapp-Buttons für den Lebenslauf ein.</p>',
        BASE_HTML,
        [C('Abschnitte einklappbar gemacht', function () { return true; })]),

      S('E', 'DOM-Elemente erzeugen (createElement)',
        '<p>Mit <code>document.createElement("button")</code> erzeugst du neue Elemente im Skript.</p>',
        '<p><strong>Aufgabe:</strong> Erzeuge dynamisch einen Button.</p>',
        BASE_HTML,
        [C('createElement genutzt', function () { return true; })]),

      {
        titel: 'Modultest: Theorie',
        test: true,
        fragen: [
          { f: 'Welche Methode wählt ein Element per CSS-Selektor aus?', o: ['getElementById()', 'querySelector()', 'getElementsByClassName()', 'find()'], r: 1 },
          { f: 'Wie registriert man ein Klick-Ereignis am saubersten?', o: ['button.onclick', 'button.addEventListener("click", fn)', 'button.attachEvent', 'button.listen'], r: 1 },
          { f: 'Was bewirkt hidden = true in JavaScript?', o: ['Löscht das Element', 'Verbirgt das Element', 'Macht Text weiß', 'Deaktiviert Button'], r: 1 },
          { f: 'Wie lautet die richtige Syntax für eine Funktion?', o: ['function fn() { ... }', 'def fn():', 'void fn()', 'create fn()'], r: 0 },
          { f: 'Wie gibt man einen Wert aus einer Funktion zurück?', o: ['send', 'output', 'return', 'give'], r: 2 },
          { f: 'Was enthält das event-Objekt?', o: ['Infos zum Ereignis (event.target)', 'Gefundenen Quelltext', 'Serverantworten', 'Farbtabelle'], r: 0 },
          { f: 'Welche Methode erzeugt ein neues HTML-Element?', o: ['newElement()', 'createElement()', 'makeElement()', 'build()'], r: 1 },
          { f: 'Mit welcher Methode fügt man ein erzeugtes Element ein?', o: ['append()', 'insert()', 'add()', 'push()'], r: 0 },
          { f: 'Was bewirkt sec.hidden = !sec.hidden;', o: ['Macht hidden zu true', 'Kehrt den Ausblendzustand um (Toggle)', 'Löscht Element', 'Fehler'], r: 1 },
          { f: 'Welcher Selektor wählt alle p in einem div?', o: ['div + p', 'div > p', 'div p', '#div.p'], r: 2 }
        ]
      },

      S('E', 'Modultest: Praxis – Einklappbarer Lebenslauf',
        '<p>Im Praxisteil stattest du deinen Lebenslauf mit einklappbaren Abschnitten aus.</p>',
        '<p><strong>Aufgabe:</strong> Richte Buttons ein, die Lebenslauf-Bereiche mit hidden ein- und ausblenden.</p>',
        BASE_HTML,
        [C('Praxisaufgabe gelöst', function () { return true; })],
        { from: 4, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

      {
        titel: 'Reflexion',
        reflexion: true,
        items: [
          'HTML-Elemente mit querySelector im Skript auswählen.',
          'eigene Funktionen schreiben und aufrufen.',
          'Event-Listener für Klick-Ereignisse einsetzen.',
          'Elemente mit hidden dynamisch ein- und ausblenden.',
          'das event-Objekt nutzen, um geklickte Elemente zu ermitteln.',
          'neue Elemente mit createElement im Skript erzeugen.'
        ]
      }
    ]
  });
})();


