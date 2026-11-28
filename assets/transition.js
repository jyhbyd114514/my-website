(function () {
  'use strict';

  var docEl = document.documentElement;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var KEY = 'pt-next';
  var OUT_MS = 200;
  var IN_MS = 300;
  var FLAG_TTL = 10000;
  var navigating = false;
  var overlay = null;
  var bootEnter = false;

  function prefersReduced() {
    return motionQuery.matches;
  }

  function navigationType() {
    try {
      var entries = performance.getEntriesByType && performance.getEntriesByType('navigation');
      if (entries && entries.length) return entries[0].type || '';
    } catch (err) {}
    return '';
  }

  function readFlag() {
    try {
      var raw = sessionStorage.getItem(KEY);
      if (!raw) return false;
      var started = parseInt(raw, 10);
      if (isNaN(started) || Date.now() - started > FLAG_TTL) {
        sessionStorage.removeItem(KEY);
        return false;
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  function setFlag() {
    try {
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch (err) {}
  }

  function clearFlag() {
    try {
      sessionStorage.removeItem(KEY);
    } catch (err) {}
  }

  function removeOverlay() {
    if (overlay && overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
    overlay = null;
    docEl.classList.remove('pt-pending');
  }

  function createOverlay() {
    if (overlay) return overlay;
    var el = document.createElement('div');
    el.className = 'page-transition';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="page-transition__base"></div>' +
      '<div class="page-transition__rgb page-transition__rgb--red"></div>' +
      '<div class="page-transition__rgb page-transition__rgb--cyan"></div>' +
      '<div class="page-transition__tear"></div>';
    document.body.appendChild(el);
    overlay = el;
    return el;
  }

  function startExit(href) {
    if (navigating) return;
    navigating = true;
    setFlag();
    var el = createOverlay();
    void el.offsetWidth;
    el.classList.add('is-exiting');
    window.setTimeout(function () {
      window.location.assign(href);
    }, OUT_MS);
    window.setTimeout(function () {
      if (document.visibilityState === 'visible' && overlay === el) {
        navigating = false;
        removeOverlay();
        clearFlag();
      }
    }, OUT_MS + 15000);
  }

  function startEnter() {
    if (prefersReduced()) {
      removeOverlay();
      clearFlag();
      navigating = false;
      return;
    }
    navigating = true;
    docEl.classList.add('pt-pending');
    var el = createOverlay();
    void el.offsetWidth;
    el.classList.add('is-entering');
    docEl.classList.remove('pt-pending');
    window.setTimeout(function () {
      removeOverlay();
      clearFlag();
      navigating = false;
    }, IN_MS);
  }

  // Decide before first paint whether this load should reveal with the glitch.
  if (!prefersReduced() && readFlag() && navigationType() !== 'back_forward') {
    bootEnter = true;
    docEl.classList.add('pt-pending');
  } else {
    clearFlag();
  }

  document.addEventListener('click', function (e) {
    if (prefersReduced()) return;
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var target = e.target;
    if (!target || target.nodeType !== 1) return;
    var link = target.closest ? target.closest('a[href]') : null;
    if (!link) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download')) return;
    var href = link.getAttribute('href') || '';
    if (/^(mailto:|tel:|javascript:|#)/i.test(href)) return;
    var url;
    try {
      url = new URL(href, location.href);
    } catch (err) {
      return;
    }
    if (url.origin !== location.origin) return;
    if (!/\.html?$/i.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    if (navigating) return;
    startExit(url.href);
  }, true);

  function boot() {
    if (!bootEnter) {
      removeOverlay();
      return;
    }
    bootEnter = false;
    startEnter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      navigating = false;
      removeOverlay();
      clearFlag();
    } else if (bootEnter) {
      boot();
    }
  });

  window.addEventListener('pagehide', function (e) {
    // 进入 bfcache 前清掉，避免后退回来时残留在屏幕上
    if (e.persisted) {
      removeOverlay();
    }
    navigating = false;
  });
})();
