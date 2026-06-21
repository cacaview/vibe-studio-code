import { CODE_SNIPPETS } from '@/data/codeSnippets'

const KEYWORD_MAP: Record<string, string[]> = {
  login: ['login', 'signin', 'sign-in', 'auth', '登录', '注册'],
  dashboard: ['dashboard', 'panel', '仪表盘', '面板', '控制台'],
  api: ['api', 'endpoint', 'fetch', 'request', '接口', '请求'],
  todo: ['todo', 'task', 'list', '待办', '任务', '清单'],
  website: ['website', 'landing', 'page', '官网', '网站', '主页'],
  game: ['game', '2048', 'play', '游戏', '玩'],
  chat: ['chat', 'message', 'talk', '聊天', '对话', '消息'],
}

// Pre-compile keyword entries for fast matching
const KEYWORD_ENTRIES = Object.entries(KEYWORD_MAP).map(([snippetKey, keywords]) => ({
  snippetKey,
  pattern: new RegExp(keywords.join('|'), 'i'),
}))

/**
 * Code Generator — maps a user prompt to the best matching code snippet
 * from the CODE_SNIPPETS collection.
 */
export function generateCode(prompt: string): string {
  const lower = prompt.toLowerCase()

  for (const { snippetKey, pattern } of KEYWORD_ENTRIES) {
    if (pattern.test(lower)) {
      return CODE_SNIPPETS[snippetKey]
    }
  }

  return CODE_SNIPPETS['default']
}
