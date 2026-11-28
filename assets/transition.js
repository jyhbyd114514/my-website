/* --------------------------------------------------------------------------
   assets/transition.js
   赛博朋克故障转场：进入任意页面时叠一层穿透点击的覆盖层，播完自动移除。
   设计取舍：
   - 不拦截链接点击，因此不存在「连点跳两次」「后退重播」的问题；
   - 覆盖层 pointer-events: none，任何时候都不挡操作；
   - 动画结束、超时兜底、bfcache 恢复三条路径都会清理，不留残影；
   - 系统开启「减少动态效果」时直接不播。
   -------------------------------------------------------------------------- */

(function () {
  'use strict';

  var LAYER_ID = 'cp-glitch-layer';
  var BANDS = 5;
  var HARD_TIMEOUT = 1200; // 毫秒，兜底清理

  var reduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced) return;

  function remove() {
    var el = document.getElementById(LAYER_ID);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function play() {
    if (!document.body) return;
    remove();

    var layer = document.createElement('div');
    layer.id = LAYER_ID;
    layer.className = 'cp-glitch';
    layer.setAttribute('aria-hidden', 'true');

    for (var i = 1; i <= BANDS; i++) {
      var band = document.createElement('span');
      band.className = 'cp-glitch__band cp-glitch__band--' + i;
      layer.appendChild(band);
    }

    document.body.appendChild(layer);

    var removed = false;
    function finish() {
      if (removed) return;
      removed = true;
      remove();
    }

    layer.addEventListener('animationend', function (e) {
      if (e.target === layer) finish();
    });

    window.setTimeout(finish, HARD_TIMEOUT);
  }

  // 首次进入：延到 body 可用时立刻播，避免盖住首帧解析
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', play, { once: true });
  } else {
    play();
  }

  // 浏览器前进/后退命中缓存页时不重新加载脚本，这里先把残留清掉再重播
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      remove();
      play();
    }
  });

  // 用 View Transition 前进时也可能残留，收尾时再清一次
  window.addEventListener('pagehide', remove);
})();
