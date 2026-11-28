'use strict';
/**
 * 配置读写。
 * - 位置由 core/paths.js 决定（用户数据目录，不再写在安装目录）。
 * - apiKey 只在内存里是明文；落盘时用 Electron safeStorage 加密成 apiKeyEnc。
 *   命令行工具（没有 Electron）会自动退化为明文，仅开发时出现。
 */
const fs = require('fs');
const path = require('path');
const paths = require('./paths');

const DEFAULTS = {
  apiKey: '',
  provider: 'deepseek',
  lang: 'auto',           // auto | zh | en
  theme: 'system',        // system | light | dark
  onboarded: false,      // 首次启动引导是否走完
  baseUrl: 'https://api.deepseek.com',
  model: 'deepseek-flash',
  accent: 'us',        // us | uk
  hoverEnabled: true,
  hotkeys: { lookup: 'Alt+X', shot: 'Alt+S', input: 'Alt+Q', live: 'Alt+L' },
  // 实时字幕引擎目录；留空表示不用字幕（默认值不能写死某台机器的路径）
  speechRoot: '',
  speechSource: 'system',   // system | microphone
  speechModel: '',          // 留空 = 用引擎自己的翻译模型
};

let cache = null;
let cipher = null;   // { encrypt(str) -> base64, decrypt(base64) -> str }

function file() { return path.join(paths.dir(), 'config.json'); }

/** 主进程启动时注入 safeStorage */
function useCrypto(c) { cipher = c || null; }

function readRaw() {
  try { return JSON.parse(fs.readFileSync(file(), 'utf8')) || {}; } catch { return {}; }
}

function decodeKey(raw) {
  if (raw && raw.apiKeyEnc && cipher) {
    try { return cipher.decrypt(raw.apiKeyEnc) || ''; } catch { return ''; }
  }
  return (raw && raw.apiKey) || '';
}

function writeRaw(raw) {
  try {
    fs.mkdirSync(path.dirname(file()), { recursive: true });
    fs.writeFileSync(file(), JSON.stringify(raw, null, 2), 'utf8');
  } catch {}
}

function load() {
  if (cache) return cache;
  const raw = readRaw();
  cache = { ...DEFAULTS, ...raw };
  cache.apiKey = decodeKey(raw) || process.env.DEEPSEEK_API_KEY || '';

  // 旧版本存的是明文 key：读到就顺手加密重写一次
  if (raw.apiKey && cipher) set({ apiKey: raw.apiKey });
  return cache;
}

function get(key) { return load()[key]; }

function set(patch) {
  const next = { ...load(), ...patch };
  const raw = { ...next };

  if (raw.apiKey) {
    if (cipher) {
      try {
        raw.apiKeyEnc = cipher.encrypt(String(raw.apiKey));
        delete raw.apiKey;
      } catch {}
    }
  } else {
    delete raw.apiKey;
    delete raw.apiKeyEnc;
  }

  cache = next;
  writeRaw(raw);
  return next;
}

function hasKey() {
  const k = load().apiKey;
  return Boolean(k && String(k).trim());
}

module.exports = { get, set, load, hasKey, useCrypto, file, DEFAULTS };
