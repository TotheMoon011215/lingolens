'use strict';
/**
 * 路径约定：
 *   只读资源（dict.bin / tessdata / ui / native）跟着安装目录走；
 *   可写数据（配置、日志、字幕记录、OCR 缓存）放用户数据目录。
 *
 * 这样即使程序装在 C:\Program Files 下（没有写权限），也一切正常。
 */
const fs = require('fs');
const path = require('path');

const APP_DIR = path.join(__dirname, '..');
let userDir = null;

/** 从旧版本（数据写在安装目录）迁移到用户目录，只迁一次 */
function migrate() {
  try {
    const oldCfg = path.join(APP_DIR, 'config.json');
    const newCfg = path.join(userDir, 'config.json');
    if (fs.existsSync(oldCfg) && !fs.existsSync(newCfg)) {
      fs.copyFileSync(oldCfg, newCfg);
      // 迁移成功后删掉安装目录里的旧文件，避免明文 key 继续留在那里
      try { fs.unlinkSync(oldCfg); } catch {}
    }
  } catch {}
  try {
    const oldTr = path.join(APP_DIR, 'data', 'transcript');
    const newTr = path.join(userDir, 'transcript');
    if (fs.existsSync(oldTr) && !fs.existsSync(newTr)) fs.cpSync(oldTr, newTr, { recursive: true });
  } catch {}
}

/** 由主进程在启动时调用：paths.init(app.getPath('userData')) */
function init(dir) {
  userDir = dir;
  try { fs.mkdirSync(userDir, { recursive: true }); } catch {}
  migrate();
}

/** 可写目录。未初始化时（命令行工具场景）退回 <app>/data */
function dir() {
  return userDir || path.join(APP_DIR, 'data');
}

module.exports = { init, dir, APP_DIR };
