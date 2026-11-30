/* js/pruefen.js - Logik für das Lehrkräfte-Prüftool (pruefen.html) */
(function() {
  'use strict';
  function $(s) { return document.querySelector(s); }

  var filesMap = {}; // { filename: { name, content } }
  var activeHtmlFile = null;

  var fileInput = $('#fileInput');
  var dropZone = $('#dropZone');
  var fileList = $('#fileList');
  var runCodeBtn = $('#runCodeBtn');
  var vorschau = $('#vorschau');

  if (!fileInput || !dropZone || !fileList || !vorschau) return;

  dropZone.onclick = function() { fileInput.click(); };
  dropZone.ondragover = function(e) { e.preventDefault(); dropZone.classList.add('dragover'); };
  dropZone.ondragleave = function() { dropZone.classList.remove('dragover'); };
  dropZone.ondrop = function(e) {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
  };

  fileInput.onchange = function() {
    if (fileInput.files) handleFiles(fileInput.files);
  };

  function handleFiles(files) {
    var pending = files.length;
    if (!pending) return;

    [].forEach.call(files, function(f) {
      if (f.size > 1024 * 1024) {
        alert('Die Datei "' + f.name + '" ist größer als 1 MB und wurde übersprungen.');
        pending--;
        return;
      }
      var reader = new FileReader();
      reader.onload = function() {
        filesMap[f.name.toLowerCase()] = { name: f.name, content: reader.result };
        pending--;
        if (pending <= 0) renderFileList();
      };
      reader.readAsText(f);
    });
  }

  function renderFileList() {
    fileList.innerHTML = '';
    var keys = Object.keys(filesMap);
    if (keys.length === 0) {
      fileList.innerHTML = '<li class="note" style="padding: 0.5rem;">Noch keine Dateien geladen.</li>';
      return;
    }

    var htmlFiles = [];
    keys.forEach(function(k) {
      var fileObj = filesMap[k];
      var ext = k.split('.').pop();
      if (ext === 'html' || ext === 'htm') htmlFiles.push(k);

      var li = document.createElement('li');
      li.className = 'file-item' + (k === activeHtmlFile ? ' active' : '');
      li.innerHTML = '<span>' + PreviewEngine.escapeHtml(fileObj.name) + '</span><span class="file-badge ' + ext + '">' + ext.toUpperCase() + '</span>';
      if (ext === 'html' || ext === 'htm') {
        li.onclick = function() {
          activeHtmlFile = k;
          renderFileList();
          previewActiveFile(false);
        };
      }
      fileList.appendChild(li);
    });

    if (!activeHtmlFile && htmlFiles.length > 0) {
      activeHtmlFile = htmlFiles[0];
      renderFileList();
      previewActiveFile(false);
    }
  }

  function previewActiveFile(forceRun) {
    if (!activeHtmlFile || !filesMap[activeHtmlFile]) return;
    var htmlObj = filesMap[activeHtmlFile];
    var htmlContent = htmlObj.content;

    // Resolve linked CSS and JS files from loaded submission files
    var cssContent = '';
    var jsContent = '';

    // Extract external css/js referenced if provided in file map
    var parser = new DOMParser();
    var doc = parser.parseFromString(htmlContent, 'text/html');

    var links = doc.querySelectorAll('link[rel="stylesheet"]');
    [].forEach.call(links, function(l) {
      var href = l.getAttribute('href');
      if (href) {
        var cssKey = href.toLowerCase();
        if (filesMap[cssKey]) cssContent += '\n' + filesMap[cssKey].content;
      }
    });

    var scripts = doc.querySelectorAll('script[src]');
    [].forEach.call(scripts, function(s) {
      var src = s.getAttribute('src');
      if (src) {
        var jsKey = src.toLowerCase();
        if (filesMap[jsKey]) jsContent += '\n' + filesMap[jsKey].content;
      }
    });

    var hasJS = jsContent.trim().length > 0 || /<script[\s>]/i.test(htmlContent);
    runCodeBtn.hidden = !hasJS;

    if (hasJS && !forceRun) {
      vorschau.srcdoc = '<!DOCTYPE html><html><body style="font-family:sans-serif; padding:2rem; color:#475569; text-align:center;"><h3>▶ Schüler-JavaScript vorhanden</h3><p>Klicke oben auf <strong>„Code ausführen“</strong>, um die interaktive Vorschau sicher zu starten.</p></body></html>';
      return;
    }

    var fullPreviewHtml = PreviewEngine.buildPreview(htmlContent, cssContent, jsContent, {});
    vorschau.srcdoc = fullPreviewHtml;
  }

  if (runCodeBtn) {
    runCodeBtn.onclick = function() {
      previewActiveFile(true);
    };
  }

  var clearConsoleBtn = $('#clearConsole');
  if (clearConsoleBtn) {
    clearConsoleBtn.onclick = function() {
      var logBox = $('#consoleLog');
      if (logBox) logBox.textContent = '';
    };
  }

  window.addEventListener('message', function(e) {
    if (!vorschau || e.source !== vorschau.contentWindow) return;
    var d = e.data;
    if (!d || typeof d.type !== 'string' || typeof d.msg !== 'string') return;

    var logBox = $('#consoleLog');
    var panel = $('#consolePanel');

    if (d.type === 'link') {
      if (logBox) {
        var line = document.createElement('div');
        line.style.color = '#eab308';
        line.textContent = '🔗 ' + d.msg.slice(0, 500);
        logBox.appendChild(line);
      }
      if (panel) panel.hidden = false;
      return;
    }

    if (d.type === 'log' || d.type === 'error') {
      if (logBox) {
        var line = document.createElement('div');
        line.style.color = d.type === 'error' ? '#f87171' : '#38bdf8';
        line.textContent = '> ' + d.msg.slice(0, 500);
        logBox.appendChild(line);
      }
      if (panel) panel.hidden = false;
    }
  });

})();
