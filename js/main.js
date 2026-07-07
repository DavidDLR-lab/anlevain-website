/* Anlevain — shared behavior: nav, language toggle, reveal animations */
(function () {
  'use strict';

  /* ---------- Mobile nav ---------- */
  var burger = document.querySelector('.nav-burger');
  var nav = document.querySelector('.main-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
      burger.classList.toggle('open');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.classList.remove('open');
      }
    });
  }

  /* ---------- Language toggle (ES default / EN) ----------
     Spanish lives in the HTML. On first run we cache it,
     then swap to English from I18N_EN (js/i18n.js). */
  var LANG_KEY = 'anlevain-lang';
  var esCache = {};

  function cacheSpanish() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (!(k in esCache)) esCache[k] = el.textContent;
    });
  }

  function applyLang(lang) {
    var en = window.I18N_EN || {};
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (lang === 'en' && en[k]) {
        el.textContent = en[k];
      } else if (k in esCache) {
        el.textContent = esCache[k];
      }
    });
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
  }

  cacheSpanish();
  var saved = 'es';
  try { saved = localStorage.getItem(LANG_KEY) || 'es'; } catch (e) { /* noop */ }
  if (saved === 'en') applyLang('en'); else applyLang('es');

  document.querySelectorAll('.lang-toggle button').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang'));
    });
  });

  /* ---------- Active nav link ---------- */
  var page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === page) a.classList.add('active');
  });

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Menu page: highlight category chip on scroll ---------- */
  var catLinks = document.querySelectorAll('.category-nav a');
  var cats = document.querySelectorAll('.menu-category');
  if (catLinks.length && cats.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          catLinks.forEach(function (l) {
            l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    cats.forEach(function (c) { spy.observe(c); });
  }
})();
