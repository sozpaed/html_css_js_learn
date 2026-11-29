/* Modul 3: Verknüpfungen und Verweise. Eine Folie je Element oder Attribut. */
(function () {
  function n(d, s) { return d.querySelectorAll(s).length; }
  function C(t, f) { return { text: t, test: f }; }
  function S(level, titel, info, aufgabe, loesung, checks, o) {
    var s = { level: level, titel: titel, info: info, aufgabe: aufgabe, loesung: loesung, checks: checks };
    for (var k in o) s[k] = o[k]; return s;
  }
  function X(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; }
  function list(d, s) { return [].slice.call(d.querySelectorAll(s)); }
  function all(d, s, f) { var l = list(d, s); return l.length > 0 && l.every(f); }
  function some(d, s, f) { return list(d, s).some(f); }
  var cBau = C('Alle Tags sind richtig geschlossen und geschachtelt', function (d, c) { return window.HCLIB.baumOk(c); });
  function href(a) { return a.getAttribute('href') || ''; }
  function txt(a) { return a.textContent.trim(); }
  function isExt(a) { return /^https?:\/\/\S+$/i.test(href(a)); }
  function internal(d) { return list(d, 'a[href^="#"]').filter(function (a) { return href(a).length > 1; }); }
  function idsUnique(d) { var ids = list(d, '[id]').map(function (e) { return e.id; }); return ids.every(function (x, i) { return ids.indexOf(x) === i; }); }
  function targetsOk(d) { var l = internal(d); return l.length > 0 && l.every(function (a) { return !!d.getElementById(href(a).slice(1)); }); }
  function blankRel(d) { var l = list(d, 'a[target="_blank"]'); return l.length > 0 && l.every(function (a) { return /(^|\s)noopener(\s|$)/.test(a.getAttribute('rel') || ''); }); }
  function eindeutig(d) { var m = {}; return list(d, 'a').every(function (a) { var t = txt(a).toLowerCase(); if (m[t] === undefined) { m[t] = href(a); return true; } return m[t] === href(a); }); }
  var GENERIC = /^(hier|hier klicken|klick hier|klicke hier|mehr|mehr erfahren|link|weiter)$/i;

  /* Ausgangspunkt: der Lebenslauf aus dem Praxisteil von Modul 2 */
  var M2 = window.MODULES[1], PX = M2.schritte.filter(function (s) { return s.kurz === 'Praxis'; })[0], PXI = M2.schritte.indexOf(PX), BASE = PX.loesung;
  function slug(t) { return t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function addIds(c) { return c.replace(/<h2>([^<]*)<\/h2>/g, function (m, t) { return '<h2 id="' + slug(t) + '">' + t + '</h2>'; }); }
  function toc(c) {
    var l = [];
    c.replace(/<h2 id="([^"]*)">([^<]*)<\/h2>/g, function (m, i, t) { l.push('    <li><a href="#' + i + '">' + t + '</a></li>\n'); return m; });
    return '  <p><strong>Inhalt</strong></p>\n  <ul>\n' + l.join('') + '  </ul>\n';
  }
  function A1(o) {
    return '<a href="https://www.example.org/"' + (o.blank ? ' target="_blank"' : '') + (o.rel ? ' rel="noopener noreferrer"' : '') + (o.tit ? ' title="Beispielseite in neuem Tab öffnen"' : '') +
      '>' + (o.acc ? 'Beispielseite mit Informationen zum Praktikum' : 'Beispielseite') + '</a>';
  }
  var STAT = '  <h2>Meine Stationen</h2>\n  <ul>\n    <li><a href="https://www.example.org/schule" target="_blank" rel="noopener noreferrer">Meine Schule: Informationen und Termine (öffnet in neuem Tab)</a></li>\n    <li><a href="https://www.example.org/verein" target="_blank" rel="noopener noreferrer">Mein Sportverein: Trainingszeiten (öffnet in neuem Tab)</a></li>\n    <li><a href="https://www.example.org/praktikum" target="_blank" rel="noopener noreferrer">Mein Praktikumsbetrieb: Über uns (öffnet in neuem Tab)</a></li>\n  </ul>\n';
  function sol(o) {
    var b = '';
    if (o.l1) b += '  <h2>Links</h2>\n  <p>Mehr Beispiele findest du auf der ' + A1(o) + '.</p>\n' +
      (o.dl ? '  <p><a href="lebenslauf.pdf"' + (o.type ? ' type="application/pdf"' : '') + ' download>' + (o.acc ? 'Lebenslauf als PDF herunterladen' : 'Lebenslauf herunterladen') + '</a></p>\n' : '') +
      (o.relp ? '  <p><a href="kontakt.html">Kontakt</a></p>\n' : '');
    if (o.stat) b += STAT;
    if (o.mail) b += '  <h2>Kontaktdaten</h2>\n  <p>E-Mail: <a href="mailto:max.muster@example.org?subject=Bewerbung">' + (o.vis ? 'max.muster@example.org' : 'E-Mail schreiben') + '</a></p>\n' +
      (o.tel ? '  <p>Telefon: <a href="tel:+491234567890">' + (o.vis ? '01234 567890' : 'Anrufen') + '</a></p>\n' : '');
    var h = BASE.replace('</body>', b + '</body>');
    if (o.ids) h = addIds(h);
    if (o.toc) h = h.replace('</h1>\n', '</h1>\n' + toc(h));
    if (o.up) h = h.replace('</body>', '  <p><a href="#">Nach oben</a></p>\n</body>');
    return h;
  }
  var b1 = { l1: 1 }, b2 = X(b1, { blank: 1 }), b3 = X(b2, { rel: 1 }), b4 = X(b3, { tit: 1 }), b5 = X(b4, { dl: 1 }), b6 = X(b5, { type: 1 }), b7 = X(b6, { relp: 1 }),
    b8 = X(b7, { ids: 1 }), b9 = X(b8, { toc: 1 }), b10 = X(b9, { up: 1 }), r4 = X(b10, { acc: 1 }), e1 = X(r4, { mail: 1 }), e2 = X(e1, { tel: 1 }), e3 = X(e2, { vis: 1 }), px = X(r4, { stat: 1 });

  var HEAD = ['<!DOCTYPE html>', '<html lang="de">', '<head>', '  <meta charset="utf-8">'];
  var FEHLER = HEAD.concat(['  <title>Fehlersuche</title>', '</head>', '<body>', '  <h1>Meine Links</h1>', '  <ul>', '    <li><a href="#Schule">Zur Schule</a></li>', '    <li><a href="#interessen">Zu den Interessen</a></li>', '  </ul>', '  <h2 id="schule">Schule</h2>',
    '  <p>Mehr Informationen findest du <a href="https://www.example.org/schule" target="_blank">hier klicken</a>.</p>', '  <h2 id="schule">Interessen</h2>', '  <p>Beispiel: <a href="https://www.example.org/hobby">Hobbyseite</p>', '</body>', '</html>', '']).join('\n');
  var FIX = HEAD.concat(['  <title>Fehlersuche</title>', '</head>', '<body>', '  <h1>Meine Links</h1>', '  <ul>', '    <li><a href="#schule">Zur Schule</a></li>', '    <li><a href="#interessen">Zu den Interessen</a></li>', '  </ul>', '  <h2 id="schule">Schule</h2>',
    '  <p>Mehr Informationen findest du auf der <a href="https://www.example.org/schule" target="_blank" rel="noopener noreferrer">Seite zur Schule (öffnet in neuem Tab)</a>.</p>', '  <h2 id="interessen">Interessen</h2>', '  <p>Beispiel: <a href="https://www.example.org/hobby">Hobbyseite</a></p>', '</body>', '</html>', '']).join('\n');
  var KSTART = HEAD.concat(['  <title></title>', '</head>', '<body>', '  <!-- Schreibe hier die Seite kontakt.html -->', '</body>', '</html>', '']).join('\n');
  var KFIX = HEAD.concat(['  <title>Kontakt</title>', '</head>', '<body>', '  <h1>Kontakt</h1>', '  <p>Max Muster, Musterstraße 1, 12345 Musterstadt</p>', '  <p><a href="lebenslauf.html">Zurück zum Lebenslauf</a></p>', '</body>', '</html>', '']).join('\n');
  var prev = { fromPrev: true };

  window.MODULES.push({
    titel: 'Modul 3: Verknüpfungen und Verweise',
    gruppen: { M: 'M - Grundlagen', R: 'R - Zusammenführung', E: 'E - Erweiterungen', T: 'Modultest', X: 'Reflexion' },
    schritte: [
      S('M', 'Verweis: a und href',
        '<p>Verweise (Links) verbinden Seiten miteinander. Das Element <code>a</code> (<em>anchor</em>, Anker) erzeugt einen Verweis. Das Attribut <code>href</code> (<em>hypertext reference</em>, Verweisziel) nennt das Ziel. Der Text zwischen den Tags, der <strong>Linktext</strong>, ist das, worauf man klickt.</p><pre><code>&lt;a href="https://www.example.org/"&gt;Linktext&lt;/a&gt;</code></pre><p><code>https://www.example.org/</code> ist eine <strong>absolute URL</strong>: eine vollständige Adresse mit Protokoll (<code>https://</code>) und Domain. <code>example.org</code> ist eine Domain, die extra für Übungen reserviert ist. Der Verweis steht <em>im</em> Absatz.</p>',
        '<p><strong>Aufgabe:</strong> Dein Lebenslauf aus Modul 2 ist übernommen. Schreibe am Ende eine <code>h2</code> „Links“ und darunter einen Absatz mit einem Verweis auf <code>https://www.example.org/</code>. Linktext: „Beispielseite“.</p>',
        sol(b1), [C('Ein a verweist mit href auf eine https-Adresse und hat einen Linktext', function (d) { return some(d, 'a', function (a) { return isExt(a) && txt(a).length >= 3; }); }), cBau], { fromMod: [1, PXI] }),
      S('M', 'Neuer Tab: target',
        '<p>Das Attribut <code>target</code> (Ziel) bestimmt, wo das Ziel geöffnet wird. <code>_self</code> (selbst) öffnet im selben Tab und ist der Standard. <code>_blank</code> (leer) öffnet in einem neuen Tab oder Fenster. Weitere Werte (<code>_parent</code>, <code>_top</code>, Rahmennamen) betreffen Rahmen (Frames) und werden heute kaum noch gebraucht. Bei externen Seiten ist ein neuer Tab sinnvoll, weil deine Seite offen bleibt.</p>',
        '<p><strong>Aufgabe:</strong> Lass den Verweis auf die Beispielseite in einem neuen Tab öffnen.</p>',
        sol(b2), [C('Ein a hat target="_blank"', function (d) { return n(d, 'a[target="_blank"]') >= 1; }), cBau], prev),
      S('M', 'Sicherheit: rel',
        '<p>Das Attribut <code>rel</code> (<em>relationship</em>, Beziehung) beschreibt, in welcher Beziehung dein Dokument zum Ziel steht. Bei Verweisen mit <code>target="_blank"</code> schreibt man <code>rel="noopener noreferrer"</code>: <code>noopener</code> verhindert, dass die neue Seite Zugriff auf deine Seite bekommt, <code>noreferrer</code> verrät dem Ziel nicht, woher der Besucher kommt. Mehrere Werte trennst du mit einem Leerzeichen.</p><p><strong>Zum Lesen:</strong> <code>nofollow</code> bittet Suchmaschinen, dem Verweis nicht zu folgen, <code>external</code> kennzeichnet eine fremde Website, <code>alternate</code> verweist auf eine andere Fassung des Dokuments.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze beim Verweis mit <code>target="_blank"</code> das Attribut <code>rel="noopener noreferrer"</code>.</p>',
        sol(b3), [C('Jeder Verweis mit target="_blank" hat rel mit noopener', function (d) { return blankRel(d); }), cBau], prev),
      S('M', 'Hinweistext: title',
        '<p>Das Attribut <code>title</code> (Titel) liefert zusätzliche Informationen zum Verweis. Browser zeigen sie als kleinen Hinweis, wenn der Mauszeiger über dem Verweis steht. Auf Touchgeräten fehlt dieser Hinweis, deshalb ersetzt <code>title</code> nie einen guten Linktext.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze beim Verweis ein <code>title</code> mit mindestens 10 Zeichen, z. B. „Beispielseite in neuem Tab öffnen“.</p>',
        sol(b4), [C('Ein Verweis mit target="_blank" hat ein title mit mindestens 10 Zeichen', function (d) { return some(d, 'a[target="_blank"]', function (a) { return (a.getAttribute('title') || '').trim().length >= 10; }); }), cBau], prev),
      S('M', 'Herunterladen: download',
        '<p>Das Attribut <code>download</code> (Herunterladen) sagt dem Browser, dass er das Ziel speichern soll, statt es anzuzeigen. Es hat keinen Wert: <code>&lt;a href="lebenslauf.pdf" download&gt;</code>. Das Ziel ist hier eine Datei auf derselben Website, die im selben Ordner liegt.</p>',
        '<p><strong>Aufgabe:</strong> Schreibe unter den Verweis einen neuen Absatz mit einem Verweis auf <code>lebenslauf.pdf</code> mit dem Attribut <code>download</code> (Linktext: „Lebenslauf herunterladen“).</p>',
        sol(b5), [C('Ein a mit href und download hat einen Linktext', function (d) { return some(d, 'a[download]', function (a) { return href(a).length > 0 && txt(a).length >= 3; }); }), cBau], prev),
      S('M', 'Dateityp: type',
        '<p>Das Attribut <code>type</code> (Typ) nennt den <strong>MIME-Typ</strong>, also die Art der Datei am Ziel. Er besteht aus Hauptart und Unterart, getrennt durch einen Schrägstrich: <code>application/pdf</code> (PDF-Datei), <code>text/html</code> (Webseite), <code>image/png</code> (Bild). Der Typ ist nur ein Hinweis für Browser und Besucher.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze beim Download-Verweis <code>type="application/pdf"</code>.</p>',
        sol(b6), [C('Ein a hat type mit einem MIME-Typ wie application/pdf', function (d) { return some(d, 'a[type]', function (a) { return /^[a-z]+\/[a-z0-9.+-]+$/i.test(a.getAttribute('type') || ''); }); }), cBau], prev),
      S('M', 'URLs: absolut und relativ',
        '<p>Eine URL hat Teile: <code>https://www.example.org/ordner/seite.html#abschnitt</code> besteht aus Protokoll (<code>https://</code>), Domain (<code>www.example.org</code>), Pfad (<code>/ordner/seite.html</code>) und Fragment (<code>#abschnitt</code>).</p><p><strong>Absolute</strong> URLs sind vollständig, sie führen zu anderen Websites. <strong>Relative</strong> URLs beschreiben den Weg vom aktuellen Dokument aus und führen zu Dateien der eigenen Website: <code>kontakt.html</code> (gleicher Ordner), <code>unterordner/seite.html</code> (Unterordner), <code>../seite.html</code> (ein Ordner höher). Groß- und Kleinschreibung zählt.</p>',
        '<p><strong>Aufgabe:</strong> Schreibe einen weiteren Absatz mit einem relativen Verweis auf <code>kontakt.html</code> (Linktext „Kontakt“). Die Seite schreibst du in einer späteren Folie. In der Vorschau führt der Verweis noch ins Leere.</p>',
        sol(b7), [C('Ein a verweist relativ auf kontakt.html', function (d) { return some(d, 'a[href="kontakt.html"]', function (a) { return txt(a).length >= 3; }); }), cBau], prev),
      S('M', 'Sprungmarke: id',
        '<p>Das Attribut <code>id</code> (<em>identifier</em>, Kennung) gibt einem Element einen eindeutigen Namen. Jeder Wert darf in der Datei nur <strong>einmal</strong> vorkommen. Erlaubt sind Buchstaben, Ziffern, Bindestrich und Unterstrich, keine Leerzeichen; am besten beginnt der Wert mit einem Buchstaben. Groß- und Kleinschreibung zählt: <code>Schule</code> ist nicht <code>schule</code>. Mit einer <code>id</code> wird ein Element zur <strong>Sprungmarke</strong>.</p><pre><code>&lt;h2 id="schule"&gt;Schule&lt;/h2&gt;</code></pre>',
        '<p><strong>Aufgabe:</strong> Gib deinen <code>h2</code>-Überschriften je eine eigene <code>id</code>, mindestens drei (z. B. <code>id="schule"</code>).</p>',
        sol(b8), [C('Mindestens drei h2 haben eine gültige id', function (d) { return list(d, 'h2[id]').filter(function (h) { return /^[A-Za-z][\w-]*$/.test(h.id); }).length >= 3; }), C('Jede id kommt nur einmal vor', function (d) { return idsUnique(d); }), cBau], prev),
      S('M', 'Interner Verweis: href mit #',
        '<p>Ein <strong>interner Verweis</strong> führt zu einer Stelle auf derselben Seite. Dafür schreibst du in <code>href</code> eine Raute und die <code>id</code> des Ziels: <code>&lt;a href="#schule"&gt;Zur Schule&lt;/a&gt;</code>. Die Seite wird nicht neu geladen, sie springt zur Sprungmarke. Wenn die <code>id</code> nicht existiert, passiert nichts.</p>',
        '<p><strong>Aufgabe:</strong> Schreibe direkt unter die <code>h1</code> einen Absatz mit fettem „Inhalt“ und darunter eine <code>ul</code> mit internen Verweisen auf mindestens drei deiner Abschnitte.</p>',
        sol(b9), [C('Mindestens drei interne Verweise in Listeneinträgen', function (d) { return internal(d).length >= 3 && n(d, 'li a[href^="#"]') >= 3; }), C('Jeder interne Verweis führt zu einer vorhandenen id', function (d) { return targetsOk(d); }), cBau], prev),
      S('M', 'Zurück nach oben: href="#"',
        '<p>Der Wert <code>#</code> allein ist ein Sonderfall: <code>&lt;a href="#"&gt;Nach oben&lt;/a&gt;</code> springt zum Anfang der Seite. Das hilft bei langen Seiten.</p>',
        '<p><strong>Aufgabe:</strong> Ergänze am Ende deiner Seite einen Absatz mit dem Verweis „Nach oben“ (<code>href="#"</code>).</p>',
        sol(b10), [C('Ein a hat href="#" und einen Linktext', function (d) { return some(d, 'a[href="#"]', function (a) { return txt(a).length >= 3; }); }), cBau], prev),
      S('R', 'Fehlersuche',
        '<p>Bei Verweisen bleiben Fehler oft unbemerkt: Das Ziel existiert nicht, eine <code>id</code> kommt doppelt vor, ein Endtag fehlt. Der Browser zeigt trotzdem etwas an. Teste deshalb jeden Verweis in der Vorschau und prüfe mit dem <a href="https://validator.w3.org" target="_blank" rel="noopener noreferrer">W3C Markup Validation Service</a> (öffnet in neuem Tab).</p>',
        '<p><strong>Aufgabe:</strong> Im Editor steht eine fehlerhafte Seite. Finde und behebe alle Fehler (es sind mindestens vier). Ersetze auch den schlechten Linktext „hier klicken“.</p>',
        FIX, [
          C('Alle Tags sind richtig geschlossen', function (d, c) { return window.HCLIB.baumOk(c); }),
          C('Jeder interne Verweis führt zu einer vorhandenen id (Groß-/Kleinschreibung beachten)', function (d) { return targetsOk(d); }),
          C('Jede id kommt nur einmal vor', function (d) { return idsUnique(d); }),
          C('Jeder Verweis mit target="_blank" hat rel mit noopener', function (d) { return blankRel(d); }),
          C('Kein Linktext besteht nur aus Wörtern wie „hier“ oder „mehr“', function (d) { return all(d, 'a', function (a) { return !GENERIC.test(txt(a)); }); })], { start: FEHLER }),
      S('R', 'Die zweite Seite',
        '<p>Eine Website besteht meist aus mehreren Dateien, die mit relativen Verweisen verbunden sind. Seite 1 (<code>lebenslauf.html</code>) verweist auf <code>kontakt.html</code>, Seite 2 verweist zurück auf <code>lebenslauf.html</code>. Beide liegen im selben Ordner, und die Dateinamen müssen genau stimmen.</p><p>Beim Speichern schlägt die Plattform einen Namen für die Abgabe vor. Zum Ausprobieren legst du beide Dateien in einen Ordner und benennst sie in <code>lebenslauf.html</code> und <code>kontakt.html</code> um. Dann funktionieren die Verweise.</p>',
        '<p><strong>Aufgabe:</strong> Schreibe die Seite <code>kontakt.html</code> mit <code>lang="de"</code>, <code>meta charset</code>, einem <code>title</code>, einer <code>h1</code> „Kontakt“, einem Absatz mit einer erfundenen Adresse und einem Verweis zurück auf <code>lebenslauf.html</code> (Linktext „Zurück zum Lebenslauf“).</p>',
        KFIX, [
          C('lang="de" und meta charset sind vorhanden', function (d, c) { return /<html[^>]*\blang\s*=\s*["']?de/i.test(c) && !!d.head.querySelector('meta[charset]'); }),
          C('Der title hat Text', function (d) { var t = d.head.querySelector('title'); return !!t && t.textContent.trim().length > 0; }),
          C('Die Seite hat eine h1 und einen Absatz mit Text', function (d) { return n(d, 'h1') === 1 && some(d, 'p', function (p) { return p.textContent.trim().length > 0; }); }),
          C('Ein Verweis führt relativ auf lebenslauf.html', function (d) { return some(d, 'a[href="lebenslauf.html"]', function (a) { return txt(a).length >= 5; }); }),
          cBau], { start: KSTART }),
      S('R', 'Inhaltsverzeichnis vollständig',
        '<p>Bei einer langen Seite soll jeder Abschnitt erreichbar sein: Jede <code>h2</code> hat eine <code>id</code>, und im Verzeichnis gibt es für jede <code>h2</code> einen Verweis. Typische Fehler sind Tippfehler und falsche Groß- und Kleinschreibung. Ein Verweis auf eine nicht vorhandene <code>id</code> bleibt wirkungslos.</p>',
        '<p><strong>Aufgabe:</strong> Dein Lebenslauf aus den M-Folien ist übernommen. Vervollständige ihn: Jede <code>h2</code> bekommt eine <code>id</code>, und dein Inhaltsverzeichnis enthält für jede <code>h2</code> einen Verweis.</p>',
        sol(b10), [
          C('Jede h2 hat eine gültige id, und keine id kommt doppelt vor', function (d) { return all(d, 'h2', function (h) { return /^[A-Za-z][\w-]*$/.test(h.id); }) && idsUnique(d); }),
          C('Für jede h2 gibt es einen internen Verweis im Verzeichnis', function (d) { var l = internal(d); return all(d, 'h2', function (h) { return l.some(function (a) { return href(a) === '#' + h.id; }); }); }),
          C('Jeder interne Verweis führt zu einer vorhandenen id', function (d) { return targetsOk(d); }),
          cBau], { from: 9 }),
      S('R', 'Barrierefreie Verweise',
        '<p>Screenreader können alle Verweise einer Seite als Liste vorlesen. Deshalb muss jeder <strong>Linktext</strong> auch ohne Umgebung verständlich sein. Schlecht: „hier klicken“, „mehr“, „Link“. Gut: „Informationen zum Praktikum“.</p><ul><li>Öffnet ein Verweis einen <strong>neuen Tab</strong>, sage das im Linktext oder im <code>title</code>: „(öffnet in neuem Tab)“.</li><li>Bei <strong>Downloads</strong> nenne den Dateityp: „Lebenslauf als PDF herunterladen“.</li><li>Gleiche Linktexte dürfen nicht zu verschiedenen Zielen führen.</li></ul>',
        '<p><strong>Aufgabe:</strong> Überarbeite die Verweise deiner Seite nach diesen Regeln.</p>',
        sol(r4), [
          C('Kein Linktext besteht nur aus Wörtern wie „hier“ oder „mehr“ (mindestens 4 Zeichen)', function (d) { return all(d, 'a', function (a) { return !GENERIC.test(txt(a)) && txt(a).length >= 4; }); }),
          C('Jeder Verweis mit target="_blank" nennt „neuem Tab“ oder „neuem Fenster“ im Linktext oder title', function (d) { return all(d, 'a[target="_blank"]', function (a) { return /neu(em|es)\s+(tab|fenster)/i.test(txt(a) + ' ' + (a.getAttribute('title') || '')); }); }),
          C('Jeder Download-Verweis nennt den Dateityp (z. B. PDF) im Linktext', function (d) { return all(d, 'a[download]', function (a) { return /\b(PDF|DOCX?|ZIP|JPE?G|PNG)\b/i.test(txt(a)); }); }),
          C('Gleiche Linktexte führen zum gleichen Ziel', function (d) { return eindeutig(d); }),
          cBau], prev),
      S('E', 'E-Mail-Link: mailto',
        '<p class="note"><em>Erweiterung:</em> Dieses Thema kommt in keinem Modul sonst vor, wird aber auf fast jeder Webseite verwendet. Es ist freiwillig.</p><p><code>href</code> kann mehr als Webseiten ansprechen. Mit dem Schema <code>mailto:</code> (<em>mail to</em>, Post an) öffnet ein Klick das Mailprogramm mit einer neuen Nachricht an die Adresse:</p><pre><code>&lt;a href="mailto:max.muster@example.org"&gt;E-Mail schreiben&lt;/a&gt;</code></pre><p>Hinter einem <code>?</code> kannst du Vorgaben ergänzen, z. B. den Betreff: <code>?subject=Bewerbung</code>. Leerzeichen schreibst du als <code>%20</code>. In der Vorschau blockiert der Browser solche Verweise vielleicht, nach dem Speichern funktionieren sie.</p>',
        '<p><strong>Aufgabe:</strong> Lege einen neuen Abschnitt <code>h2</code> „Kontaktdaten“ an (mit <code>id</code> und Eintrag im Inhaltsverzeichnis). Darin steht ein Absatz mit einem <code>mailto</code>-Verweis auf <code>max.muster@example.org</code> mit dem Betreff „Bewerbung“. Linktext: „E-Mail schreiben“.</p>',
        sol(e1), [C('Ein a hat href="mailto:…" mit gültiger Adresse und ?subject=', function (d) { return some(d, 'a[href^="mailto:"]', function (a) { return /^mailto:[^\s@?]+@[^\s@?]+\.[a-z]{2,}\?subject=\S+$/i.test(href(a)); }); }), cBau], prev),
      S('E', 'Telefon-Link: tel',
        '<p>Mit dem Schema <code>tel:</code> (<em>telephone</em>, Telefon) startet ein Klick auf Smartphones einen Anruf. Nach <code>tel:</code> steht die Nummer in internationaler Schreibweise ohne Leerzeichen: <code>+49</code> (Deutschland) statt der führenden Null.</p><pre><code>&lt;a href="tel:+491234567890"&gt;Anrufen&lt;/a&gt;</code></pre>',
        '<p><strong>Aufgabe:</strong> Ergänze im Abschnitt „Kontaktdaten“ einen Absatz mit einem <code>tel</code>-Verweis auf die erfundene Nummer 01234 567890 (also <code>+491234567890</code>). Linktext: „Anrufen“.</p>',
        sol(e2), [C('Ein a hat href="tel:" mit einer Nummer ohne Leerzeichen', function (d) { return some(d, 'a[href^="tel:"]', function (a) { return /^tel:\+?[0-9]{6,}$/.test(href(a)); }); }), cBau], prev),
      S('E', 'Adresse und Nummer sichtbar machen',
        '<p>Nicht jeder hat ein Mailprogramm oder telefoniert mit dem Gerät. Zeige deshalb die Adresse und die Nummer als <strong>Linktext</strong>, damit man sie lesen, abschreiben und kopieren kann. Die Nummer im Linktext darf Leerzeichen enthalten (<code>01234 567890</code>), im <code>href</code> nicht.</p>',
        '<p><strong>Aufgabe:</strong> Ändere die Linktexte: Der <code>mailto</code>-Verweis zeigt die E-Mail-Adresse, der <code>tel</code>-Verweis die Telefonnummer.</p>',
        sol(e3), [
          C('Der Linktext des mailto-Verweises enthält die Adresse mit @', function (d) { return all(d, 'a[href^="mailto:"]', function (a) { return txt(a).indexOf('@') > -1; }); }),
          C('Der Linktext des tel-Verweises enthält die Nummer (mindestens 6 Ziffern)', function (d) { return all(d, 'a[href^="tel:"]', function (a) { return txt(a).replace(/\D/g, '').length >= 6; }); }),
          cBau], prev),
      { titel: 'Modultest: Theorie', kurz: 'Theorie', badge: 'Modultest: Theorieteil', test: true, fragen: [
        { f: 'Welches Element erzeugt einen Verweis?', o: ['link', 'a', 'href', 'url'], r: 1, e: 'a = anchor. href ist ein Attribut, kein Element.' },
        { f: 'Wofür steht das Attribut href?', o: ['Es nennt das Ziel des Verweises (hypertext reference)', 'Es legt die Höhe fest', 'Es öffnet einen neuen Tab', 'Es nennt den Titel der Seite'], r: 0, e: 'href = hypertext reference.' },
        { f: 'Was bewirkt target="_blank"?', o: ['Der Verweis ist leer', 'Das Ziel öffnet in einem neuen Tab oder Fenster', 'Das Ziel öffnet im selben Tab', 'Das Ziel wird heruntergeladen'], r: 1, e: '_self ist der Standard (selber Tab), _blank öffnet neu.' },
        { f: 'Welcher Verweis ist ein interner Verweis?', o: ['<a href="https://www.example.org/">', '<a href="#schule">', '<a href="mailto:a@b.de">', '<a href="seite.pdf">'], r: 1, e: 'Mit # springt man zu einer id auf derselben Seite.' },
        { f: 'Was gilt für das Attribut id?', o: ['Jeder Wert darf nur einmal in der Datei vorkommen', 'Es gehört nur an h1', 'Es muss eine Zahl sein', 'Groß- und Kleinschreibung ist egal'], r: 0, e: 'id = Kennung: eindeutig, und Schule ist nicht schule.' },
        { f: 'Wozu dient rel="noopener noreferrer" bei target="_blank"?', o: ['Es macht den Verweis fett', 'Die neue Seite bekommt keinen Zugriff auf deine Seite und erfährt nicht, woher der Besucher kommt', 'Es lädt eine Datei herunter', 'Es verbirgt den Verweis'], r: 1, e: 'rel = relationship: noopener schützt deine Seite, noreferrer verrät die Herkunft nicht.' },
        { f: 'Was ist ein relativer Verweis?', o: ['Ein Verweis mit https:// und Domain', 'Ein Verweis, der vom aktuellen Dokument aus beschrieben wird, z. B. kontakt.html', 'Ein Verweis auf eine E-Mail-Adresse', 'Ein Verweis ohne Linktext'], r: 1, e: 'Relative URLs führen zu Dateien der eigenen Website.' },
        { f: 'Welcher Linktext ist barrierefrei?', o: ['hier klicken', 'mehr', 'Informationen zum Praktikum', 'Link'], r: 2, e: 'Ein Linktext muss auch ohne Umgebung verständlich sein.' },
        { f: 'Wohin führt href="#" allein?', o: ['Zum Seitenanfang', 'Zur nächsten Seite', 'Zur Startseite der Website', 'Nirgendwohin, der Verweis ist ungültig'], r: 0, e: 'href="#" springt zum Anfang der Seite.' },
        { f: 'Was bewirkt das Attribut download?', o: ['Das Ziel öffnet in neuem Tab', 'Der Browser speichert das Ziel, statt es anzuzeigen', 'Der Verweis wird rot', 'Das Ziel wird gelöscht'], r: 1, e: 'download hat keinen Wert und ist für Dateien gedacht.' }
      ] },
      S('E', 'Modultest: Praxis – Mein Lebenslauf mit Verweisen',
        '<p>Zum Abschluss verknüpfst du deinen Lebenslauf mit Stationen deines Lebens. Dafür nimmst du erfundene Adressen auf <code>example.org</code>. Prüfe die fertige Datei zusätzlich mit dem <a href="https://validator.w3.org" target="_blank" rel="noopener noreferrer">W3C Markup Validation Service</a> (neuer Tab).</p>',
        '<p><strong>Aufgabe:</strong> Dein Lebenslauf aus den R-Folien ist übernommen. Ergänze einen Abschnitt <code>h2</code> „Meine Stationen“ mit einer Liste von mindestens drei externen Verweisen zu Webseiten, die zu Stationen deines Lebens passen (Schule, Verein, Praktikum). Die Verweise öffnen in neuem Tab, sind barrierefrei beschriftet und nutzen <code>rel</code>. Der neue Abschnitt bekommt eine <code>id</code> und einen Eintrag im Inhaltsverzeichnis.</p>',
        sol(px), [
          C('Mindestens drei externe Verweise stehen in einer Liste', function (d) { return some(d, 'ul, ol', function (l) { return list(l, 'li a[href]').filter(isExt).length >= 3; }); }),
          C('Das Inhaltsverzeichnis hat mindestens fünf interne Verweise', function (d) { return internal(d).length >= 5; }),
          C('Jeder Verweis mit target="_blank" hat rel mit noopener', function (d) { return blankRel(d); }),
          C('Ein Verweis „Nach oben“ ist vorhanden', function (d) { return n(d, 'a[href="#"]') >= 1; }),
          cBau], { from: 13, g: 'T', kurz: 'Praxis', badge: 'Modultest: Praxisteil (E)' }),
      { titel: 'Reflexion', reflexion: true,
        items: ['die HTML-Elemente zur Erstellung einer Verlinkung benennen.', 'die Attribute zur Erstellung einer Verlinkung benennen.', 'zwischen internen und externen Verweisen unterscheiden.', 'Verweise mit dem Editor in eine HTML-Seite einbinden.', 'die Attribute in Bezug auf Verweise einsetzen.', 'Verweise im Sinne der Barrierefreiheit in HTML-Seiten einbinden.'] }
    ]
  });
})();



