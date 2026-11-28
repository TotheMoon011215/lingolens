/**
 * 界面国际化。中文原文作为键，英文作为值——
 * 这样中文界面零改动，英文界面靠文本节点替换 + 动态节点监听自动生效。
 * 语言来自主进程（config.lang，auto 时按系统语言）。
 */
(function () {
  'use strict';

  const EN = {
    /* ---------- 标题 / 导航 ---------- */
    '查词 · 实时字幕': 'Lookup · Live captions',
    '查词': 'Lookup',
    '听写': 'Captions',
    '应用': 'App',
    '随手查词': 'Quick lookup',
    '生词本': 'Wordbook',
    '查词历史': 'History',
    '实时字幕': 'Live captions',
    '设置': 'Settings',
    '关于': 'About',
    '快捷键': 'Shortcuts',
    '打开控制台': 'Open console',

    /* ---------- 首页 ---------- */
    '四种取词方式，选中的什么就查什么；不打断手上正在做的事。':
      'Four ways in. Whatever you select gets looked up — without interrupting what you are doing.',
    '划词查词': 'Look up selection',
    '选中任意程序里的英文，卡片贴着鼠标浮出':
      'Select English in any app; the card appears next to the cursor',
    '截图取词': 'Look up screenshot',
    '框住画面里的英文，直接在旁边弹出译文':
      'Box the English on screen and the translation appears right next to it',
    '手动查词': 'Type a word',
    '想到一个词、或者要核对拼写，直接敲进来':
      'Type a word you have in mind, or check a spelling',
    '把正在听到的英文变成中文字幕，点词即查':
      'Turn the English you hear into Chinese subtitles; every word is clickable',
    '最近听到': 'Recently heard',
    '全部记录': 'All records',
    '还没有记录 · 用「实时字幕」听一段': 'Nothing yet · listen with Live captions',

    /* ---------- 生词本 ---------- */
    '查词时点卡片右上角的 ★ 收进来；点单词可以查一遍。':
      'Star a word on the lookup card to save it here; click a word to look it up again.',
    '搜索单词或释义…': 'Search word or meaning…',
    '导出 Markdown': 'Export Markdown',
    '还没有收藏 · 查词时点卡片右上角的 ★': 'Nothing saved yet · tap ★ on the lookup card',
    '还没有收藏 · 查词时点 ★': 'Nothing saved yet · tap ★ on the card',
    '没有匹配的词': 'No matches',
    '已移出生词本': 'Removed from wordbook',
    '已加入生词本': 'Added to wordbook',
    '已保存': 'Saved',
    '上次异常退出（{time}），可以查看日志后反馈': 'Exited unexpectedly at {time} — check the log before reporting',
    '查看日志': 'Open log',
    '复制诊断': 'Copy diagnostics',
    '生词本是空的': 'Your wordbook is empty',
    'Markdown 已复制到剪贴板': 'Markdown copied to clipboard',
    '共 {n} 个词': '{n} words',

    /* ---------- 历史 ---------- */
    '最近查过的词，点一条重新查。': 'Recent lookups; click one to look it up again.',
    '搜索…': 'Search…',
    '清空': 'Clear',
    '还没有查过词': 'Nothing looked up yet',
    '历史已清空': 'History cleared',

    /* ---------- 实时字幕 ---------- */
    '听电脑正在播放的声音，或听麦克风。识别在本机完成，只有文字会被发出去翻译。':
      'Listen to what your PC is playing, or to your microphone. Recognition runs locally; only text leaves the machine for translation.',
    '未开始': 'Not running',
    '开始': 'Start',
    '停止': 'Stop',
    '系统声音': 'System audio',
    '麦克风': 'Microphone',
    '记录': 'Transcript',
    '还没有记录': 'No transcript yet',
    '正在聆听': 'Listening',
    '已停止': 'Stopped',
    '就绪': 'Ready',
    '译文中…': 'Translating…',
    '等待下一句…': 'Waiting for the next sentence…',
    '引擎已退出': 'Engine exited',
    '找不到语音识别模型': 'Speech model not found',
    '缺少识别模型': 'Missing model',
    '切换音源': 'Switch source',
    '钉住': 'Pin',
    '口音': 'Accent',
    '关闭': 'Close',
    '取消': 'Cancel',
    '最小化': 'Minimize',
    '最大化': 'Maximize',
    '识别': 'ASR',
    '翻译': 'MT',

    /* ---------- 设置 ---------- */
    '改完立即生效，不需要重启。': 'Changes apply immediately — no restart needed.',
    'AI 服务': 'AI service',
    'API Key · 查词解释与字幕翻译共用': 'API key · shared by lookup and captions',
    '接口地址': 'Endpoint',
    '模型': 'Model',
    '保存': 'Save',
    '测试连接': 'Test connection',
    '更换服务商': 'Change provider',
    '音频': 'Audio',
    '界面语言': 'Interface language',
    '跟随系统': 'Follow system',
    '主题': 'Theme',
    '浅色': 'Light',
    '深色': 'Dark',
    '（改完需重开窗口）': '(reopens windows)',
    '默认音源（实时字幕用）': 'Default audio source (live captions)',
    '实时字幕引擎目录（留空 = 不用字幕）': 'Caption engine folder (empty = captions off)',
    '指向 tongchuan 引擎目录': 'Path to the tongchuan engine',
    '点击后按下新组合': 'Click, then press a new combination',
    '必须包含 Ctrl / Alt / Shift 之一；按 Esc 取消录制。改完点「保存」。':
      'Must include Ctrl / Alt / Shift. Esc cancels recording. Press Save when done.',
    '「{k}」被分配给了两个功能': '"{k}" is assigned to two actions',
    '这些组合被别的程序占用：{list}': 'These are taken by other applications: {list}',

    /* ---------- 关于 ---------- */
    '版本、数据位置和排障工具。': 'Version, data locations and troubleshooting tools.',
    'Windows 上的英文随手查 + 实时字幕': 'Instant English lookup and live captions for Windows',
    '数据目录': 'Data folder',
    '配置文件': 'Config file',
    '运行环境': 'Runtime',
    '打开日志': 'Open log',
    '复制诊断信息': 'Copy diagnostics',
    '检查更新': 'Check for updates',
    '可在设置里改': 'Change in Settings',
    '诊断信息已复制': 'Diagnostics copied',
    'GitHub': 'GitHub',

    /* ---------- 首启向导 ---------- */
    '先选一个 AI 服务': 'Choose an AI service',
    '查词的语境义、字幕的翻译都走它。随便选一个，之后随时能在设置里换。':
      'Context-aware meanings and caption translation both go through it. Pick one — you can switch later in Settings.',
    '填入 Key': 'Enter your key',
    '接口地址（一般不用改）': 'Endpoint (usually unchanged)',
    '模型（按服务商文档填，可改）': 'Model (see provider docs; editable)',
    '可以开始了': 'You are all set',
    '三个快捷键，先记住一个就够用。': 'Three shortcuts — remembering one is enough.',
    '把听到的英文变成滚动字幕（需引擎）':
      'Turn heard English into scrolling subtitles (needs the engine)',
    '没 Key 也能用：离线词典、音标、真人发音都正常，只是没有语境义。':
      'Works without a key too: offline dictionary, phonetics and pronunciation all work — only context-aware meaning is missing.',
    '先跳过': 'Skip for now',
    '上一步': 'Back',
    '下一步': 'Next',
    '开始使用': 'Get started',
    '第 {n} 步 / 共 3 步': 'Step {n} of 3',
    '测试中…': 'Testing…',
    '✓ 连接成功': '✓ Connected',
    '✗ {msg}': '✗ {msg}',
    '先填 Key；不想填可以点右上角「先跳过」':
      'Enter a key first, or use "Skip for now" at the top right',
    '本地服务，无需 Key': 'Local service — no key needed',
    '本地服务，无需 key': 'Local service — no key needed',
    '{name} · Key 申请地址：{url}': '{name} · get a key at {url}',
    '粘贴任意 OpenAI 兼容服务的 Key': 'Paste a key for any OpenAI-compatible service',
    '自定义': 'Custom',
    '本地 Ollama': 'Local Ollama',
    '便宜、快，默认选这个': 'Cheap and fast — the default',
    '不用联网、不用 key，但要先在本机跑起来': 'No network, no key — but it must be running locally',
    '任何 OpenAI 兼容接口': 'Any OpenAI-compatible endpoint',
    'OpenAI 兼容接口': 'OpenAI-compatible endpoint',

    /* ---------- 查词卡片 ---------- */
    '语境义': 'In context',
    '例句': 'Examples',
    '搭配': 'Collocations',
    '词族': 'Word family',
    '辨析': 'Nuance',
    '提示': 'Note',
    '原文': 'Source',
    '译文': 'Translation',
    '生词': 'Words',
    '发音': 'Say it',
    '关闭 (Esc)': 'Close (Esc)',
    '选中文字按': 'Select text and press',
    '或直接在上面输入': 'or type above',
    '上一个词': 'Previous word',
    '下一个词': 'Next word',
    '钉住': 'Pin',    '没查到': 'Not found',
    '查词或短语…  Enter': 'Word or phrase…  Enter',
    '已复制例句': 'Example copied',
    '本地词库命中': 'Local dictionary hit',
    '在线词典已补发音': 'Pronunciation added from the online dictionary',
    '完成': 'Done',
    '牛津核心': 'Oxford 3000',
    '🔊 发音': '🔊 Say it',
    '柯林斯 {n}': 'Collins {n}',
    '词频 #{n}': 'Freq #{n}',
    '原形 {w}': 'Base form {w}',
    '填入后可用语境义': 'Add a key for in-context meaning',
    '离线词典模式 · 填 API key 可看语境义':
      'Offline dictionary · add an API key for in-context meaning',
    '还没填 API key（右上角 ⚙）': 'No API key yet (⚙ top right)',
    'AI 出错：{msg}': 'AI error: {msg}',
    '翻译失败：{msg}': 'Translation failed: {msg}',
    '启动语音进程失败：{msg}': 'Failed to start speech engine: {msg}',
    '找不到语音运行时：{path}': 'Speech runtime not found: {path}',

    /* ---------- 框选层 ---------- */
    '拖拽框选要识别的区域 ·': 'Drag to select the area ·',
    '取消 (Esc)': 'Cancel (Esc)',
    '点英文里的任意词即可查词': 'Click any English word to look it up',
    '正在识别…': 'Recognising…',
    '没识别到英文': 'No English found',

    /* ---------- 托盘 ---------- */
    '退出': 'Quit',
    '暂无': 'None',
  };

  let stored = 'zh';
  try {
    const { ipcRenderer } = require('electron');
    stored = ipcRenderer.sendSync('lang:get') || 'zh';
  } catch { stored = 'zh'; }
  let lang = stored === 'en' ? 'en' : 'zh';

  const CJK = /[\u4e00-\u9fa5]/;

  /** 翻译一段中文，支持 {var} 占位 */
  function t(s, vars) {
    if (s == null) return s;
    let out = lang === 'zh' ? String(s) : (EN[String(s)] || String(s));
    if (vars) {
      for (const k of Object.keys(vars)) {
        out = out.split('{' + k + '}').join(String(vars[k]));
      }
    }
    return out;
  }

  function trTextNode(node) {
    const raw = node.nodeValue;
    const key = raw.trim();
    if (!key || !CJK.test(key)) return;
    const hit = EN[key];
    if (!hit) return;
    const lead = raw.slice(0, raw.indexOf(key));
    const trail = raw.slice(raw.indexOf(key) + key.length);
    node.nodeValue = lead + hit + trail;
  }

  function walk(root) {
    if (lang === 'zh' || !root) return;
    if (root.nodeType === 3) { trTextNode(root); return; }
    if (root.nodeType !== 1) return;

    for (const el of [root, ...root.querySelectorAll('*')]) {
      for (const attr of ['placeholder', 'title', 'aria-label']) {
        const v = el.getAttribute && el.getAttribute(attr);
        if (v && EN[v.trim()]) el.setAttribute(attr, EN[v.trim()]);
      }
    }
    if (root.tagName === 'OPTION' && EN[root.textContent.trim()]) {
      root.textContent = EN[root.textContent.trim()];
    }

    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) trTextNode(n);
  }

  window.t = t;
  window.I18N = {
    t,
    walk,
    get lang() { return lang; },
    set lang(v) { lang = v === 'en' ? 'en' : 'zh'; },
  };

  // 英文界面：先藏住页面，翻译完再显示，避免中文闪一下
  if (lang === 'en') {
    const style = document.createElement('style');
    style.textContent = 'html{visibility:hidden}';
    document.documentElement.appendChild(style);
  }

  function boot() {
    walk(document.body);
    if (lang === 'en') document.documentElement.style.visibility = 'visible';
    const mo = new MutationObserver((muts) => {
      if (lang === 'zh') return;
      for (const m of muts) {
        if (m.type === 'characterData') trTextNode(m.target);
        for (const n of m.addedNodes) walk(n);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
