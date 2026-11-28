/**
 * 轻提示：各窗口共用。样式在 tokens.css 的 .toast 里。
 * 用法：window.toast('已复制')；连点会复用同一个节点并重置计时。
 */
(function () {
  'use strict';
  let timer = null;
  let el = null;

  window.toast = function toast(msg) {
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = String(msg);
    // 强制重排，保证连点时动画能重新播
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('on'), 1600);
  };
})();
