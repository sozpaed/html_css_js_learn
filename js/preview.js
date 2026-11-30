/* preview.js - Shared preview building & security bridge logic */
(function(exports) {
  'use strict';

  var PREVIEW_CSP = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none';";

  function parentOrigin() {
    return (window.location.origin && window.location.origin !== 'null') ? window.location.origin : '*';
  }

  function escapeHtml(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/[&<>"']/g, function(c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function bridgeSource() {
    var to = JSON.stringify(parentOrigin());
    return '(function(){\n' +
      '  var TO = ' + to + ';\n' +
      '  function send(t, m) { try { parent.postMessage({ type: t, msg: String(m).slice(0, 500) }, TO); } catch(e){} }\n' +
      '  var L = console.log, E = console.error;\n' +
      '  console.log = function() { send("log", [].slice.call(arguments).join(" ")); if (L) L.apply(console, arguments); };\n' +
      '  console.error = function() { send("error", [].slice.call(arguments).join(" ")); if (E) E.apply(console, arguments); };\n' +
      '  window.onerror = function(m, u, l) { send("error", m + " (Zeile " + l + ")"); };\n' +
      '  window.addEventListener("load", function() { send("loaded", ""); });\n' +
      '  document.addEventListener("click", function(e) {\n' +
      '    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;\n' +
      '    if (!a) return;\n' +
      '    var h = a.getAttribute("href") || "";\n' +
      '    if (h.charAt(0) === "#" || h.indexOf("about:srcdoc#") === 0) return;\n' +
      '    e.preventDefault();\n' +
      '    send("link", "Verweis: " + h + (a.target ? " | target=" + a.target : "") + (a.rel ? " | rel=" + a.rel : "") + (a.hasAttribute("download") ? " | download" : ""));\n' +
      '  }, true);\n' +
      '})();';
  }

  function buildPreview(htmlCode, cssCode, jsCode, imageMap) {
    htmlCode = htmlCode || '';
    cssCode = cssCode || '';
    jsCode = jsCode || '';
    imageMap = imageMap || {};

    var c = htmlCode;
    Object.keys(imageMap).forEach(function(nm) {
      ['"', "'"].forEach(function(q) {
        c = c.split(q + nm + q).join(q + imageMap[nm] + q);
      });
    });

    var doc = new DOMParser().parseFromString(c, 'text/html');
    if (!doc.head) {
      var head = doc.createElement('head');
      doc.documentElement.insertBefore(head, doc.documentElement.firstChild);
    }
    if (!doc.body) {
      var body = doc.createElement('body');
      doc.documentElement.appendChild(body);
    }

    var csp = doc.createElement('meta');
    csp.setAttribute('http-equiv', 'Content-Security-Policy');
    csp.setAttribute('content', PREVIEW_CSP);
    doc.head.insertBefore(csp, doc.head.firstChild);

    var bridge = doc.createElement('script');
    bridge.textContent = bridgeSource();
    doc.head.insertBefore(bridge, csp.nextSibling);

    if (cssCode) {
      var st = doc.createElement('style');
      st.textContent = cssCode;
      doc.head.appendChild(st);
    }

    if (jsCode) {
      var sc = doc.createElement('script');
      sc.textContent = jsCode.replace(/<\/script/gi, '<\\/script');
      doc.body.appendChild(sc);
    }

    var anchors = doc.querySelectorAll('a[href^="#"]');
    if (anchors.length) {
      [].forEach.call(anchors, function(a) {
        var href = a.getAttribute('href');
        a.setAttribute('href', 'about:srcdoc' + href);
      });
    }

    return '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
  }

  exports.PREVIEW_CSP = PREVIEW_CSP;
  exports.parentOrigin = parentOrigin;
  exports.escapeHtml = escapeHtml;
  exports.bridgeSource = bridgeSource;
  exports.buildPreview = buildPreview;

})(typeof exports !== 'undefined' ? exports : (window.PreviewEngine = {}));
