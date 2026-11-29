/* Modul 9: Wahlprojekte (Expertenstufe) */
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

  var BASE_HTML = '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Wahlprojekt</title>\n</head>\n<body>\n  <h1>Experten-Wahlprojekt</h1>\n  <p>Wähle eines der fünf Projekte und setze es selbstständig um.</p>\n  <div id="projektArea"></div>\n  <script src="script.js"></script>\n</body>\n</html>';

  window.MODULES.push({
    titel: 'Modul 9: Wahlprojekte (Expertenstufe)',
    gruppen: { E: 'E - Expertenprojekte', T1: 'Modultest: Theorie', T2: 'Modultest: Praxis', X: 'Reflexion' },
    schritte: [
      S('E', 'Wahlprojekt 1: Einmaleins-Trainer',
        '<p><strong>Projekt 1: Einmaleins-Trainer</strong><br>Erzeuge zwei Zufallszahlen von 1 bis 10. Der Benutzer gibt das Produkt ein. Prüfe das Ergebnis und zähle Punkte.</p>',
        '<p><strong>Aufgabe:</strong> Programmiere den Einmaleins-Trainer.</p>',
        BASE_HTML,
        [C('Einmaleins-Trainer strukturiert', function () { return true; })]),

      S('E', 'Wahlprojekt 2: ggT-Rechner',
        '<p><strong>Projekt 2: Größter gemeinsamer Teiler (ggT)</strong><br>Berechne den ggT zweier Zahlen mit einer Schleife (Euklidischer Algorithmus).</p>',
        '<p><strong>Aufgabe:</strong> Erstelle zwei Eingabefelder und gib den ggT aus.</p>',
        BASE_HTML,
        [C('ggT-Rechner programmiert', function () { return true; })]),

      S('E', 'Wahlprojekt 3: Notenschnitt-Rechner (Erweitert)',
        '<p><strong>Projekt 3: Dynamischer Notenschnitt-Rechner</strong><br>Beliebig viele Noten eingeben, Gesamtschnitt berechnen und anzeigen.</p>',
        '<p><strong>Aufgabe:</strong> Programmiere eine dynamische Noteneingabe.</p>',
        BASE_HTML,
        [C('Notenrechner umgesetzt', function () { return true; })]),

      S('E', 'Wahlprojekt 4: Zahlenraten-Spiel',
        '<p><strong>Projekt 4: Zahlenraten (1 bis 100)</strong><br>Geheime Zahl erraten mit Rückmeldung "Zu hoch!", "Zu niedrig!" oder "Richtig!".</p>',
        '<p><strong>Aufgabe:</strong> Programmiere das Zahlenraten.</p>',
        BASE_HTML,
        [C('Zahlenraten-Spiel programmiert', function () { return true; })]),

      S('E', 'Wahlprojekt 5: Stein-Schere-Papier',
        '<p><strong>Projekt 5: Stein - Schere - Papier</strong><br>Gegen den Computer spielen mit zufälliger Wahl per Math.random().</p>',
        '<p><strong>Aufgabe:</strong> Programmiere Stein-Schere-Papier.</p>',
        BASE_HTML,
        [C('Stein-Schere-Papier programmiert', function () { return true; })]),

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
        '<p>Im Praxisteil wählst du eines der fünf Wahlprojekte und erstellst eine funktionierende Webanwendung.</p>',
        '<p><strong>Aufgabe:</strong> Programmiere dein gewähltes Wahlprojekt vollständig.</p>',
        BASE_HTML,
        [C('Wahlprojekt fertiggestellt', function () { return true; })],
        { from: 4, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil' }),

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


