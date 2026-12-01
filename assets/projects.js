/* --------------------------------------------------------------------------
   assets/projects.js
   项目页：点击上方作品卡片，切换下方的作品详情。
   - 纯原生 JS，无外部依赖；
   - 不依赖任何外部库，四个页面的其他脚本互不影响；
   - 支持键盘方向键切换，URL 带上 #project-xxx 可直达对应作品；
   - 系统开启「减少动态效果」时不做平滑滚动和淡入。
   -------------------------------------------------------------------------- */

(function () {
  'use strict';

  var picker = document.querySelector('.project-picker');
  var panelsWrap = document.getElementById('project-panels');
  if (!picker || !panelsWrap) return;

  var tabs = Array.prototype.slice.call(
    picker.querySelectorAll('[role="tab"]')
  );
  if (!tabs.length) return;

  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute('aria-controls'));
  });
  if (panels.some(function (panel) { return !panel; })) return;

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function findIndexById(id) {
    if (!id) return -1;
    for (var i = 0; i < panels.length; i++) {
      if (panels[i].id === id) return i;
    }
    return -1;
  }

  function scrollToTarget(target, instant) {
    if (instant || reduceMotion) {
      var root = document.documentElement;
      var previous = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      target.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = previous;
      return;
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function activate(index, options) {
    options = options || {};

    tabs.forEach(function (tab, i) {
      var selected = i === index;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      var card = tab.parentNode;
      while (card && card.className.indexOf('p-card') === -1) {
        card = card.parentNode;
      }
      if (card) card.classList.toggle('is-active', selected);
      panels[i].hidden = !selected;
    });

    var current = panels[index];
    current.classList.remove('is-switching');
    void current.offsetWidth;
    if (!reduceMotion) current.classList.add('is-switching');

    if (!options.silent && window.history && history.replaceState) {
      try {
        history.replaceState(null, '', '#' + current.id);
      } catch (error) {
        /* file:// 等环境下可能不允许，忽略即可 */
      }
    }

    if (!options.noScroll) {
      var target = document.getElementById('details') || current;
      var top = target.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.6 || top < 0) {
        scrollToTarget(target, options.instant);
      }
    }
  }

  function activateFromHash(options) {
    options = options || {};
    var index = findIndexById(window.location.hash.replace('#', ''));
    if (index < 0) return false;
    activate(index, {
      silent: true,
      noScroll: options.noScroll,
      instant: options.instant
    });
    return true;
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function (event) {
      event.preventDefault();
      activate(i);
    });
  });

  picker.addEventListener('keydown', function (event) {
    var key = event.key;
    if (
      key !== 'ArrowRight' &&
      key !== 'ArrowLeft' &&
      key !== 'Home' &&
      key !== 'End'
    ) {
      return;
    }

    var current = tabs.indexOf(document.activeElement);
    if (current < 0) return;

    var next = current;
    if (key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (key === 'Home') next = 0;
    else next = tabs.length - 1;

    event.preventDefault();
    activate(next, { noScroll: true });
    tabs[next].focus();
  });

  window.addEventListener('hashchange', activateFromHash);

  window.addEventListener('pageshow', function (event) {
    if (event.persisted && !activateFromHash({ noScroll: true })) {
      activate(0, { silent: true, noScroll: true });
    }
  });

  if (!activateFromHash({ instant: true })) {
    activate(0, { silent: true, noScroll: true });
  }
})();
