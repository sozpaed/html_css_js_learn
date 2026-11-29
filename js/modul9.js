/* Modul 9: Wahlprojekte (Expertenstufe) */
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

  // Wahlprojekt 1: Einmaleins-Trainer
  var P1_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Einmaleins-Trainer</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Einmaleins-Trainer</h1>\n  <div class="card">\n    <p class="aufgabe-text">Aufgabe: <span id="num1">?</span> × <span id="num2">?</span> = ?</p>\n    <p><input type="number" id="eingabe" placeholder="Dein Ergebnis"></p>\n    <p><button type="button" id="pruefenBtn">Ergebnis prüfen</button></p>\n    <p id="feedback"></p>\n    <p>Punkte: <strong id="punkteSpan">0</strong></p>\n  </div>\n  <script src="script.js"></script>\n</body>\n</html>';
  var P1_CSS = 'body { font-family: sans-serif; padding: 1.5rem; background: #f8fafc; color: #1e293b; }\nh1 { color: #0284c7; margin-bottom: 1rem; }\n.card { background: #ffffff; border: 1px solid #cbd5e1; padding: 1.5rem; border-radius: 8px; max-width: 400px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\n.aufgabe-text { font-size: 1.3rem; font-weight: bold; margin-bottom: 1rem; }\ninput { font-size: 1.1rem; padding: 0.4rem 0.6rem; border: 1px solid #cbd5e1; border-radius: 4px; width: 100%; box-sizing: border-box; }\nbutton { background: #0284c7; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; font-weight: bold; cursor: pointer; margin-top: 0.5rem; width: 100%; }\nbutton:hover { background: #0369a1; }\n#feedback { font-weight: bold; margin-top: 1rem; }\n';
  var P1_JS = 'let z1 = 0, z2 = 0, punkte = 0;\nfunction neueAufgabe() {\n  z1 = Math.floor(Math.random() * 10) + 1;\n  z2 = Math.floor(Math.random() * 10) + 1;\n  document.getElementById("num1").textContent = z1;\n  document.getElementById("num2").textContent = z2;\n  document.getElementById("eingabe").value = "";\n}\ndocument.getElementById("pruefenBtn").addEventListener("click", function() {\n  const eingabe = parseInt(document.getElementById("eingabe").value, 10);\n  const feedback = document.getElementById("feedback");\n  if (eingabe === z1 * z2) {\n    punkte++;\n    feedback.textContent = "✓ Richtig! Gut gemacht.";\n    feedback.style.color = "green";\n  } else {\n    feedback.textContent = `❌ Leider falsch. Richtig wäre ${z1 * z2} gewesen.`;\n    feedback.style.color = "red";\n  }\n  document.getElementById("punkteSpan").textContent = punkte;\n  neueAufgabe();\n});\nneueAufgabe();\n';

  // Wahlprojekt 2: ggT-Rechner
  var P2_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>ggT-Rechner</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>ggT-Rechner</h1>\n  <div class="card">\n    <p><label for="zahl1">Zahl 1:</label> <input type="number" id="zahl1" value="24"></p>\n    <p><label for="zahl2">Zahl 2:</label> <input type="number" id="zahl2" value="36"></p>\n    <p><button type="button" id="berechnenBtn">ggT berechnen</button></p>\n    <p id="ergebnis"></p>\n  </div>\n  <script src="script.js"></script>\n</body>\n</html>';
  var P2_CSS = 'body { font-family: sans-serif; padding: 1.5rem; background: #f8fafc; }\nh1 { color: #d97706; }\n.card { background: white; border: 1px solid #cbd5e1; padding: 1.5rem; border-radius: 8px; max-width: 400px; }\ninput { font-size: 1rem; padding: 0.3rem 0.5rem; border: 1px solid #cbd5e1; border-radius: 4px; }\nbutton { background: #d97706; color: white; border: none; padding: 0.6rem 1rem; border-radius: 6px; cursor: pointer; font-weight: bold; }\n#ergebnis { font-weight: bold; margin-top: 1rem; color: #b45309; }\n';
  var P2_JS = 'document.getElementById("berechnenBtn").addEventListener("click", function() {\n  let a = parseInt(document.getElementById("zahl1").value, 10);\n  let b = parseInt(document.getElementById("zahl2").value, 10);\n  if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {\n    document.getElementById("ergebnis").textContent = "Bitte zwei positive Zahlen eingeben.";\n    return;\n  }\n  const origA = a, origB = b;\n  while (b !== 0) {\n    let temp = b;\n    b = a % b;\n    a = temp;\n  }\n  document.getElementById("ergebnis").textContent = `Der ggT von ${origA} und ${origB} ist ${a}.`;\n});\n';

  // Wahlprojekt 3: Notenschnitt-Rechner
  var P3_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Notenschnitt-Rechner</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Notenschnitt-Rechner</h1>\n  <div class="card">\n    <p><label for="fach">Fach:</label> <input type="text" id="fach" placeholder="z. B. Mathematik"></p>\n    <p><label for="note">Note (1-6):</label> <input type="number" id="note" min="1" max="6" step="1"></p>\n    <p><button type="button" id="addBtn">Note hinzufügen</button></p>\n    <ul id="notenListe"></ul>\n    <p class="schnitt-p">Durchschnitt: <strong id="schnittAnzeige">-</strong></p>\n  </div>\n  <script src="script.js"></script>\n</body>\n</html>';
  var P3_CSS = 'body { font-family: sans-serif; padding: 1.5rem; background: #f8fafc; }\nh1 { color: #9333ea; }\n.card { background: white; border: 1px solid #cbd5e1; padding: 1.5rem; border-radius: 8px; max-width: 450px; }\nbutton { background: #9333ea; color: white; border: none; padding: 0.6rem 1rem; border-radius: 6px; cursor: pointer; font-weight: bold; }\nul { list-style-type: square; margin-left: 1.2rem; margin-top: 1rem; }\n.schnitt-p { font-size: 1.1rem; margin-top: 1rem; }\n';
  var P3_JS = 'const noten = [];\ndocument.getElementById("addBtn").addEventListener("click", function() {\n  const fach = document.getElementById("fach").value.trim() || "Fach";\n  const noteVal = parseFloat(document.getElementById("note").value);\n  if (isNaN(noteVal) || noteVal < 1 || noteVal > 6) {\n    alert("Bitte eine Note zwischen 1 und 6 eingeben.");\n    return;\n  }\n  noten.push(noteVal);\n  const li = document.createElement("li");\n  li.textContent = `${fach}: Note ${noteVal}`;\n  document.getElementById("notenListe").appendChild(li);\n  let summe = 0;\n  for (let i = 0; i < noten.length; i++) { summe += noten[i]; }\n  const schnitt = Math.round((summe / noten.length) * 100) / 100;\n  document.getElementById("schnittAnzeige").textContent = schnitt;\n  document.getElementById("note").value = "";\n});\n';

  // Wahlprojekt 4: Zahlenraten
  var P4_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Zahlenraten</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Zahlenraten (1 bis 100)</h1>\n  <div class="card">\n    <p>Ich habe mir eine Zahl zwischen 1 und 100 gemerkt.</p>\n    <p><input type="number" id="tippInput" placeholder="Dein Tipp"></p>\n    <p><button type="button" id="ratenBtn">Raten</button></p>\n    <p id="spielHinweis"></p>\n    <p>Versuche: <span id="versucheSpan">0</span></p>\n  </div>\n  <script src="script.js"></script>\n</body>\n</html>';
  var P4_CSS = 'body { font-family: sans-serif; padding: 1.5rem; background: #f8fafc; }\nh1 { color: #e34f26; }\n.card { background: white; border: 1px solid #cbd5e1; padding: 1.5rem; border-radius: 8px; max-width: 400px; }\nbutton { background: #e34f26; color: white; border: none; padding: 0.6rem 1rem; border-radius: 6px; cursor: pointer; font-weight: bold; }\n#spielHinweis { font-weight: bold; margin-top: 0.8rem; }\n';
  var P4_JS = 'let geheimeZahl = Math.floor(Math.random() * 100) + 1;\nlet versuche = 0;\ndocument.getElementById("ratenBtn").addEventListener("click", function() {\n  const tipp = parseInt(document.getElementById("tippInput").value, 10);\n  const hinweis = document.getElementById("spielHinweis");\n  if (isNaN(tipp)) return;\n  versuche++;\n  document.getElementById("versucheSpan").textContent = versuche;\n  if (tipp < geheimeZahl) {\n    hinweis.textContent = "Zu niedrig! Versuche eine höhere Zahl.";\n    hinweis.style.color = "orange";\n  } else if (tipp > geheimeZahl) {\n    hinweis.textContent = "Zu hoch! Versuche eine niedrigere Zahl.";\n    hinweis.style.color = "orange";\n  } else {\n    hinweis.textContent = `✓ Richtig! Du hast die Zahl ${geheimeZahl} mit ${versuche} Versuchen erraten.`;\n    hinweis.style.color = "green";\n  }\n});\n';

  // Wahlprojekt 5: Stein-Schere-Papier
  var P5_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Stein - Schere - Papier</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Stein - Schere - Papier</h1>\n  <div class="card">\n    <p>Wähle deine Geste:</p>\n    <p class="wahl-btns">\n      <button type="button" data-wahl="Stein">🪨 Stein</button>\n      <button type="button" data-wahl="Schere">✂️ Schere</button>\n      <button type="button" data-wahl="Papier">📄 Papier</button>\n    </p>\n    <p id="ergebnisText"></p>\n  </div>\n  <script src="script.js"></script>\n</body>\n</html>';
  var P5_CSS = 'body { font-family: sans-serif; padding: 1.5rem; background: #f8fafc; }\nh1 { color: #0284c7; }\n.card { background: white; border: 1px solid #cbd5e1; padding: 1.5rem; border-radius: 8px; max-width: 450px; }\n.wahl-btns { display: flex; gap: 0.5rem; }\n.wahl-btns button { background: #0284c7; color: white; border: none; padding: 0.6rem 1rem; border-radius: 6px; cursor: pointer; font-size: 1rem; font-weight: bold; }\n.wahl-btns button:hover { background: #0369a1; }\n#ergebnisText { font-weight: bold; font-size: 1.1rem; margin-top: 1rem; }\n';
  var P5_JS = 'const optionen = ["Stein", "Schere", "Papier"];\ndocument.querySelectorAll(".wahl-btns button").forEach(function(btn) {\n  btn.addEventListener("click", function() {\n    const spielerWahl = btn.getAttribute("data-wahl");\n    const compWahl = optionen[Math.floor(Math.random() * 3)];\n    const erg = document.getElementById("ergebnisText");\n    if (spielerWahl === compWahl) {\n      erg.textContent = `Unentschieden! Beide wählten ${spielerWahl}.`;\n      erg.style.color = "gray";\n    } else if (\n      (spielerWahl === "Stein" && compWahl === "Schere") ||\n      (spielerWahl === "Schere" && compWahl === "Papier") ||\n      (spielerWahl === "Papier" && compWahl === "Stein")\n    ) {\n      erg.textContent = `Gewonnen! ${spielerWahl} schlägt ${compWahl}.`;\n      erg.style.color = "green";\n    } else {\n      erg.textContent = `Verloren! Computer wählte ${compWahl}.`;\n      erg.style.color = "red";\n    }\n  });\n});\n';

  window.MODULES.push({
    titel: 'Modultest 9: Wahlprojekte (Expertenstufe)',
    gruppen: { E: 'E - Expertenprojekte', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('E', 'Wahlprojekt 1: Einmaleins-Trainer',
        '<p><strong>Projekt 1: Einmaleins-Trainer</strong><br>Erzeuge zwei Zufallszahlen von 1 bis 10. Der Benutzer gibt das Produkt ein. Prüfe das Ergebnis und zähle Punkte.</p>',
        '<p><strong>Aufgabe:</strong> Programmiere den Einmaleins-Trainer mit HTML, CSS und JavaScript.</p>',
        { html: P1_HTML, css: P1_CSS, js: P1_JS },
        [C('Einmaleins-Trainer in HTML, CSS und JS strukturiert', function (d, c, ctx) { return ctx.js && /Math\.random/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'] }),

      S('E', 'Wahlprojekt 2: ggT-Rechner',
        '<p><strong>Projekt 2: Größter gemeinsamer Teiler (ggT)</strong><br>Berechne den ggT zweier Zahlen mit einer Schleife (Euklidischer Algorithmus).</p>',
        '<p><strong>Aufgabe:</strong> Erstelle Eingabefelder und berechne den ggT mit einer Schleife.</p>',
        { html: P2_HTML, css: P2_CSS, js: P2_JS },
        [C('ggT-Rechner in HTML, CSS und JS programmiert', function (d, c, ctx) { return ctx.js && /%/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'] }),

      S('E', 'Wahlprojekt 3: Notenschnitt-Rechner (Erweitert)',
        '<p><strong>Projekt 3: Dynamischer Notenschnitt-Rechner</strong><br>Beliebig viele Noten eingeben, Gesamtschnitt berechnen und anzeigen.</p>',
        '<p><strong>Aufgabe:</strong> Programmiere eine dynamische Noteneingabe mit Array-Speicherung.</p>',
        { html: P3_HTML, css: P3_CSS, js: P3_JS },
        [C('Notenrechner umgesetzt', function (d, c, ctx) { return ctx.js && /Math\.round/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'] }),

      S('E', 'Wahlprojekt 4: Zahlenraten-Spiel',
        '<p><strong>Projekt 4: Zahlenraten (1 bis 100)</strong><br>Geheime Zahl erraten mit Rückmeldung "Zu hoch!", "Zu niedrig!" oder "Richtig!".</p>',
        '<p><strong>Aufgabe:</strong> Programmiere das Zahlenraten-Spiel in index.html, style.css und script.js.</p>',
        { html: P4_HTML, css: P4_CSS, js: P4_JS },
        [C('Zahlenraten-Spiel programmiert', function (d, c, ctx) { return ctx.js && /Math\.random/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'] }),

      S('E', 'Wahlprojekt 5: Stein-Schere-Papier',
        '<p><strong>Projekt 5: Stein - Schere - Papier</strong><br>Gegen den Computer spielen mit zufälliger Wahl per Math.random().</p>',
        '<p><strong>Aufgabe:</strong> Programmiere Stein-Schere-Papier.</p>',
        { html: P5_HTML, css: P5_CSS, js: P5_JS },
        [C('Stein-Schere-Papier programmiert', function (d, c, ctx) { return ctx.js && /addEventListener/i.test(ctx.js); })],
        { dateien: ['html', 'css', 'js'] }),

      {
        titel: 'Modultest: Theorie',
        test: true,
        fragen: [
          { f: 'Was berechnet der Euklidische Algorithmus?', o: ['Quersumme', 'Größten gemeinsamen Teiler (ggT)', 'Quadratwurzel', 'Notenschnitt'], r: 1 },
          { f: 'Welcher Modulo-Operator % liefert den Rest der Ganzzahldivision (10 % 3)?', o: ['1', '3', '0', '3.33'], r: 0 },
          { f: 'Wie beendet man eine while-Schleife vorzeitig?', o: ['stop', 'exit', 'break', 'end'], r: 2 },
          { f: 'Welche Methode wandelt "42" in eine Ganzzahl um?', o: ['parseInt("42")', 'parseFloat("42")', 'Number.toInt("42")', 'String.toInt("42")'], r: 0 },
          { f: 'Wie speichert man Daten dauerhaft im Browser?', o: ['sessionStorage', 'localStorage.setItem("punkte", punkte)', 'document.cookie', 'RAM'], r: 1 },
          { f: 'Welcher Ansatz wählt zufällig eine Option von 0 bis 2?', o: ['Math.floor(Math.random() * 3)', 'Math.random(3)', 'Math.choose()', 'randomChoice()'], r: 0 },
          { f: 'Was bedeutet (versuche === 0)?', o: ['Keine Versuche mehr übrig (Spielende)', 'Spiel beginnt gerade', 'Versuche werden hochgezählt', 'Fehler'], r: 0 },
          { f: 'Wie leert man den Inhalt eines Ergebnisfeldes im DOM?', o: ['resultDiv.textContent = ""', 'resultDiv.delete()', 'resultDiv.remove()', 'resultDiv.clear()'], r: 0 },
          { f: 'Warum werden Formulareingaben immer als String geliefert?', o: ['Standard von HTML-Inputs; für Zahlen muss parseInt/parseFloat genutzt werden', 'Nur Buchstaben erlaubt', 'Stimmt nicht', 'Sicherheitsgründe'], r: 0 },
          { f: 'Welcher Schritt bildet den Kern jedes Programmierprojekts?', o: ['Direkt lostippen', 'Problem analysieren, Logik planen, schrittweise bauen & testen', 'Nur CSS schreiben', 'Keine Kommentare nutzen'], r: 1 }
        ]
      },

      S('E', 'Modultest: Praxis – Wahlprojekt umsetzen',
        '<p>Im Praxisteil wählst du eines der fünf Wahlprojekte und erstellst eine funktionierende Webanwendung mit HTML, CSS und JavaScript.</p>',
        '<p><strong>Aufgabe:</strong> Programmiere dein gewähltes Wahlprojekt vollständig.</p>',
        { html: P1_HTML, css: P1_CSS, js: P1_JS },
        [C('Wahlprojekt fertiggestellt', function (d, c, ctx) { return ctx.js && ctx.js.length > 5; })],
        { dateien: ['html', 'css', 'js'], from: 4, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

      {
        titel: 'Reflexion',
        reflexion: true,
        items: [
          'eine komplexe Programmieraufgabe selbstständig in Schritte zerlegen.',
          'Zufall und Schleifen für interaktive Spiele einsetzen.',
          'mathematische Algorithmen in JavaScript programmieren.',
          'Formulareingaben verarbeiten, auswerten und Rückmeldung geben.',
          'den Code übersichtlich mit Funktionen und Kommentaren strukturieren.',
          'Fehler eigenständig mithilfe der Konsole suchen und beheben.'
        ]
      }
    ]
  });
})();
