/*
  app.js – Plattform-Logik & Navigation für Informatik-Lernpfad v30
*/
(function() {
  'use strict';

  var K = 'inf_learn:';

  function getStorage(k, d) {
    try {
      var v = localStorage.getItem(K + k);
      return v === null ? d : JSON.parse(v);
    } catch (e) {
      return d;
    }
  }

  function setStorage(k, v) {
    try {
      localStorage.setItem(K + k, JSON.stringify(v));
    } catch (e) {}
  }

  window.INF_CONFIG = {
    app_title: 'Informatik-Lernpfad: HTML, CSS & JavaScript',
    author: 'Vorname Nachname',
    home_url: '/index.html',
    home_url_relative: '../../../../index.html'
  };

  window.INF_CONTACT = {
    author: 'Vorname Nachname',
    email: 'kontakt@deine-domain.de'
  };

  var NAV_ITEMS = [
    { id: 'dash', label: 'Dashboard', url: 'index.html' },
    { id: 'ws', label: '📚 Wissensspeicher', url: 'wissensspeicher.html' },
    { id: 'prüfen', label: '🧪 Code Prüfen', url: 'pruefen.html' }
  ];

  function renderTopNav() {
    var nav = document.getElementById('topNav');
    if (!nav) return;
    nav.innerHTML = '';

    var aHome = document.createElement('a');
    var isFileProtocol = window.location.protocol === 'file:';
    var defaultHome = isFileProtocol ? (window.INF_CONFIG.home_url_relative || '../../../../index.html') : (window.INF_CONFIG.home_url || '/index.html');
    var homeTarget = (window.INF_CONFIG && window.INF_CONFIG.home_url) ? window.INF_CONFIG.home_url : defaultHome;
    if (isFileProtocol && window.INF_CONFIG.home_url_relative) {
      homeTarget = window.INF_CONFIG.home_url_relative;
    }

    aHome.href = homeTarget;
    aHome.className = 'nav-btn nav-btn-home';
    aHome.innerHTML = '🏠 Home';
    aHome.title = 'Zurück zur Haupt-Landingpage';
    nav.appendChild(aHome);

    var currentFile = window.location.pathname.split('/').pop() || 'index.html';

    NAV_ITEMS.forEach(function(item) {
      var a = document.createElement('a');
      a.href = item.url;
      a.className = 'nav-btn';
      if (currentFile === item.url || (currentFile === '' && item.url === 'index.html')) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
      a.textContent = item.label;
      nav.appendChild(a);
    });
  }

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

  function loadConfigs() {
    fetch('config.json')
      .then(function(res) { return res.json(); })
      .then(function(cfg) {
        if (cfg) {
          window.INF_CONFIG = Object.assign(window.INF_CONFIG, cfg);
          renderTopNav();
        }
      })
      .catch(function() { renderTopNav(); });

    fetch('contact.json')
      .then(function(res) { return res.json(); })
      .then(function(cdata) { applyContactData(cdata); })
      .catch(function() {
        fetch('contact.example.json')
          .then(function(res) { return res.json(); })
          .then(function(cdata) { applyContactData(cdata); })
          .catch(function() {});
      });
  }

  window.InfApp = {
    getStorage: getStorage,
    setStorage: setStorage,
    renderTopNav: renderTopNav
  };

  document.addEventListener('DOMContentLoaded', function() {
    loadConfigs();
    renderTopNav();
  });
})();
