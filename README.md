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

## 🔒 Sicherheitsarchitektur & Bedrohungsmodell

Auf Basis einer gründlichen Sicherheitsanalyse wurden umfassende Schutzmechanismen umgesetzt:

1. **Abgeschottete Vorschau (Iframe-Sandbox & CSP)**:
   - Die Vorschau läuft in einem Iframe mit strengem `sandbox="allow-scripts"` (ohne `allow-same-origin`, `allow-popups` oder `allow-top-navigation`). Dadurch besitzen Schüler-Skripte keinen Zugriff auf den `localStorage` oder das Fenster der Hauptplattform.
   - Die Vorschau wird dynamisch über `DOMParser` aufgebaut (`js/preview.js`). Als erstes Element im `<head>` wird eine strenge Meta-Content-Security-Policy injiziert:
     `default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none';`
2. **Schutz vor Endlosschleifen & Abstürzen (Dead Man's Switch)**:
   - Auf JavaScript-Folien (ab Modul 5) startet der Code nicht automatisch beim Tippen, sondern erst durch Klick auf **▶ Ausführen**.
   - Vor dem Start vermerkt die Plattform den Schritt im Speicher (`K + 'running'`). Reagiert der Iframe nicht (z. B. wegen `while(true)`), wird beim nächsten Laden die Notbremse (`safeMode`) aktiviert und ein Warnhinweis angezeigt.
3. **Gesicherte Konsolen-Brücke & Link-Abfangen**:
   - Nachrichten zwischen Iframe und Plattform werden über `postMessage` ausgetauscht. Der Empfänger verifiziert `e.source === $('#vorschau').contentWindow` und begrenzt Protokollzeilen auf max. 200 Zeilen à 500 Zeichen.
   - Klicks auf externe Links in der Vorschau werden abgefangen und als Info-Protokoll (`🔗 Verweis: ...`) in der Konsole ausgegeben, statt ungeschützte Popups zu öffnen.
4. **Sichere Lehrkräfte-Abgabensichtung (`pruefen.html`)**:
   - Für Lehrkräfte steht das Werkzeug `pruefen.html` bereit. Es lädt abgegebene `.html`-, `.css`- und `.js`-Dateien lokal per `FileReader` und stellt sie in derselben abgeschotteten Vorschau-Sandbox dar, ohne dass Skripte direkt im Lehrkräfte-Browser ausgeführt werden.
5. **Datenschutz & Lokales Löschen**:
   - Die Plattform verarbeitet keine personenbezogenen Daten serverseitig. Schülerinnen und Schüler können am Schulrechner über den Button **🗑️ Alle meine Daten löschen** sämtliche gespeicherten Daten (`hcjs:*`) rückstandslos entfernen.
   - Dateiname-Umlaute werden bei Exporten automatisch konvertiert (z. B. `Müller` -> `Mueller`).
6. **Pädagogischer Copy-Paste-Schutz (PIN-gesichert & visuelle Status-Kennzeichnung)**:
   - Um das unreflektierte Kopieren von fremdgeneriertem Code (z. B. aus KI-Tools) zu unterbinden, blockiert der Editor standardmäßig `paste`- und `drop`-Ereignisse und blendet einen pädagogischen Hinweis ein.
   - Die Deaktivierung des Schalters in der Seitenleiste erfordert die Eingabe der **Lehrkräfte-PIN** (PIN-Schutz), damit Schülerinnen und Schüler die Sperre nicht eigenmächtig aufheben können.
   - Ist die Sperre freigeschaltet, weist ein leuchtendes Status-Banner (`🔓 Copy-Paste freigeschaltet`) im Editor-Header und in der Seitenleiste die Lehrkraft beim Unterrichtsrundgang sofort darauf hin.
7. **Upload-Schutz**:
   - Bild-Uploads sind auf max. 3 Bilder à max. 2 MB begrenzt. Rasterbilder werden clientseitig per Canvas auf max. 800px skaliert und Dateinamen gereinigt. `localStorage`-Quotagrenzen werden abgefangen.

---

## ⚙️ Zentrale Konfiguration (`config.json`)

Die Datei `config.json` im Hauptverzeichnis ermöglicht Lehrkräften das einfache Anpassen zentraler Einstellungen, ohne Programmcode in `js/app.js` bearbeiten zu müssen:

```json
{
  "teacher_pin": "1234",
  "alt_teacher_pin": "lehrer",
  "default_paste_protection": true
}
```

* **Lehrkräfte-PIN anpassen**:
  Klicke auf GitHub oder auf deinem Webhoster einfach auf die Datei `config.json`, ändere den Wert von `"teacher_pin"` (z. B. auf `"8492"`) und speichere die Datei. Die neue PIN gilt sofort zentral für alle Aufrufe.

---

## 🚀 Veröffentlichung auf GitHub Pages & Deployment-Empfehlungen

1. **Eigene Organisation / Subdomain**:
   - Da sich alle Seiten unter demselben GitHub-Pages-Ursprung (`<user>.github.io`) den `localStorage` teilen, empfiehlt sich die Veröffentlichung in einer eigenen GitHub-Organisation oder unter einer separaten Subdomain.
2. **Schritte zur Veröffentlichung**:
   - Neues Repository auf GitHub anlegen.
   - Projektdateien (`index.html`, `wissensspeicher.html`, `pruefen.html`, `config.json`, `LICENSE.md`, `css/`, `js/`, `README.md`, `Schueleranleitung.md`) hochladen.
   - Unter **Settings > Pages** den Branch `main` auswählen und speichern.

---

## 📄 Lizenz & KI-Transparenz

* **Open-Source-Lizenz**: Dieses Projekt ist unter der **[MIT-Lizenz](LICENSE.md)** lizenziert. Der Quellcode, die Didaktik sowie die Dokumentation dürfen frei genutzt, angepasst und für den eigenen Schulunterricht weiterverwendet werden.
* **🤖 KI-Unterstützung (Gemini Notebook)**: Diese Lernplattform, der Quellcode sowie die didaktischen Handreichungen und Arbeitsblätter wurden in Kooperation und mit Unterstützung von **Gemini Notebook** konzipiert, programmiert, didaktisch aufbereitet und sicherheitstechnisch gehärtet.

---

## 📁 Dateistruktur des Projekts

```text
.
├── index.html                  # Hauptoberfläche (Dashboard, Multi-Tab Editor & Vorschau)
├── config.json                 # Zentrale Konfigurationsdatei (Lehrkräfte-PIN, Standardeinstellungen)
├── LICENSE.md                  # MIT-Lizenz & KI-Transparenzhinweis
├── wissensspeicher.html        # Eigenständiger Wissensspeicher & Spickzettel (öffnet in neuem Tab)
├── pruefen.html                # Werkzeug für Lehrkräfte zur sicheren Sichtung von Schülerabgaben
├── impressum.html              # Rechtliche Anbieterkennzeichnung (Impressum)                # Werkzeug für Lehrkräfte zur sicheren Sichtung von Schülerabgaben
├── README.md                   # Technische, didaktische und sicherheitstechnische Dokumentation
├── ToDo.md                     # Vollständig abgearbeiteter Entwicklungsplan
├── Schueleranleitung.md        # 1-seitige Kurzanleitung & Datenschutzhinweise für Schüler
├── css/
│   └── style.css               # Barrierefreies Plattform-Design & Farbschemata
└── js/
    ├── preview.js              # Gemeinsame Vorschau-Engine, CSP-Injektion & Bridge-Skript
    ├── pruefen.js              # Logik für das Lehrkräfte-Prüftool (pruefen.html)
    ├── app.js                  # Plattform-Logik, Speicherung, Multi-Tab, Notbremse & Events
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
