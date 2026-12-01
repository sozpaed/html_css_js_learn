/* Plattform-Logik für Lernpfad HTML, CSS und JavaScript - Mein Lebenslauf */
(function () {
  'use strict';
  
  window.MODULES = window.MODULES || [];
  var M = window.MODULES;
  var K = 'hcjs:';
  // Config & Central Teacher PIN
  var CONFIG = {
    teacher_pin: "1234",
    alt_teacher_pin: "lehrer",
    default_paste_protection: true
  };

  window.INF_CONTACT = {
    author: 'Vorname Nachname',
    email: 'kontakt@deine-domain.de'
  };

  function applyContactData(data) {
    if (!data) return;
    window.INF_CONTACT = Object.assign(window.INF_CONTACT, data);

    var authorEls = document.querySelectorAll('.dynamic-author');
    authorEls.forEach(function(el) { el.textContent = window.INF_CONTACT.author; });

    var emailEls = document.querySelectorAll('.dynamic-email');
    emailEls.forEach(function(el) {
      el.textContent = window.INF_CONTACT.email;
      if (el.tagName === 'A') {
        el.href = 'mailto:' + window.INF_CONTACT.email;
      }
    });
  }

  function tryFetchContact(url, nextFn) {
    fetch(url)
      .then(function(res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function(cdata) { applyContactData(cdata); })
      .catch(function() { if (nextFn) nextFn(); });
  }

  function loadConfigs() {
    if (typeof fetch === 'function') {
      fetch('config.json')
        .then(function (res) {
          if (res.ok) return res.json();
        })
        .then(function (data) {
          if (data && typeof data === 'object') {
            if (data.teacher_pin !== undefined) CONFIG.teacher_pin = String(data.teacher_pin).trim();
            if (data.alt_teacher_pin !== undefined) CONFIG.alt_teacher_pin = String(data.alt_teacher_pin).trim();
            if (typeof data.default_paste_protection === 'boolean') CONFIG.default_paste_protection = data.default_paste_protection;
            if (data.home_url) CONFIG.home_url = data.home_url;
            if (data.home_url_relative) CONFIG.home_url_relative = data.home_url_relative;
            renderTopNav();
          }
        })
        .catch(function () {});

      tryFetchContact('contact.json', function() {
        tryFetchContact('/contact.json', function() {
          tryFetchContact('contact.example.json', null);
        });
      });
    }
  }
  loadConfigs();

  
  function $(s) { return document.querySelector(s); }
  function $$(s) { return document.querySelectorAll(s); }
  function get(k, d) { try { var v = localStorage.getItem(K + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) {} }
  
  // Storage & State
  var safeMode = false;
  var crashed = get('running', null);
  if (crashed) {
    safeMode = true;
    try { localStorage.removeItem(K + 'running'); } catch (e) {}
    var crashBanner = $('#crashBanner');
    if (crashBanner) crashBanner.hidden = false;
  }

  var savedCur = get('cur', 'dash');
  var viewMode = (savedCur === 'dash' || typeof savedCur === 'string') ? 'dash' : 'mod';
  var curMod = Array.isArray(savedCur) ? savedCur[0] : 0;
  var curStep = Array.isArray(savedCur) ? savedCur[1] : 0;
  
  if (curMod < 0 || curMod >= M.length) curMod = 0;
  if (M[curMod] && (!M[curMod].schritte || curStep >= M[curMod].schritte.length)) curStep = 0;
  
  var currentFile = 'html'; // 'html', 'css', 'js'
  var SAMPLE = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="#0d6efd"/><circle cx="50" cy="50" r="30" fill="#ffffff"/><text x="50" y="55" font-size="14" text-anchor="middle" fill="#0d6efd">Foto</text></svg>';
  var IMG = get('imgs', {});
  
  // Helper for group code
  function gOf(s) {
    if (s.reflexion) return 'X';
    if (s.test) return 'T1';
    if (s.g === 'T' || s.kurz === 'Praxis') return 'T2';
    return s.level || 'M';
  }
  
  var GROUP_NAMES = {
    'M': 'M - Grundlagen',
    'R': 'R - Zusammenführung',
    'E': 'E - Erweiterungen',
    'T1': 'Modultest: Theorie',
    'T2': 'Modultest: Praxis',
    'X': 'Reflexion'
  };
  
  var GROUP_ORDER = ['M', 'R', 'E', 'T1', 'T2', 'X'];

  // Chapter Definitions
  var CHAPTERS = [
    {
      id: 'html',
      num: 'Teil 1',
      title: 'Das Grundgerüst mit HTML',
      desc: 'Module 1 bis 3: Dokumentarchitektur, semantische Tags, Listen, Tabellen, Bilder und Verlinkungen.',
      modules: [0, 1, 2],
      color: '#e34f26'
    },
    {
      id: 'css',
      num: 'Teil 2',
      title: 'Gestaltung mit CSS',
      desc: 'Modul 4: Einstieg in CSS, Farben, Schriften, Textformatierung, Abstände und Auslagerung.',
      modules: [3],
      color: '#0284c7'
    },
    {
      id: 'js',
      num: 'Teil 3',
      title: 'Einbindung von JavaScript',
      desc: 'Module 5 bis 8: Interaktivität, Variablen, Ereignisse, Funktionen, Schleifen & Formulare.',
      modules: [4, 5, 6, 7],
      color: '#d97706'
    },
    {
      id: 'expert',
      num: 'Teil 4',
      title: 'Wahlprojekte (Expertenstufe)',
      desc: 'Modul 9: Interaktive Praxisprojekte (Einmaleins, ggT, Notenschnitt, Zahlenraten, Stein-Schere-Papier).',
      modules: [8],
      color: '#9333ea'
    }
  ];

  function getChapterForModule(mIdx) {
    if (mIdx >= 0 && mIdx <= 2) return CHAPTERS[0];
    if (mIdx === 3) return CHAPTERS[1];
    if (mIdx >= 4 && mIdx <= 7) return CHAPTERS[2];
    if (mIdx === 8) return CHAPTERS[3];
    return CHAPTERS[0];
  }


  function key(m, s) { return m + '-' + s; }
  function step() { return M[curMod] && M[curMod].schritte[curStep]; }

  // Check if step is done
  function isDone(m, s) {
    var st = M[m] && M[m].schritte[s];
    if (!st) return false;
    if (st.reflexion) {
      // Done if at least one reflexion radio is selected
      for (var i = 0; i < (st.items || []).length; i++) {
        if (get('refl:' + m + '-' + i, null) !== null) return true;
      }
      return false;
    }
    if (st.test) {
      return get('test:' + m, null) !== null;
    }
    return get('done:' + key(m, s), false);
  }

  // Get index of steps in group
  function groupStepIndices(m, g) {
    var out = [];
    if (!M[m]) return out;
    M[m].schritte.forEach(function (s, idx) {
      if (gOf(s) === g) out.push(idx);
    });
    return out;
  }

  // Check group completion
  function isGroupDone(m, g) {
    var idxs = groupStepIndices(m, g);
    if (idxs.length === 0) return false;
    return idxs.every(function (i) { return isDone(m, i); });
  }

  // Navigation handlers
    function switchToDashboard() {
    viewMode = 'dash';
    set('cur', 'dash');
    document.body.removeAttribute('data-chapter');
    $('#dashboardSec').hidden = false;
    $('#modulSec').hidden = true;
    var subNavBox = $('#subNavBox');
    if (subNavBox) subNavBox.hidden = true;
    renderTopNav();
    renderDashboard();
    $('#main').focus();
  }

    function switchToModule(modIdx, stepIdx) {
    viewMode = 'mod';
    curMod = modIdx;
    if (stepIdx === undefined) {
      var g = 'M';
      var savedGStep = get('grp:' + curMod + g, 0);
      curStep = savedGStep < M[curMod].schritte.length ? savedGStep : 0;
    } else {
      curStep = stepIdx;
    }
    set('cur', [curMod, curStep]);
    var ch = getChapterForModule(curMod);
    document.body.setAttribute('data-chapter', ch.id);

    $('#dashboardSec').hidden = true;
    $('#modulSec').hidden = false;
    var subNavBox = $('#subNavBox');
    if (subNavBox) subNavBox.hidden = false;
    renderTopNav();
    renderSubNav();
    showStep();
    $('#main').focus();
  }

  // Top Navigation (Header)
    function renderTopNav() {
    var nav = $('#topNav');
    nav.textContent = '';

    // Home / Landingpage Link
    var linkHome = document.createElement('a');
    var isFileProtocol = window.location.protocol === 'file:';
    var defaultHome = isFileProtocol ? (CONFIG.home_url_relative || '../../../../index.html') : (CONFIG.home_url || '/index.html');
    linkHome.href = (CONFIG && CONFIG.home_url && !isFileProtocol) ? CONFIG.home_url : defaultHome;
    linkHome.className = 'nav-btn-home';
    linkHome.innerHTML = '🏠 Home';
    linkHome.title = 'Zur Haupt-Landingpage';
    linkHome.style.cssText = 'color:#ffffff; text-decoration:none; display:inline-flex; align-items:center; gap:0.3rem; padding:0.4rem 0.8rem; border-radius:6px; background:rgba(255,255,255,0.15); font-weight:700; font-size:0.88rem; margin-right:0.5rem; transition:background 0.2s;';
    nav.appendChild(linkHome);
    
    // Dashboard Button
    var btnDash = document.createElement('button');
    btnDash.type = 'button';
    btnDash.className = 'nav-btn-dash';
    btnDash.textContent = 'Dashboard';
    if (viewMode === 'dash') btnDash.setAttribute('aria-current', 'page');
    btnDash.onclick = switchToDashboard;
    nav.appendChild(btnDash);

    // Module Buttons 1 to 9
    M.forEach(function (mod, idx) {
      var ch = getChapterForModule(idx);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-btn-mod nav-ch-' + ch.id;
      btn.setAttribute('data-ch', ch.id);
      btn.innerHTML = '<span class="ch-dot"></span><span>Modul ' + (idx + 1) + '</span>';
      if (viewMode === 'mod' && curMod === idx) btn.setAttribute('aria-current', 'page');
      btn.onclick = function () { switchToModule(idx); };
      nav.appendChild(btn);
    });
  }

  // Sub Navigation (Right Sidebar)
  function renderSubNav() {
    var nav = $('#subNav');
    nav.textContent = '';
    if (!M[curMod]) return;

    var curSt = step();
    var curG = curSt ? gOf(curSt) : 'M';

    GROUP_ORDER.forEach(function (g) {
      var idxs = groupStepIndices(curMod, g);
      if (idxs.length === 0) return; // Skip empty groups for this module

      var doneCount = 0;
      idxs.forEach(function (i) { if (isDone(curMod, i)) doneCount++; });
      var allDone = doneCount === idxs.length;

      var btn = document.createElement('button');
      btn.type = 'button';
      
      var labelText = GROUP_NAMES[g] || g;
      if (idxs.length > 1) labelText += ' (' + doneCount + '/' + idxs.length + ')';
      
      btn.innerHTML = '<span>' + labelText + '</span>' + (allDone ? '<span class="done-mark">✓</span>' : '');
      if (viewMode === 'mod' && curG === g) btn.setAttribute('aria-current', 'step');

      btn.onclick = function () {
        var lastGStep = get('grp:' + curMod + g, idxs[0]);
        var targetStep = idxs.indexOf(lastGStep) > -1 ? lastGStep : idxs[0];
        switchToModule(curMod, targetStep);
      };

      nav.appendChild(btn);
    });
  }

  // Dashboard Renderer
    function renderDashboard() {
    var container = $('#dashboardGrid');
    container.textContent = '';

    CHAPTERS.forEach(function (ch) {
      var chSec = document.createElement('div');
      chSec.className = 'dash-chapter-section dash-ch-' + ch.id;
      chSec.setAttribute('data-ch', ch.id);

      var headerHtml = '<div class="dash-chapter-header">';
      headerHtml += '<span class="dash-chapter-tag">' + ch.num + '</span>';
      headerHtml += '<div class="dash-chapter-title-group">';
      headerHtml += '<h3>' + ch.title + '</h3>';
      headerHtml += '<p class="dash-chapter-desc">' + ch.desc + '</p>';
      headerHtml += '</div></div>';

      var gridHtml = '<div class="dash-grid"></div>';
      chSec.innerHTML = headerHtml + gridHtml;

      var grid = chSec.querySelector('.dash-grid');

      ch.modules.forEach(function (mIdx) {
        var mod = M[mIdx];
        if (!mod) return;

        var card = document.createElement('div');
        card.className = 'mod-card mod-card-' + ch.id;

        var html = '<div class="mod-card-body">';
        html += '<div class="mod-card-header-badge">Modul ' + (mIdx + 1) + '</div>';
        html += '<h3>' + mod.titel + '</h3>';
        html += '<ul class="dash-checklist">';

        GROUP_ORDER.forEach(function (g) {
          var idxs = groupStepIndices(mIdx, g);
          if (idxs.length === 0) return;

          var doneCount = 0;
          idxs.forEach(function (i) { if (isDone(mIdx, i)) doneCount++; });
          var isComplete = doneCount === idxs.length;

          var gTitle = GROUP_NAMES[g] || g;
          var badgeText = isComplete ? '✓ Erledigt' : (doneCount + '/' + idxs.length);
          var badgeClass = isComplete ? 'status-done' : 'status-open';

          html += '<li><span>' + gTitle + '</span><span class="status-badge ' + badgeClass + '">' + badgeText + '</span></li>';
        });

        html += '</ul></div>';
        html += '<button type="button" class="btn-open-mod">Modul ' + (mIdx + 1) + ' öffnen →</button>';

        card.innerHTML = html;
        card.querySelector('.btn-open-mod').onclick = function () { switchToModule(mIdx); };
        grid.appendChild(card);
      });

      container.appendChild(chSec);
    });
  }

    // Syntax Highlighting (HTML, CSS, JS)
  function hl(code, file) {
    if (!code) return '';
    var c = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    file = file || 'html';

    if (file === 'css') {
      return c.replace(/(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|([a-zA-Z0-9_-]+)(?=\s*:)|(#[\w-]+|\.[\w-]+)/g, function(m, cmt, str, prop, sel) {
        if (cmt) return '<span class="hl-cmt">' + cmt + '</span>';
        if (str) return '<span class="hl-str">' + str + '</span>';
        if (prop) return '<span class="hl-attr">' + prop + '</span>';
        if (sel) return '<span class="hl-tag">' + sel + '</span>';
        return m;
      });
    }

    if (file === 'js') {
      return c.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("[^"]*"|'[^']*'|`[^`]*`)|(\b\d+\.?\d*\b)|(\b(?:var|let|const|function|return|if|else|for|while|do|switch|case|break|continue|new|this|try|catch|finally|throw|typeof|instanceof|void|delete|in)\b)/g, function(m, cmt, str, num, keyw) {
        if (cmt) return '<span class="hl-cmt">' + cmt + '</span>';
        if (str) return '<span class="hl-str">' + str + '</span>';
        if (num) return '<span class="hl-num">' + num + '</span>';
        if (keyw) return '<span class="hl-kw">' + keyw + '</span>';
        return m;
      });
    }

    return c.replace(/(&lt;!--[\s\S]*?--&gt;)|("[^"]*"|'[^']*')|(&lt;\/?[a-zA-Z0-9-]+)|([a-zA-Z-]+)(?==)/g, function(m, cmt, str, tag, attr) {
      if (cmt) return '<span class="hl-cmt">' + cmt + '</span>';
      if (str) return '<span class="hl-str">' + str + '</span>';
      if (tag) return '<span class="hl-tag">' + tag + '</span>';
      if (attr) return '<span class="hl-attr">' + attr + '</span>';
      return m;
    });
  }

  function updateHl() {
    var code = $('#editor').value;
    $('#hlcode').innerHTML = hl(code, currentFile);
  }

  // Code retrieval & resolution for steps
      function resolveStartCode(m, sIdx, file) {
    file = file || 'html';
    var st = M[m] && M[m].schritte && M[m].schritte[sIdx];
    if (!st) return '';

    // 1. Explicit start code in step definition
    if (st.start !== undefined) {
      if (typeof st.start === 'object') {
        if (st.start[file] !== undefined) return st.start[file];
      } else if (file === 'html') {
        return st.start;
      }
    }

    // 2. Inherit from previous step in same module
    if (st.fromPrev && sIdx > 0) {
      return getCode(m, sIdx - 1, file);
    }

    // 3. Inherit from specific step index in same module
    if (st.from !== undefined) {
      return getCode(m, st.from, file);
    }

    // 4. Inherit from another module
    if (st.fromMod) {
      var targetMod = st.fromMod[0];
      var targetStep = st.fromMod[1];
      return getCode(targetMod, targetStep, file);
    }

    // Fallbacks if fresh without carryover
    if (file === 'html') return '<!DOCTYPE html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Mein Lebenslauf</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Mein Lebenslauf</h1>\n  <script src="script.js"></script>\n</body>\n</html>';
    if (file === 'css') return '/* Schreibe hier dein CSS */\nbody {\n  font-family: sans-serif;\n}\n';
    if (file === 'js') return '// Schreibe hier dein JavaScript\nconsole.log("Willkommen!");\n';
    return '';
  }

  function getCode(m, sIdx, file) {
    file = file || 'html';
    var k = 'code:' + key(m, sIdx) + (file !== 'html' ? ':' + file : '');
    var saved = get(k, null);
    if (saved !== null) return saved;
    return resolveStartCode(m, sIdx, file);
  }

  function setCode(m, sIdx, val, file) {
    file = file || 'html';
    var k = 'code:' + key(m, sIdx) + (file !== 'html' ? ':' + file : '');
    set(k, val);
  }

  // Preview generator
  function previewCode() {
    var c = $('#editor').value;
    var m = { 'beispiel.svg': SAMPLE };
    for (var k in IMG) m[k] = IMG[k];
    
    Object.keys(m).forEach(function (nm) {
      ['"', "'"].forEach(function (q) {
        c = c.split(q + nm + q).join(q + m[nm] + q);
      });
    });

    // Handle CSS file if dateien includes css
    var st = step();
    if (st && st.dateien && st.dateien.indexOf('css') !== -1) {
      var cssContent = getCode(curMod, curStep, 'css');
      c = c.replace('</head>', '<style>' + cssContent + '</style></head>');
    }

    // Handle JS file if dateien includes js
    if (st && st.dateien && st.dateien.indexOf('js') !== -1) {
      var jsContent = getCode(curMod, curStep, 'js');
      c = c.replace('</body>', '<script>' + jsContent + '</script></body>');
    }

    // Capture console output in iframe
    var consoleScript = '<script>(function(){\n' +
      'var _log = console.log, _err = console.error;\n' +
      'console.log = function() { var args = Array.prototype.slice.call(arguments); window.parent.postMessage({type:"log", msg: args.join(" ")}, "); _log.apply(console, arguments); };\n' +
      'window.onerror = function(msg, url, line) { window.parent.postMessage({type:"error", msg: msg + " (Zeile " + line + ")"}, "); };\n' +
      '})();</script>';
    c = c.replace('<head>', '<head>' + consoleScript);

    // Fix anchors inside srcdoc
    var d = new DOMParser().parseFromString(c, 'text/html');
    var anchors = d.querySelectorAll('a[href^="#"]');
    if (anchors.length) {
      [].forEach.call(anchors, function (a) {
        a.setAttribute('href', 'about:srcdoc' + a.getAttribute('href'));
      });
      c = (d.doctype ? new XMLSerializer().serializeToString(d.doctype) : '') + d.documentElement.outerHTML;
    }

    return c;
  }

  function updatePreview() {
    $('#vorschau').srcdoc = previewCode();
  }

  
  // Hilfeseiten / Wissensspeicher Generator
  function generateStepHilfe(mIdx, sIdx, st) {
    if (!st) return '';
    if (st.hilfe) return st.hilfe;

    var mod = M[mIdx];
    var title = st.titel || '';
    var info = st.info || '';

    // Extract code snippets cleanly without mixing single-word inline tags
    var codeSnippets = [];
    var preMatches = info.match(/<pre(?:[^>]*)><code(?:[^>]*)>([\s\S]*?)<\/code><\/pre>/gi) || [];
    if (preMatches.length > 0) {
      preMatches.forEach(function(m) {
        var clean = m.replace(/<\/?pre[^>]*>/gi, '').replace(/<\/?code[^>]*>/gi, '').trim();
        if (clean) codeSnippets.push(clean);
      });
    } else {
      var inlineMatches = info.match(/<code>([\s\S]*?)<\/code>/gi) || [];
      inlineMatches.forEach(function(m) {
        var clean = m.replace(/<\/?code[^>]*>/gi, '').trim();
        if (clean.length > 12 || clean.indexOf(' ') !== -1 || clean.indexOf(';') !== -1 || clean.indexOf('=') !== -1 || clean.indexOf('{') !== -1 || clean.indexOf('(') !== -1) {
          codeSnippets.push(clean);
        }
      });
    }

    var html = '<div class="hilfe-detail-card">';
    html += '<h4>📖 Wissensspeicher: ' + title + '</h4>';
    
    html += '<div class="hilfe-section">';
    html += '<h5>💡 Fachbegriffe & Erklärung</h5>';
    html += '<div class="hilfe-info-text">' + info + '</div>';
    html += '</div>';

    if (codeSnippets.length > 0) {
      var rawSnippets = codeSnippets.map(function(s) {
        var txt = document.createElement('textarea');
        txt.innerHTML = s;
        return txt.value;
      });
      var langType = 'html';
      if (mIdx === 3) langType = 'css';
      if (mIdx >= 4) langType = 'js';
      
      html += '<div class="hilfe-section">';
      html += '<h5>💻 Syntax & Code-Muster</h5>';
      html += '<pre class="hilfe-code-box"><code>' + hl(rawSnippets.join('\n\n'), langType) + '</code></pre>';
      html += '</div>';
    }

    html += '<div class="hilfe-section">';
    html += '<h5>⚙️ Schritt-für-Schritt Denk-Impuls</h5>';
    html += '<ul>';
    html += '<li><strong>Wo ansetzen?</strong> Wähle im Editor die richtige Stelle (z. B. im <code>head</code>, <code>body</code> oder <code>style.css</code>/<code>script.js</code>).</li>';
    html += '<li><strong>Syntax beachten:</strong> Achte auf exakte Schreibweise, öffnende und schließende Tags bzw. Semikolons.</li>';
    html += '<li><strong>Vorschau prüfen:</strong> Vergleiche deine Eingabe direkt im Vorschau-Fenster rechts.</li>';
    html += '</ul>';
    html += '</div>';

    html += '<div class="hilfe-section hilfe-warning">';
    html += '<h5>⚠️ Typische Stolpersteine & Debugging</h5>';
    html += '<ul>';
    html += '<li>Achte auf exakte Kleinbuchstaben bei HTML-Tags und CSS-Selektoren.</li>';
    html += '<li>Vergiss keine Anführungszeichen <code>"..."</code> bei Attributwerten oder Strings.</li>';
    html += '<li>Bei CSS: Jede Deklaration muss mit einem Semikolon <code>;</code> enden.</li>';
    html += '<li>Bei JS: Prüfe das Konsole-Panel unter der Vorschau auf Fehlermeldungen!</li>';
    html += '</ul>';
    html += '</div>';

    html += '<div style="margin-top:1rem;">';
    html += '<button type="button" class="btn-all-hilfe-inline" onclick="window.openWissensspeicher(' + mIdx + ')">📚 Gesamten Modul-Spickzettel (Neuer Tab)</button>';
    html += '</div>';

    html += '</div>';
    return html;
  }


  window.openWissensspeicher = function(mIdx) {
    var targetMod = (mIdx !== undefined) ? (mIdx + 1) : (curMod + 1);
    window.open('wissensspeicher.html?mod=' + targetMod, '_blank', 'noopener');
  };
  window.openAllHilfeModal = window.openWissensspeicher;

  // Show Step
  function showStep() {
    var st = step();
    if (!st) return;

    var curG = gOf(st);
    set('grp:' + curMod + curG, curStep);

    $('#modTitle').textContent = M[curMod].titel;
    $('#stepTitle').textContent = st.titel;
    $('#level').textContent = st.badge || (st.reflexion ? 'Reflexion' : st.test ? 'Modultest: Theorie' : GROUP_NAMES[curG]);
    $('#level').className = 'badge ' + (st.reflexion ? 'X' : st.test ? 'T1' : st.level || 'M');

    // Display areas toggles
    $('#lernen').hidden = !!(st.reflexion || st.test);
    $('#testSec').hidden = !st.test;
    $('#reflexion').hidden = !st.reflexion;

    // Control bar buttons visibility
    $('#pruefen').hidden = !!(st.reflexion || st.test);
    $('#zeigen').hidden = !!(st.reflexion || st.test);
    $('#reset').hidden = !!(st.reflexion || st.test);
    $('#download').hidden = false;

    renderSubNav();
    renderFolienKnöpfe();

    if (st.reflexion) {
      renderReflexion(st);
    } else if (st.test) {
      renderTest(st);
    } else {
      // Normal code step
      currentFile = 'html';
      var hasCSS = st.dateien && st.dateien.indexOf('css') !== -1;
      var hasJS = st.dateien && st.dateien.indexOf('js') !== -1;

      var fileTabs = $('#fileTabs');
      fileTabs.hidden = !(hasCSS || hasJS);
      if (hasCSS || hasJS) {
        fileTabs.querySelector('[data-file="css"]').hidden = !hasCSS;
        fileTabs.querySelector('[data-file="js"]').hidden = !hasJS;
        fileTabs.querySelectorAll('.tab-btn').forEach(function(b) {
          b.classList.toggle('active', b.getAttribute('data-file') === 'html');
        });
      }

      $('#info').innerHTML = st.info || '';
      $('#aufgabe').innerHTML = st.aufgabe || '';
      
      // Render Hilfeseite / Wissensspeicher
      var hilfeBody = $('#hilfeBody');
      if (hilfeBody) {
        hilfeBody.innerHTML = generateStepHilfe(curMod, curStep, st);
      }
      var hilfeBox = $('#hilfeContentBox');
      if (hilfeBox) {
        hilfeBox.hidden = true;
        var arrow = $('#hilfeArrow');
        if (arrow) arrow.textContent = '▼';
      }

      $('#editor').value = getCode(curMod, curStep, 'html');
      $('#carry').hidden = !(st.fromPrev || st.from !== undefined || st.fromMod);
      $('#bildPanel').hidden = !st.bilder;

      updateHl();

      var runBtn = $('#runCodeBtn');
      if (runBtn) {
        runBtn.hidden = !hasJS;
      }

      if (hasJS) {
        $('#vorschau').srcdoc = '<!DOCTYPE html><html><body style="font-family:sans-serif; padding:2rem; color:#475569; text-align:center;"><h3>▶ Code bereit</h3><p>Klicke oben auf <strong>„Ausführen“</strong>, um dein JavaScript-Skript sicher zu starten.</p></body></html>';
      } else {
        runPreview();
      }
    }
  }

  // Render Step Buttons (Bottom Bar)
  function renderFolienKnöpfe() {
    var container = $('#folienKnöpfe');
    container.textContent = '';
    var st = step();
    if (!st) return;

    var curG = gOf(st);
    var idxs = groupStepIndices(curMod, curG);

    idxs.forEach(function (sIdx, num) {
      var btn = document.createElement('button');
      btn.type = 'button';
      var done = isDone(curMod, sIdx);
      if (done) {
        btn.classList.add('done');
        btn.innerHTML = (num + 1) + '<span class="chk-icon" aria-hidden="true">✓</span>';
        btn.title = 'Folie ' + (num + 1) + ' (Erfolgreich geprüft ✓)';
      } else {
        btn.textContent = num + 1;
        btn.title = 'Folie ' + (num + 1);
      }
      if (sIdx === curStep) btn.classList.add('active');
      btn.onclick = function () { switchToModule(curMod, sIdx); };
      container.appendChild(btn);
    });

    // Next / Prev button states
    $('#prevStep').disabled = curStep <= 0;
    $('#nextStep').disabled = curStep >= M[curMod].schritte.length - 1;
  }

  $('#prevStep').onclick = function () { if (curStep > 0) switchToModule(curMod, curStep - 1); };
  $('#nextStep').onclick = function () { if (curStep < M[curMod].schritte.length - 1) switchToModule(curMod, curStep + 1); };

  // File Tab Switching
  $('#fileTabs').onclick = function (e) {
    var btn = e.target.closest('.tab-btn');
    if (!btn) return;
    setCode(curMod, curStep, $('#editor').value, currentFile);
    currentFile = btn.getAttribute('data-file');
    $('#fileTabs').querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    $('#editor').value = getCode(curMod, curStep, currentFile);
    updateHl();
  };

  // Editor Input Listener
  $('#editor').onscroll = function () { $('#hl').scrollTop = $('#editor').scrollTop; $('#hl').scrollLeft = $('#editor').scrollLeft; };
  $('#editor').oninput = function () {
    setCode(curMod, curStep, $('#editor').value, currentFile);
    updateHl();
    updatePreview();
  };

  // Copy-Paste Protection & PIN Handling
  var pasteToggle = $('#pasteProtectionToggle');
  var isPasteProtected = get('pasteProtection', true);

  function updatePasteBadges() {
    isPasteProtected = get('pasteProtection', true);
    if (pasteToggle) pasteToggle.checked = isPasteProtected;
    var b1 = $('#unlockedPasteBadge');
    var b2 = $('#sidebarUnlockedBadge');
    if (b1) b1.hidden = isPasteProtected;
    if (b2) b2.hidden = isPasteProtected;
  }

  if (pasteToggle) {
    pasteToggle.onclick = function (e) {
      if (!pasteToggle.checked) {
        // Trying to disable protection -> require PIN
        e.preventDefault();
        var customPin = get('teacherPin', null);
        var inputPin = prompt('🔒 Lehrkräfte-PIN zur Deaktivierung der Copy-Paste-Sperre eingeben:\n\n(Die PIN ist in config.json hinterlegt)');
        if (inputPin === null) return; // Canceled
        
        var cleanInput = inputPin.trim().toLowerCase();
        var mainPin = CONFIG.teacher_pin.toLowerCase();
        var altPin = CONFIG.alt_teacher_pin ? CONFIG.alt_teacher_pin.toLowerCase() : '';
        var isCorrect = (cleanInput === mainPin) || (altPin && cleanInput === altPin) || (customPin && cleanInput === customPin.toLowerCase());
        
        if (isCorrect) {
          set('pasteProtection', false);
          updatePasteBadges();
          alert('✓ Copy-Paste-Sperre deaktiviert.');
        } else {
          pasteToggle.checked = true;
          alert('❌ Falsche PIN! Die Copy-Paste-Sperre bleibt aktiv.');
        }
      } else {
        // Re-enabling protection -> no PIN needed
        set('pasteProtection', true);
        updatePasteBadges();
      }
    };
  }

  function handlePasteBlock(e) {
    if (!isPasteProtected) return;
    e.preventDefault();
    var warning = $('#pasteWarning');
    if (warning) {
      warning.hidden = false;
      if (window._pasteWarnTimer) clearTimeout(window._pasteWarnTimer);
      window._pasteWarnTimer = setTimeout(function () {
        warning.hidden = true;
      }, 5000);
    }
  }

  var edElem = $('#editor');
  if (edElem) {
    edElem.onpaste = handlePasteBlock;
    edElem.ondrop = handlePasteBlock;
  }

  // Initial badge state update
  updatePasteBadges();

  // Console listener
  window.addEventListener('message', function (e) {
    if (!e.data || !e.data.type) return;
    var panel = $('#consolePanel');
    var logBox = $('#consoleLog');
    panel.hidden = false;
    var line = document.createElement('div');
    line.style.color = e.data.type === 'error' ? '#f87171' : '#38bdf8';
    line.textContent = '> ' + e.data.msg;
    logBox.appendChild(line);
  });

  $('#clearConsole').onclick = function () {
    $('#consoleLog').textContent = '';
  };

    // Check Code Solution
  $('#pruefen').onclick = function () {
    var st = step();
    if (!st || !st.checks) return;

    // Save current editor input before checking
    setCode(curMod, curStep, $('#editor').value, currentFile);

    var htmlCode = getCode(curMod, curStep, 'html');
    var cssCode = getCode(curMod, curStep, 'css');
    var jsCode = getCode(curMod, curStep, 'js');

    var fullPreview = previewCode();
    var d = new DOMParser().parseFromString(fullPreview, 'text/html');
    var ctx = { bilder: Object.keys(IMG), html: htmlCode, css: cssCode, js: jsCode };

    var failed = [];
    st.checks.forEach(function (chk) {
      try {
        var res = chk.test(d, htmlCode, ctx);
        if (!res) failed.push(chk.text);
      } catch (err) {
        failed.push(chk.text + ' (Fehler: ' + err.message + ')');
      }
    });

    if (failed.length === 0) {
      set('done:' + key(curMod, curStep), true);
      alert('✓ Hervorragend! Alle Prüfungen für diese Folie wurden bestanden.');
      renderSubNav();
      renderFolienKnöpfe();
    } else {
      alert('❌ Noch nicht ganz geschafft:\n• ' + failed.join('\n• '));
    }
  };

  // Show Pattern Solution
  $('#zeigen').onclick = function () {
    var st = step();
    if (!st || !st.loesung) return;
    if (confirm('Möchtest du die Musterlösung in deinen Editor einsetzen? Dein aktueller Code wird überschrieben.')) {
      if (typeof st.loesung === 'object') {
        if (st.loesung.html !== undefined) setCode(curMod, curStep, st.loesung.html, 'html');
        if (st.loesung.css !== undefined) setCode(curMod, curStep, st.loesung.css, 'css');
        if (st.loesung.js !== undefined) setCode(curMod, curStep, st.loesung.js, 'js');
      } else {
        var targetFile = currentFile;
        if (st.dateien && st.dateien.indexOf(currentFile) === -1) {
          targetFile = st.dateien[0] || 'html';
        }
        setCode(curMod, curStep, st.loesung, targetFile);
      }
      $('#editor').value = getCode(curMod, curStep, currentFile);
      updateHl();
      updatePreview();
    }
  };

  // Reset Step Code
  $('#reset').onclick = function () {
    if (confirm('Möchtest du den Code dieser Folie auf den Startzustand zurücksetzen?')) {
      var htmlStart = resolveStartCode(curMod, curStep, 'html');
      var cssStart = resolveStartCode(curMod, curStep, 'css');
      var jsStart = resolveStartCode(curMod, curStep, 'js');

      setCode(curMod, curStep, htmlStart, 'html');
      setCode(curMod, curStep, cssStart, 'css');
      setCode(curMod, curStep, jsStart, 'js');

      $('#editor').value = getCode(curMod, curStep, currentFile);
      updateHl();
      updatePreview();
    }
  };

  // Render Theory Test
  function renderTest(st) {
    var container = $('#testFragen');
    container.textContent = '';
    var resultDiv = $('#testErgebnis');
    resultDiv.hidden = true;

    var fragen = st.fragen || [];
    var savedTest = get('test:' + curMod, null);

    fragen.forEach(function (q, qIdx) {
      var box = document.createElement('div');
      box.className = 'frage-box';
      box.innerHTML = '<p>' + (qIdx + 1) + '. ' + q.f + '</p>';

      q.o.forEach(function (optText, oIdx) {
        var lbl = document.createElement('label');
        lbl.className = 'option-label';
        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'q_' + qIdx;
        radio.value = oIdx;

        if (savedTest && savedTest.answers && savedTest.answers[qIdx] === oIdx) {
          radio.checked = true;
        }

        lbl.appendChild(radio);
        lbl.appendChild(document.createTextNode(' ' + optText));
        box.appendChild(lbl);
      });

      container.appendChild(box);
    });

    if (savedTest) {
      resultDiv.hidden = false;
      resultDiv.style.background = savedTest.score >= 75 ? '#d1e7dd' : '#f8d7da';
      resultDiv.style.color = savedTest.score >= 75 ? '#0f5132' : '#842029';
      resultDiv.innerHTML = '<strong>Letztes Ergebnis:</strong> ' + savedTest.score + ' % (' + (savedTest.score >= 75 ? 'Bestanden ✓' : 'Nicht bestanden') + ') vom ' + savedTest.date;
    }
  }

  // Submit Theory Test
  $('#testAbgeben').onclick = function () {
    var st = step();
    if (!st || !st.fragen) return;

    var fragen = st.fragen;
    var correctCount = 0;
    var answers = [];

    fragen.forEach(function (q, qIdx) {
      var selected = document.querySelector('input[name="q_' + qIdx + '"]:checked');
      var val = selected ? parseInt(selected.value, 10) : -1;
      answers.push(val);
      if (val === q.r) correctCount++;
    });

    var score = Math.round((correctCount / fragen.length) * 100);
    var dateStr = new Date().toLocaleString('de-DE');
    var resultObj = { score: score, correct: correctCount, total: fragen.length, answers: answers, date: dateStr };
    
    set('test:' + curMod, resultObj);

    var resultDiv = $('#testErgebnis');
    resultDiv.hidden = false;
    resultDiv.style.background = score >= 75 ? '#d1e7dd' : '#f8d7da';
    resultDiv.style.color = score >= 75 ? '#0f5132' : '#842029';
    resultDiv.innerHTML = '<strong>Ergebnis:</strong> ' + correctCount + ' von ' + fragen.length + ' Fragen richtig (' + score + ' %). ' + (score >= 75 ? 'Herzlichen Glückwunsch, du hast den Theorietest bestanden! ✓' : 'Bitte wiederhole den Stoff und versuche es erneut.');

    renderSubNav();
  };

  // Render Reflexion
  function renderReflexion(st) {
    var container = $('#reflexionForm');
    container.textContent = '';
    var items = st.items || [];

    var table = document.createElement('table');
    table.className = 'refl-table';
    table.innerHTML = '<thead><tr><th>Ich kann…</th><th>sicher</th><th>unsicher</th><th>noch nicht</th></tr></thead>';
    var tbody = document.createElement('tbody');

    items.forEach(function (itemText, idx) {
      var tr = document.createElement('tr');
      var tdText = document.createElement('td');
      tdText.textContent = itemText;
      tr.appendChild(tdText);

      var savedVal = get('refl:' + curMod + '-' + idx, '');

      ['sicher', 'unsicher', 'noch nicht'].forEach(function (val) {
        var tdRadio = document.createElement('td');
        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'refl_' + idx;
        radio.value = val;
        if (savedVal === val) radio.checked = true;

        radio.onchange = function () {
          set('refl:' + curMod + '-' + idx, val);
          renderSubNav();
        };

        tdRadio.appendChild(radio);
        tr.appendChild(tdRadio);
      });

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    container.appendChild(table);
  }

  // File Downloads (Code, Theory Test, Reflexion)
  function downloadFile(filename, content, type) {
    var blob = new Blob([content], { type: type || 'text/html;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function getNachname() {
    var name = ($('#nachname').value || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
    return name || 'Muster';
  }

  // Handle Download Button in Control Bar / Test / Reflexion
  $('#download').onclick = function () {
    var st = step();
    if (!st) return;

    if (st.test) {
      saveTheoryTestReport();
    } else if (st.reflexion) {
      saveReflexionReport();
    } else {
      // Code Step Download
      var ext = currentFile === 'css' ? 'css' : currentFile === 'js' ? 'js' : 'html';
      var gCode = gOf(st);
      var folienNum = curStep + 1;
      var filename = 'HC' + (curMod + 1) + '_' + getNachname() + '_' + gCode + '_F' + folienNum + '.' + ext;
      var content = $('#editor').value;
      downloadFile(filename, content, ext === 'html' ? 'text/html' : 'text/plain');
    }
  };

  $('#testSave').onclick = saveTheoryTestReport;
  $('#reflSave').onclick = saveReflexionReport;

  function saveTheoryTestReport() {
    var savedTest = get('test:' + curMod, null);
    var st = step();
    var fragen = st.fragen || [];
    var nachname = getNachname();
    var filename = 'HC' + (curMod + 1) + '_' + nachname + '_Modultest_Theorie.html';
    var esc = PreviewEngine.escapeHtml;

    var html = '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\';"><title>Modultest Theorie - ' + esc(M[curMod].titel) + '</title><style>body{font-family:sans-serif;padding:2rem;line-height:1.6;}h1{color:#1e293b;}.card{background:#f8fafc;border:1px solid #cbd5e1;padding:1rem;margin-bottom:1rem;border-radius:6px;}</style></head><body>';
    html += '<h1>Modultest Theorie: ' + esc(M[curMod].titel) + '</h1>';
    html += '<p><strong>Schüler/in:</strong> ' + esc(nachname) + '</p>';
    if (savedTest) {
      var scoreVal = Number(savedTest.score) || 0;
      html += '<p><strong>Ergebnis:</strong> ' + scoreVal + ' % (' + (scoreVal >= 75 ? 'Bestanden' : 'Nicht bestanden') + ') am ' + esc(savedTest.date) + '</p>';
    } else {
      html += '<p><em>Noch kein Testergebnis gespeichert.</em></p>';
    }

    html += '<h2>Fragen & Antworten</h2>';
    fragen.forEach(function (q, idx) {
      var userAns = savedTest && savedTest.answers ? savedTest.answers[idx] : -1;
      html += '<div class="card">';
      html += '<p><strong>' + (idx + 1) + '. ' + esc(q.f) + '</strong></p>';
      q.o.forEach(function (opt, oIdx) {
        var mark = oIdx === q.r ? ' (Richtig)' : (oIdx === userAns ? ' (Deine Antwort)' : '');
        html += '<p>' + (oIdx === userAns ? '► ' : '  ') + esc(opt) + esc(mark) + '</p>';
      });
      html += '</div>';
    });

    html += '<footer style="margin-top:2rem; font-size:0.8rem; color:#64748b; border-top:1px solid #cbd5e1; padding-top:0.5rem;"><p>Fortschritt und Testergebnis dienen deiner Übung. Sie liegen auf deinem Gerät. Für Noten zählt, was du in Moodle abgibst.</p></footer>';
    html += '</body></html>';
    downloadFile(filename, html);
  }

  function saveReflexionReport() {
    var st = step();
    var items = st.items || [];
    var nachname = getNachname();
    var filename = 'HC' + (curMod + 1) + '_' + nachname + '_Reflexion.html';
    var esc = PreviewEngine.escapeHtml;

    var html = '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\';"><title>Selbstreflexion - ' + esc(M[curMod].titel) + '</title><style>body{font-family:sans-serif;padding:2rem;line-height:1.6;}table{width:100%;border-collapse:collapse;}th,td{border:1px solid #cbd5e1;padding:0.6rem;text-align:left;}th{background:#f1f5f9;}</style></head><body>';
    html += '<h1>Selbstreflexion: ' + esc(M[curMod].titel) + '</h1>';
    html += '<p><strong>Schüler/in:</strong> ' + esc(nachname) + '</p>';

    html += '<table><thead><tr><th>Ich kann…</th><th>Einschätzung</th></tr></thead><tbody>';
    items.forEach(function (itemText, idx) {
      var ans = get('refl:' + curMod + '-' + idx, 'nicht angegeben');
      html += '<tr><td>' + esc(itemText) + '</td><td><strong>' + esc(ans) + '</strong></td></tr>';
    });
    html += '</tbody></table><footer style="margin-top:2rem; font-size:0.8rem; color:#64748b; border-top:1px solid #cbd5e1; padding-top:0.5rem;"><p>Fortschritt und Selbsteinschätzung dienen deiner Übung. Sie liegen auf deinem Gerät. Für Noten zählt, was du in Moodle abgibst.</p></footer></body></html>';

    downloadFile(filename, html);
  }

  // Surname storage
  $('#nachname').value = get('nachname', '');
  $('#nachname').oninput = function () {
    set('nachname', $('#nachname').value);
  };

  // Image Upload Handler (SEC-08)
  $('#bildInput').onchange = function () {
    var f = $('#bildInput').files[0];
    if (!f) return;

    if (Object.keys(IMG).length >= 3) {
      alert('Du hast bereits 3 Bilder geladen. Lösche zuerst vorhandene Bilder mit "Meine Bilder löschen".');
      return;
    }

    var allowed = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (allowed.indexOf(f.type) === -1) {
      alert('Ungültiges Bildformat. Erlaubt sind PNG, JPEG, GIF, WebP und SVG.');
      return;
    }

    if (f.size > 2 * 1024 * 1024) {
      alert('Die Bilddatei ist zu groß (maximal 2 MB erlaubt).');
      return;
    }

    var cleanName = f.name.replace(/[^A-Za-z0-9._-]/g, '_');

    var r = new FileReader();
    r.onload = function () {
      var dataUrl = r.result;
      if (f.type !== 'image/svg+xml') {
        var img = new Image();
        img.onload = function () {
          var maxDim = 800;
          var w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            var canvas = document.createElement('canvas');
            if (w > h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
            canvas.width = w; canvas.height = h;
            var ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          }
          saveImageObj(cleanName, dataUrl);
        };
        img.src = dataUrl;
      } else {
        saveImageObj(cleanName, dataUrl);
      }
    };
    r.readAsDataURL(f);
  };

  function saveImageObj(name, url) {
    var oldImg = {};
    for (var k in IMG) oldImg[k] = IMG[k];
    IMG[name] = url;
    try {
      set('imgs', IMG);
      $('#bildInfo').textContent = 'Bild "' + name + '" geladen.';
      renderBildListe();
      updatePreview();
    } catch (e) {
      IMG = oldImg;
      alert('Nicht genügend Speicherplatz im Browser. Wähle ein kleineres Bild oder lösche andere Bilder.');
    }
  }

  $('#bildLoeschen').onclick = function () {
    if (confirm('Möchtest du alle hochgeladenen Bilder aus diesem Browser löschen?')) {
      IMG = {};
      set('imgs', {});
      renderBildListe();
      updatePreview();
    }
  };

  function renderBildListe() {
    var l = $('#bildListe');
    if (!l) return;
    var keys = Object.keys(IMG);
    l.textContent = keys.length ? keys.join(', ') : 'keine';
  }

  
  // Hilfe & Modal Event Listeners
  var toggleHilfeBtn = $('#toggleHilfeBtn');
  if (toggleHilfeBtn) {
    toggleHilfeBtn.onclick = function() {
      var hilfeBox = $('#hilfeContentBox');
      if (!hilfeBox) return;
      var isHidden = hilfeBox.hidden;
      hilfeBox.hidden = !isHidden;
      var arrow = $('#hilfeArrow');
      if (arrow) arrow.textContent = !isHidden ? '▼' : '▲';
    };
  }

  var openSidebarHilfe = $('#openSidebarHilfe');
  if (openSidebarHilfe) {
    openSidebarHilfe.onclick = function() {
      if (viewMode !== 'mod') return;
      $('#lernen').hidden = false;
      $('#testSec').hidden = true;
      $('#reflexion').hidden = true;
      var hilfeBox = $('#hilfeContentBox');
      if (hilfeBox) {
        hilfeBox.hidden = false;
        var arrow = $('#hilfeArrow');
        if (arrow) arrow.textContent = '▲';
      }
      var toggleBox = $('#hilfeToggleBox');
      if (toggleBox) toggleBox.scrollIntoView({ behavior: 'smooth' });
    };
  }

  var openAllHilfeBtn = $('#openAllHilfeBtn');
  if (openAllHilfeBtn) {
    openAllHilfeBtn.onclick = function() {
      window.openWissensspeicher(curMod);
    };
  }

  var closeModalBtn = $('#closeModalBtn');
  if (closeModalBtn) {
    closeModalBtn.onclick = window.closeAllHilfeModal;
  }

  var modalOverlay = $('#allHilfeModal');
  if (modalOverlay) {
    modalOverlay.onclick = function(e) {
      if (e.target === modalOverlay) window.closeAllHilfeModal();
    };
  }

  var modalSearchInput = $('#modalSearchInput');
  if (modalSearchInput) {
    modalSearchInput.oninput = function() {
      var activeChBtn = $('#modalChapterFilter .modal-ch-btn.active');
      var mIdx = activeChBtn ? parseInt(activeChBtn.getAttribute('data-mod'), 10) : curMod;
      renderModalBody(mIdx, modalSearchInput.value);
    };
  }

  
  // Run Code & Clear Data Event Listeners
  var runCodeBtn = $('#runCodeBtn');
  if (runCodeBtn) {
    runCodeBtn.onclick = function() {
      runPreview();
    };
  }

  function clearAllData() {
    if (!confirm('Alle deine gespeicherten Daten (Code, Name, Reflexion, Bilder) auf diesem Gerät löschen?')) return;
    try {
      Object.keys(localStorage).filter(function(k) { return k.indexOf(K) === 0; })
        .forEach(function(k) { localStorage.removeItem(k); });
    } catch(e) {}
    location.reload();
  }

  var clearDataBtn = $('#clearDataBtn');
  if (clearDataBtn) {
    clearDataBtn.onclick = clearAllData;
  }

  // Initialization
  renderBildListe();

  if (viewMode === 'dash') {
    switchToDashboard();
  } else {
    switchToModule(curMod, curStep);
  }

})();


