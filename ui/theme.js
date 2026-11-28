/**
 * 主题：把主进程解析出的 dark/light 写到 <html data-theme>。
 * 必须在首帧前执行，否则会看到一瞬间的深色底。
 */
(function () {
  'use strict';
  function set(t) {
    document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark';
  }
  try {
    const { ipcRenderer } = require('electron');
    set(ipcRenderer.sendSync('theme:get') || 'dark');
    ipcRenderer.on('theme:changed', (_e, t) => set(t));
  } catch {
    set('dark');
  }
})();
