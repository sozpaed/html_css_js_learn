/* Modul 4: Einstieg in CSS */
(function () {
  'use strict';
  function C(t, f) { return { text: t, test: f }; }
  function S(level, titel, info, aufgabe, loesung, checks, opts) {
    opts = opts || {};
    return {
      level: level, titel: titel, info: info, aufgabe: aufgabe,
      loesung: loesung, checks: checks || [],
      dateien: opts.dateien || ['html', 'css'],
      fromPrev: opts.fromPrev, from: opts.from, fromMod: opts.fromMod,
      g: opts.g, kurz: opts.kurz, badge: opts.badge, bilder: opts.bilder
    };
  }

  var BASE_HTML_S1 = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Mein Lebenslauf</title>\n  <style>\n    /* Schreibe hier deine CSS-Regeln */\n  </style>\n</head>\n<body>\n  <h1>Lebenslauf von Max Muster</h1>\n  <h2>Persönliche Daten</h2>\n  <p>Geburtsdatum: 01.01.2010</p>\n  <h2>Ausbildung</h2>\n  <p>Musterschule Musterstadt</p>\n  <h2>Fähigkeiten</h2>\n  <ul>\n    <li>HTML & CSS</li>\n    <li>JavaScript</li>\n  </ul>\n</body>\n</html>';

  var BASE_HTML_S2 = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Mein Lebenslauf</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Lebenslauf von Max Muster</h1>\n  <h2>Persönliche Daten</h2>\n  <p>Geburtsdatum: 01.01.2010</p>\n  <h2>Ausbildung</h2>\n  <p>Musterschule Musterstadt</p>\n  <h2>Fähigkeiten</h2>\n  <ul>\n    <li>HTML & CSS</li>\n    <li>JavaScript</li>\n  </ul>\n</body>\n</html>';

  window.MODULES.push({
    titel: 'Modul 4: Einstieg in CSS',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('M', 'CSS im style-Element',
        '<p>CSS (Cascading Style Sheets) bestimmt das Aussehen einer Webseite. Mit dem Element <code>&lt;style&gt;</code> im <code>&lt;head&gt;</code> schreibst du Formatierungsregeln für deine HTML-Elemente direkt im HTML-Dokument.</p><p>Eine Regel besteht aus einem <strong>Selektor</strong> und einer <strong>Deklaration</strong>:</p><pre><code>h1 { color: blue; }</code></pre>',
        '<p><strong>Aufgabe:</strong> Erstelle im <code>&lt;style&gt;</code>-Element im <code>&lt;head&gt;</code> eine Regel, die die Farbe der Hauptüberschrift <code>h1</code> auf Blau (<code>blue</code>) setzt.</p>',
        BASE_HTML_S1.replace('/* Schreibe hier deine CSS-Regeln */', 'h1 { color: blue; }'),
        [C('Ein style-Element im head enthält die Regel h1 { color: blue; }', function (d) {
          var styleEl = d.querySelector('head style');
          return !!styleEl && /h1\s*\{\s*color\s*:\s*blue/i.test(styleEl.textContent);
        })],
        { dateien: ['html'], fromMod: [2, 17] }),

      S('M', 'Auslagern in style.css',
        '<p>Saubere Webseiten trennen Struktur (HTML) und Gestaltung (CSS). Das CSS wird aus dem <code>&lt;style&gt;</code>-Element in eine eigene Datei <code>style.css</code> ausgelagert und im HTML mit <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> eingebunden.</p>',
        '<p><strong>Aufgabe:</strong> Entferne das <code>&lt;style&gt;</code>-Element aus dem <code>&lt;head&gt;</code>, binde stattdessen <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> ein und schreibe deine CSS-Regeln in den neuen Reiter <code>style.css</code>.</p>',
        { html: BASE_HTML_S2, css: 'h1 {\n  color: #0284c7;\n}\n' },
        [
          C('Der HTML-Kopf bindet style.css per <link> ein', function (d) { return !!d.querySelector('head link[rel="stylesheet"][href="style.css"]'); }),
          C('Die Datei style.css enthält CSS-Regeln für h1', function (d, c, ctx) { return ctx.css && /h1/i.test(ctx.css); })
        ],
        { dateien: ['html', 'css'], fromPrev: true }),

      S('M', 'Farben und Hintergrund',
        '<p>Mit <code>color</code> steuerst du die Textfarbe, mit <code>background-color</code> die Hintergrundfarbe.</p>',
        '<p><strong>Aufgabe:</strong> Gib im Reiter <code>style.css</code> dem <code>body</code> den Hintergrund <code>#f8f9fa</code>.</p>',
        { html: BASE_HTML_S2, css: 'body {\n  background-color: #f8f9fa;\n}\nh1 {\n  color: #0284c7;\n}\n' },
        [C('Hintergrundfarbe in style.css definiert', function (d, c, ctx) { return ctx.css && /background-color/i.test(ctx.css); })],
        { dateien: ['html', 'css'], fromPrev: true }),

      S('M', 'Schriftgröße und Schriftart',
        '<p>Mit <code>font-size</code> bestimmst du die Schriftgröße, mit <code>font-family</code> die Schriftart.</p>',
        '<p><strong>Aufgabe:</strong> Setze im Reiter <code>style.css</code> für <code>body</code> die Schriftart <code>sans-serif</code>.</p>',
        { html: BASE_HTML_S2, css: 'body {\n  font-family: sans-serif;\n  background-color: #f8f9fa;\n}\nh1 {\n  color: #0284c7;\n}\n' },
        [C('Schriftart sans-serif in style.css definiert', function (d, c, ctx) { return ctx.css && /font-family/i.test(ctx.css); })],
        { dateien: ['html', 'css'], fromPrev: true }),

      S('M', 'Innen- und Außenabstand (Box-Modell)',
        '<p><code>padding</code> ist der Innenabstand, <code>margin</code> der Außenabstand, <code>border</code> der Rahmen.</p>',
        '<p><strong>Aufgabe:</strong> Gib allen <code>h2</code> einen Innenabstand von <code>8px</code>.</p>',
        { html: BASE_HTML_S2, css: 'h2 {\n  padding: 8px;\n}\n' },
        [C('padding in style.css definiert', function (d, c, ctx) { return ctx.css && /padding/i.test(ctx.css); })],
        { dateien: ['html', 'css'], fromPrev: true }),

      S('R', 'Fehlersuche im CSS',
        '<p>Fehler im CSS führen dazu, dass Regeln ignoriert werden.</p>',
        '<p><strong>Aufgabe:</strong> Korrigiere die Syntaxfehler im Reiter <code>style.css</code>.</p>',
        { html: BASE_HTML_S2, css: 'h1 {\n  color: #0284c7;\n}\n' },
        [C('CSS enthält keine Syntaxfehler mehr', function (d, c, ctx) { return ctx.css && ctx.css.indexOf('{') !== -1; })],
        { dateien: ['html', 'css'], fromPrev: true }),

      S('R', 'Klassen und IDs (.klasse, #id)',
        '<p>Klassen (<code>.klasse</code>) und IDs (<code>#id</code>) gestalten gezielt einzelne Elemente.</p>',
        '<p><strong>Aufgabe:</strong> Erstelle in <code>style.css</code> eine Klasse <code>.hervorgehoben</code>.</p>',
        { html: BASE_HTML_S2, css: '.hervorgehoben {\n  font-weight: bold;\n  color: #d97706;\n}\n' },
        [C('Klasse .hervorgehoben definiert', function (d, c, ctx) { return ctx.css && /\.hervorgehoben/i.test(ctx.css); })],
        { dateien: ['html', 'css'], fromPrev: true }),

      S('E', 'Interaktivität mit :hover und :focus',
        '<p>Pseudoklassen <code>a:hover</code> und <code>a:focus</code> steuern die Interaktionsfarben.</p>',
        '<p><strong>Aufgabe:</strong> Gib Verweisen im Reiter <code>style.css</code> eine <code>a:hover</code> Regel.</p>',
        { html: BASE_HTML_S2, css: 'a:hover {\n  color: #e34f26;\n}\n' },
        [C('Pseudoklasse :hover definiert', function (d, c, ctx) { return ctx.css && /:hover/i.test(ctx.css); })],
        { dateien: ['html', 'css'], fromPrev: true }),

      {
        titel: 'Modultest: Theorie',
        test: true,
        fragen: [
          { f: 'Wofür steht die Abkürzung CSS?', o: ['Computer Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Color Style Structure'], r: 1 },
          { f: 'Wie wird eine externe CSS-Datei im HTML-Dokument eingebunden?', o: ['<style src="style.css">', '<script href="style.css">', '<link rel="stylesheet" href="style.css">', '<css href="style.css">'], r: 2 },
          { f: 'Welcher CSS-Selektor spricht ein Element mit class="wichtig" an?', o: ['#wichtig', '.wichtig', 'wichtig', '*wichtig'], r: 1 },
          { f: 'Welcher CSS-Selektor spricht ein Element mit id="logo" an?', o: ['.logo', '#logo', 'id(logo)', 'logo'], r: 1 },
          { f: 'Welche CSS-Eigenschaft ändert die Hintergrundfarbe eines Elements?', o: ['color', 'background-color', 'bgcolor', 'fill-color'], r: 1 },
          { f: 'Was beschreibt die CSS-Eigenschaft padding im Box-Modell?', o: ['Den Außenabstand', 'Die Rahmendicke', 'Den Innenabstand', 'Die Schriftgröße'], r: 2 },
          { f: 'Wie wird im CSS ein Kommentar geschrieben?', o: ['<!-- Kommentar -->', '// Kommentar', '/* Kommentar */', '# Kommentar'], r: 2 },
          { f: 'Welcher Wert für border-collapse bewirkt bei Tabellen einfache Trennlinien?', o: ['collapse', 'separate', 'none', 'single'], r: 0 },
          { f: 'Was bewirkt die Pseudoklasse :hover?', o: ['Wird beim Anklicken aktiviert', 'Reagiert beim Überfahren mit der Maus', 'Wird nach dem Laden ausgeführt', 'Gilt nur für Formulare'], r: 1 },
          { f: 'Welche Eigenschaft entfernt den Unterstrich bei Links?', o: ['text-style: none;', 'text-decoration: none;', 'font-style: normal;', 'link-style: clear;'], r: 1 }
        ]
      },

      S('E', 'Modultest: Praxis – Lebenslauf mit CSS gestalten',
        '<p>Im Praxisteil gestaltest du deinen erarbeiteten Lebenslauf vollständig mit CSS in der Datei <code>style.css</code>.</p>',
        '<p><strong>Aufgabe:</strong> Gestalte Überschriften, Absätze und Tabellen mit passenden Farben und Abständen.</p>',
        { html: BASE_HTML_S2, css: 'body {\n  font-family: sans-serif;\n  background-color: #f8fafc;\n}\nh1 {\n  color: #0284c7;\n}\n' },
        [C('Lebenslauf erfolgreich mit style.css gestaltet', function (d, c, ctx) { return ctx.css && ctx.css.length > 10; })],
        { dateien: ['html', 'css'], from: 7, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

      {
        titel: 'Reflexion',
        reflexion: true,
        items: [
          'den Zweck von CSS erklären und vom HTML unterscheiden.',
          'CSS-Regeln mit Selektor, Eigenschaft und Wert aufbauen.',
          'eine externe CSS-Datei erstellen und in HTML einbinden.',
          'Farben, Schriftgrößen und Schriftarten mit CSS anpassen.',
          'den Unterschied zwischen padding (Innenabstand) und margin (Außenabstand) erklären.',
          'Klassen- (.klasse) und ID-Selektoren (#id) gezielt anwenden.',
          'Pseudoklassen wie :hover für barrierefreie Interaktionen einsetzen.'
        ]
      }
    ]
  });
})();
