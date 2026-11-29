# Lernpfad HTML, CSS und JavaScript – Mein Lebenslauf im Web

Eine interaktive, statische Lernplattform für das Fach Informatik in der Sekundarstufe I (Realschulen und Gymnasien, Klasse 9). Schülerinnen und Schüler erarbeiten selbstgesteuert die Grundlagen des Webdesigns und der Programmierung und entwickeln schrittweise ihren eigenen Lebenslauf als funktionierende Webseite.

---

## 📖 Didaktisches Konzept

Die Plattform wurde auf Basis moderner informatikdidaktischer Prinzipien und der **GI-Bildungsstandards Informatik 2025** entwickelt:

1. **Selbstgesteuertes Lernen (SGL) & Scaffolding**:
   - **Aufgabenspezifische Schritt-Hilfen**: Aufklappbare Hilfen mit Fachbegriffen, Namensherleitungen (z. B. `p` = *paragraph*, `src` = *source*) und konkreten Debugging-Tipps.
   - **Eigenständiges Nachschlagewerk (`wissensspeicher.html`)**: Öffnet sich auf Wunsch in einem **neuen Tab** (damit der Editor unblockiert bleibt). Enthält alle Erklärungen aller Module, ein Suchfeld für Fachbegriffe sowie ein Kapitel zum **Zusammenspiel von HTML, CSS und JavaScript**.
2. **PRIMM-Modell & Use-Modify-Create**:
   - Die Aufgaben folgen dem Ablauf *Predict → Run → Investigate → Modify → Make*. Lernende untersuchen vorgegebenen Code, beheben eingebaute Fehler (R-Niveau) und erstellen schrittweise eigene Erweiterungen.
3. **Dreistufige Binnendifferenzierung**:
   - **M (Mindeststandard)**: Erarbeitung grundlegender Tags, Selektoren und JS-Befehle.
   - **R (Regelstandard)**: Reorganisation, Fehlersuche und Zusammenführung.
   - **E (Expertenstandard)**: Vertiefende Aufgaben (z. B. Pseudoklassen, Template-Literale, Barrierefreiheit).
4. **Kaskadierende Ergebnissicherung**:
   - **Theorietest (MT1)**: Multiple-Choice-Fragen mit automatischer Auswertung (bestanden ab 75 %).
   - **Praxistest (MT2)**: Praktische Fertigstellung des Lebenslaufs.
   - **Reflexion (Ref)**: Selbsteinschätzungsmatrix („Ich kann...“).

---

## 🎨 Kapitel- & Themenstruktur

Der Lernpfad ist in **4 farbcodierte Abschnitte** gegliedert:

| Kapitel | Zugehörige Module | Sprache / Thema | Farbschema |
| :--- | :--- | :--- | :--- |
| **Teil 1: Das Grundgerüst mit HTML** | Module 1 bis 3 | HTML (Struktur & Tags) | Orange (`#e34f26`) |
| **Teil 2: Gestaltung mit CSS** | Modul 4 | CSS (Design & Box-Modell) | Blau (`#0284c7`) |
| **Teil 3: Einbindung von JavaScript** | Module 5 bis 8 | JavaScript (Interaktivität) | Gelb (`#eab308`) |
| **Teil 4: Wahlprojekte** | Modul 9 | Experten-Wahlprojekte | Violett (`#9333ea`) |

---

## 🛠️ Technische Architektur

* **Zero-Build & Zero-Server**: Die Plattform besteht ausschließlich aus statischen Dateien (`HTML5`, `CSS3`, `Vanilla JS`). Es werden keine Node.js-Builds, Frameworks oder Server-Backends benötigt.
* **Multi-Tab Editor & Syntax-Highlighting**: Unterstützt getrennte Reiter für `index.html`, `style.css` und `script.js` mit maßgeschneidertem, einphasigem Syntax-Highlighter.
* **Iframe-Sandbox & Sicherheit**: Die Live-Vorschau wird in einem isolierten Iframe (`sandbox="allow-scripts allow-popups"`) ausgeführt. Schüler-Skripte besitzen keinen Zugriff auf den `localStorage` der Hauptplattform.
* **Integrierte Konsole**: Fängt `console.log()` und `window.onerror` ab und zeigt Ausgaben direkt unter der Vorschau an.
* **Lokale Speicherung**: Der Bearbeitungsfortschritt und der geschriebene Code werden lokal im Browser-Speicher (`localStorage`) gesichert. Alle Daten verbleiben zu 100 % auf dem Schülergerät.

---

## 🚀 Veröffentlichung auf GitHub Pages

1. **Repository erstellen**: Neues öffentliches oder privates Repository auf GitHub anlegen.
2. **Dateien hochladen**: Den Inhalt dieses Projekts (`index.html`, `css/`, `js/`, `README.md`, `Schueleranleitung.md`) in das Repository hochladen.
3. **GitHub Pages aktivieren**: Unter **Settings > Pages** den Branch `main` (Ordner `/`) auswählen und speichern. Die Plattform ist nach wenigen Sekunden unter `https://<benutzername>.github.io/<repository-name>/` erreichbar.

---

## 🔒 Repository-Hygiene & Sicherheit

Warum Testumgebungen und Abhängigkeiten nicht in das öffentliche Repository eingecheckt werden:

* **Vermeidung von `node_modules/` im Git-Tree**: Lokale Testpakete (z. B. `jsdom`) erzeugen tausende kleine Dateien, die das Repository aufblähen und Sicherheitsschwachstellen über veraltete Abhängigkeiten ins Repository bringen können.
* **Schutz vor Unsanitised Code Execution (RCE)**: Automatisierte Test-Runner, die beliebigen JavaScript-Code evaluieren, sollten nicht ungeschützt in öffentlichen CI/CD-Pipelines (z. B. GitHub Actions bei Pull Requests) laufen, um Remote Code Execution zu verhindern.
* **Empfohlene `.gitignore`**:
  ```text
  node_modules/
  npm-debug.log
  .DS_Store
  /tests/scratch/
  ```

---

## 📁 Dateistruktur des Projekts

```text
.
├── index.html                  # Hauptoberfläche (Dashboard, Editor & Live-Vorschau)
├── wissensspeicher.html        # Eigenständiger Wissensspeicher & Spickzettel (öffnet in neuem Tab)
├── README.md                   # Technische und didaktische Projektdokumentation
├── ToDo.md                     # Vollständig abgearbeiteter Entwicklungsplan
├── Schueleranleitung.md        # 1-seitige Kurzanleitung für Schülerinnen & Schüler
├── css/
│   └── style.css               # Barrierefreies Plattform-Design & Farbschemata
└── js/
    ├── app.js                  # Plattform-Logik, Speicherung, Multi-Tab & Hilfesystem
    ├── modul1.js               # Modul 1: Grundstruktur und Tags
    ├── modul2.js               # Modul 2: Listen, Tabellen und Bilder
    ├── modul3.js               # Modul 3: Verknüpfungen und Verweise
    ├── modul4.js               # Modul 4: Einstieg in CSS
    ├── modul5.js               # Modul 5: Grundlagen von JavaScript
    ├── modul6.js               # Modul 6: Elemente und Ereignisse
    ├── modul7.js               # Modul 7: Gestaltung und Berechnungen
    ├── modul8.js               # Modul 8: Formulare, Zufall und Quiz
    └── modul9.js               # Modul 9: Wahlprojekte (Expertenstufe)
```
