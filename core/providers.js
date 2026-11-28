'use strict';
/**
 * AI 服务商预设。所有条目都走 OpenAI 兼容的 /chat/completions，
 * 所以切换服务商本质上只是换 baseUrl + model + key。
 *
 * model 只是"能用的默认值"，界面里允许用户改——各家模型名更新很快。
 */
const PROVIDERS = [
  {
    id: 'deepseek',
    name: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com',
    model: 'deepseek-flash',
    keyUrl: 'https://platform.deepseek.com/api_keys',
    note: '便宜、快，默认选这个',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini',
    keyUrl: 'https://platform.openai.com/api-keys',
    note: '',
  },
  {
    id: 'moonshot',
    name: 'Kimi / Moonshot',
    baseUrl: 'https://api.moonshot.cn/v1',
    model: 'moonshot-v1-8k',
    keyUrl: 'https://platform.moonshot.cn/console/api-keys',
    note: '',
  },
  {
    id: 'zhipu',
    name: '智谱 GLM',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    model: 'glm-4-flash',
    keyUrl: 'https://open.bigmodel.cn/usercenter/apikeys',
    note: '',
  },
  {
    id: 'siliconflow',
    name: '硅基流动',
    baseUrl: 'https://api.siliconflow.cn/v1',
    model: 'deepseek-ai/DeepSeek-V3',
    keyUrl: 'https://cloud.siliconflow.cn/account/ak',
    note: '',
  },
  {
    id: 'ollama',
    name: '本地 Ollama',
    baseUrl: 'http://127.0.0.1:11434/v1',
    model: 'qwen2.5:7b',
    keyless: true,
    keyUrl: 'https://ollama.com',
    note: '不用联网、不用 key，但要先在本机跑起来',
  },
  {
    id: 'custom',
    name: '自定义',
    baseUrl: '',
    model: '',
    keyUrl: '',
    note: '任何 OpenAI 兼容接口',
  },
];

function byId(id) {
  return PROVIDERS.find((p) => p.id === id) || null;
}

/** 根据 baseUrl 反推是哪家（用于设置页回显） */
function matchByBaseUrl(baseUrl) {
  const b = String(baseUrl || '').replace(/\/+$/, '').toLowerCase();
  if (!b) return null;
  return PROVIDERS.find((p) => p.baseUrl && p.baseUrl.replace(/\/+$/, '').toLowerCase() === b) || null;
}

module.exports = { PROVIDERS, byId, matchByBaseUrl };
