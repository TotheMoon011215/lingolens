'use strict';
/**
 * 本地资料库：生词本 + 查词历史。
 * 都存在用户数据目录，纯 JSON，用户可以直接打开看、备份、删。
 */
const fs = require('fs');
const path = require('path');
const paths = require('./paths');

const MAX_HISTORY = 300;

function file(name) { return path.join(paths.dir(), name); }

function read(name, fallback) {
  try {
    const raw = fs.readFileSync(file(name), 'utf8');
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : fallback;
  } catch { return fallback; }
}

function write(name, data) {
  try {
    fs.mkdirSync(paths.dir(), { recursive: true });
    fs.writeFileSync(file(name), JSON.stringify(data, null, 2), 'utf8');
  } catch {}
}

const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();

/* ---------- 生词本 ---------- */
function wbList() { return read('wordbook.json', []); }

function wbAdd(item) {
  const word = String(item.word || '').trim();
  if (!word) return wbList();
  const list = wbList();
  const i = list.findIndex((x) => same(x.word, word));
  const row = {
    word,
    phonetic: item.phonetic || '',
    translation: item.translation || '',
    context: item.context || '',
    at: new Date().toISOString(),
  };
  if (i >= 0) list[i] = { ...list[i], ...row, at: list[i].at || row.at };
  else list.unshift(row);
  write('wordbook.json', list);
  return list;
}

function wbRemove(word) {
  const list = wbList().filter((x) => !same(x.word, word));
  write('wordbook.json', list);
  return list;
}

function wbHas(word) {
  return wbList().some((x) => same(x.word, word));
}

/* ---------- 查词历史 ---------- */
function histList() { return read('history.json', []); }

function histAdd(item) {
  const word = String(item.word || '').trim();
  if (!word) return histList();
  const list = histList().filter((x) => !same(x.word, word));
  list.unshift({
    word,
    translation: item.translation || '',
    at: new Date().toISOString(),
  });
  const cut = list.slice(0, MAX_HISTORY);
  write('history.json', cut);
  return cut;
}

function histClear() {
  write('history.json', []);
  return [];
}

module.exports = { wbList, wbAdd, wbRemove, wbHas, histList, histAdd, histClear };
