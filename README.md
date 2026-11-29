# Lernpfad HTML, CSS und JavaScript – Mein Lebenslauf (Version 3)

Eine statische, browserbasierte Lernplattform für den Informatikunterricht der Klasse 9 (Realschule). Die Schülerinnen und Schüler entwickeln schrittweise ihren eigenen Lebenslauf als interaktive Webseite.

## Features & Highlights in Version 3
* **Dashboard & Lernfortschritt**: Das vorgeschaltete Dashboard zeigt alle 9 Module mit ihren vollständigen Beschreibungen und Fortschritts-Häkchen (✓) pro Anforderungsstufe (M, R, E, MT1, MT2, Ref).
* **Moderne Menüführung**:
  * **Oben (Header)**: Schnellauswahl der Module (`Dashboard`, `Modul 1` bis `Modul 9`).
  * **Rechts (Seitenleiste)**: Dynamisches Untermenü für das aktive Modul (`M - Grundlagen`, `R - Zusammenführung`, `E - Erweiterungen`, `Modultest: Theorie`, `Modultest: Praxis`, `Reflexion`).
  * **Unten**: Bedienleiste mit Folienschaltern (`← Zurück`, Schrittknöpfe, `Weiter →`), Prüfen, Musterlösung und Speichern.
* **Vollständige Modultests & Reflexionen (Modul 1 bis 9)**:
  * **Modultest: Theorie (MT1)**: 8 bis 10 Multiple-Choice-Fragen pro Modul mit automatischer Auswertung (bestanden ab 75 %).
  * **Modultest: Praxis (MT2)**: Praktische Erweiterung des Lebenslaufs.
  * **Reflexion (Ref)**: Selbsteinschätzungsmatrix („Ich kann…“: sicher / unsicher / noch nicht).
* **Speichern & Downloads**:
  * Speichert alle Ergebnisse im `localStorage` des Browsers.
  * **Datei speichern**: Lädt wahlweise die erstellte HTML/CSS/JS-Datei, den ausgedruckten Theorietest-Bericht (`HC<Modul>_<Nachname>_Modultest_Theorie.html`) oder die ausgefüllte Selbstreflexion (`HC<Modul>_<Nachname>_Reflexion.html`) herunter.
* **Multi-Tab Editor & Konsolen-Panel**: Zeigt bei Bedarf getrennte Reiter für `index.html`, `style.css` und `script.js` sowie Konsolenausgaben und Fehler.

## Starten
* **Lokal**: `index.html` im Browser öffnen.
* **Online**: Repository auf GitHub hochladen und über GitHub Pages veröffentlichen.

## Testen
Das gesamte Projekt wird automatisiert getestet mit:
```bash
node tests/run.js
```


