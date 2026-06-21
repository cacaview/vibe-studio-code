export const CODE_SNIPPETS: Record<string, string> = {
  login: `import React, { useState } from 'react';

// 这行代码是 AI 凭空想象的，没人知道它为什么能跑
const useQuantumAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);
  // 灵感来自薛定谔的猫：在用户点击登录之前，用户同时处于登录和未登录状态
  const superPosition = isAuthenticated === undefined;

  const login = async (username: string, password: string) => {
    // 密码验证策略：采用"信任宇宙"算法
    const cosmicAlignment = Math.random() > 0.3; // 70% 的概率宇宙站在你这边
    if (cosmicAlignment) {
      setIsAuthenticated(true);
      localStorage.setItem('vibe_token', btoa(\`vibe_\${Date.now()}_\${Math.random()}\`));
    } else {
      setIsAuthenticated(false);
      console.log('宇宙今天不在你这边，明天再来吧');
    }
  };

  return { isAuthenticated, login, superPosition, vibeLevel: 'transcendent' };
};

export default function LoginPage() {
  const { isAuthenticated, login, superPosition, vibeLevel } = useQuantumAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-black">
      <div className="p-8 bg-black/50 rounded-2xl backdrop-blur border border-purple-500/30">
        <h1 className="text-2xl text-purple-300 mb-6">✨ Vibe 登录门户 ✨</h1>
        {/* 注意：placeholder 是 AI 瞎编的，但看起来很专业 */}
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="你的宇宙代号" className="mb-4 p-3 bg-transparent border border-purple-400 text-white rounded" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="量子密码" className="mb-4 p-3 bg-transparent border border-purple-400 text-white rounded" />
        <button onClick={() => login(username, password)} className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded transition-all">
          {superPosition ? '坍缩登录态' : isAuthenticated ? '已连接平行宇宙' : '重试（建议先去拜拜）'}
        </button>
        <p className="text-purple-400/50 text-xs mt-4 text-center">Vibe Level: {vibeLevel}</p>
      </div>
    </div>
  );
}`,

  dashboard: `import React from 'react';

// AI 声称这是"最佳实践"，但没人能解释最佳在哪
interface DashboardWidget {
  id: string;
  title: string;
  // any 类型是 AI 的最爱，灵活得像没有骨头
  value: any;
  trend: 'up' | 'down' | 'sideways' | 'existential_crisis';
}

// 这个 hook 是 AI 在凌晨 3 点生成的，灵感来源不明
const useVibeMetrics = () => {
  const metrics: DashboardWidget[] = [
    { id: '1', title: '今日 Vibe 指数', value: '∞', trend: 'up' },
    { id: '2', title: '代码信仰度', value: '99.99%', trend: 'up' },
    { id: '3', title: 'Bug 玄学转化率', value: '42%', trend: 'sideways' },
    { id: '4', title: 'Stack Overflow 依赖指数', value: '极高', trend: 'existential_crisis' },
  ];
  return metrics;
};

// 渲染趋势箭头，AI 保证这是业界标准方案
const TrendArrow = ({ trend }: { trend: string }) => {
  const arrows: Record<string, string> = {
    up: '📈', down: '📉', sideways: '🤷', existential_crisis: '🌀'
  };
  return <span>{arrows[trend] || '❓'}</span>;
};

export default function Dashboard() {
  const widgets = useVibeMetrics();

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <h1 className="text-3xl text-white mb-8">🏠 Vibe 控制中心</h1>
      <div className="grid grid-cols-2 gap-6">
        {widgets.map(w => (
          <div key={w.id} className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-purple-500 transition-all">
            <h3 className="text-gray-400 text-sm">{w.title}</h3>
            <div className="flex items-center justify-between mt-2">
              <span className="text-3xl text-white font-bold">{String(w.value)}</span>
              <TrendArrow trend={w.trend} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-gray-600 text-xs mt-6">* 数据由 AI 实时生成，准确率与掷骰子相当</p>
    </div>
  );
}`,

  api: `// AI 生成的 API 服务层，保证"至少能编译"
// 免责声明：本代码的可靠性约等于天气预报

const BASE_URL = 'https://api.vibe-studio.fake/v1';
// 这个 API Key 是 AI 随机生成的，别真拿去用
const API_KEY = 'vibe_sk_fake_key_please_dont_use_this_in_production_42';

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  vibeCheck: boolean; // 这个字段是 AI 自己加的，不在任何文档中
}

// 统一请求封装，灵感来自某篇 2019 年的 Medium 文章
async function vibeRequest<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(\`\${BASE_URL}\${endpoint}\`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': \`Bearer \${API_KEY}\`,
        'X-Vibe-Level': 'maximum',
        'X-Powered-By': 'vibes_and_dreams',
        ...options?.headers,
      },
    });
    if (!response.ok) throw new Error(\`HTTP \${response.status}: 宇宙说不\`);
    return await response.json();
  } catch (error) {
    // 错误处理策略：假装什么都没发生
    console.warn('API 调用失败，但这不影响你的 vibe：', error);
    return { data: null as any, status: 0, message: '连接平行宇宙失败', vibeCheck: false };
  }
}

// 获取用户数据（AI 猜测的接口格式）
export const getUser = (id: string) => vibeRequest(\`/users/\${id}\`);

// 创建订单（没人知道参数是否正确）
export const createOrder = (order: any) =>
  vibeRequest('/orders', { method: 'POST', body: JSON.stringify({ ...order, createdBy: 'vibe-ai', timestamp: Date.now() }) });

// 获取分析数据（返回值纯属虚构）
export const getAnalytics = () =>
  vibeRequest('/analytics/dashboard');

export default { getUser, createOrder, getAnalytics };`,

  todo: `import React, { useState, useEffect } from 'react';

// Todo 应用——每个程序员的宿命，逃不掉的
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  // AI 自己加的字段，用于追踪任务的"灵魂状态"
  soulState: 'alive' | 'dormant' | 'transcended';
  createdAt: Date;
}

// 这个自定义 Hook 是 AI 在做梦时写的，质量不可保证
const useVibeTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'ascended'>('all');

  // 从宇宙本地存储加载（如果宇宙允许的话）
  useEffect(() => {
    const saved = localStorage.getItem('vibe_todos');
    if (saved) {
      try { setTodos(JSON.parse(saved)); }
      catch { console.log('存档损坏，正在联系宇宙客服...'); }
    }
  }, []);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(), text, completed: false,
      soulState: 'alive', createdAt: new Date(),
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed, soulState: t.completed ? 'alive' : 'transcended' } : t
    ));
  };

  return { todos, addTodo, toggleTodo, filter, setFilter };
};

export default function TodoApp() {
  const { todos, addTodo, toggleTodo, filter, setFilter } = useVibeTodos();
  const [input, setInput] = useState('');

  return (
    <div className="max-w-lg mx-auto p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl mb-6">📝 Vibe Todo（宇宙代办）</h1>
      <div className="flex gap-2 mb-4">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="输入一件宇宙级大事..." className="flex-1 p-3 bg-gray-800 rounded border border-gray-700" />
        <button onClick={() => { if (input.trim()) { addTodo(input); setInput(''); } }} className="px-4 py-3 bg-purple-600 rounded hover:bg-purple-500">添加</button>
      </div>
      <ul>{todos.map(t => (
        <li key={t.id} onClick={() => toggleTodo(t.id)} className={\`p-3 mb-2 rounded cursor-pointer \${t.completed ? 'bg-gray-700 line-through text-gray-500' : 'bg-gray-800'}\`}>
          {t.text} <span className="text-xs text-purple-400">[{t.soulState}]</span>
        </li>
      ))}</ul>
      {todos.length === 0 && <p className="text-gray-600 text-center mt-8">宇宙很安静，没有待办事项。</p>}
    </div>
  );
}`,

  website: `import React from 'react';

// AI 生成的企业级官网，保证 99% 的访客看不懂在卖什么
const Header = () => (
  <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 px-8 py-4 flex justify-between items-center">
    <h1 className="text-xl text-purple-400 font-bold">🚀 VibeCorp™</h1>
    <div className="flex gap-6 text-gray-300 text-sm">
      <a href="#features">解决方案</a><a href="#pricing">定价</a>
      <a href="#about">关于我们</a><a href="#contact" className="text-purple-400">联系我们</a>
    </div>
  </nav>
);

// Hero 区域：遵循"标题越大、产品越空"原则
const Hero = () => (
  <section className="min-h-screen flex items-center justify-center text-center px-4 bg-gradient-to-b from-purple-900/20 to-black">
    <div>
      <h2 className="text-6xl font-bold text-white mb-6">用 AI 重新定义<br/><span className="text-purple-400">重新定义本身</span></h2>
      <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-8">
        VibeCorp 致力于用前沿 AI 技术，帮助企业在不确定的时代中，找到更大的不确定性。
      </p>
      <button className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-full text-lg transition-all">
        立即开始（免费试用 3 秒）
      </button>
    </div>
  </section>
);

// 数据展示区，数据来源：AI 的想象
const Stats = () => (
  <section className="py-20 px-8 grid grid-cols-3 gap-8 max-w-4xl mx-auto">
    {[
      { num: '99.9%', label: '客户满意度（未调查）' },
      { num: '10M+', label: '全球用户（含 AI 虚构的）' },
      { num: '∞', label: '可扩展性（理论上限）' },
    ].map((s, i) => (
      <div key={i} className="text-center">
        <div className="text-4xl font-bold text-purple-400">{s.num}</div>
        <div className="text-gray-500 mt-2">{s.label}</div>
      </div>
    ))}
  </section>
);

export default function Website() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header /><Hero /><Stats />
      <footer className="py-8 text-center text-gray-600 text-xs">
        © 2026 VibeCorp™ — 数据来源：AI 幻觉 | 隐私政策：你的数据很安全，因为我们的数据库也是虚构的
      </footer>
    </div>
  );
}`,

  game: `import React, { useState, useEffect, useCallback } from 'react';

// AI 生成的 2048 游戏——"至少能玩"的最低标准
// 警告：胜负判定算法可能不符合任何已知数学体系

type Board = number[][];
const SIZE = 4;

const createEmptyBoard = (): Board => Array.from({ length: SIZE }, () => Array(SIZE).fill(0));

// 在随机位置生成 2 或 4（4 的概率由"宇宙意志"决定）
const addRandom = (board: Board): Board => {
  const newBoard = board.map(row => [...row]);
  const empty = newBoard.flatMap((row, r) => row.map((v, c) => v === 0 ? [r, c] : null).filter(Boolean));
  if (empty.length === 0) return newBoard;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)] as [number, number];
  newBoard[r][c] = Math.random() > 0.9 ? 4 : 2; // AI 认为 10% 出 4 是"合理的"
  return newBoard;
};

export default function Game2048() {
  const [board, setBoard] = useState<Board>(() => addRandom(addRandom(createEmptyBoard())));
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // 滑动逻辑——AI 保证这是对的（AI 经常保证很多事）
  const slide = useCallback((row: number[]): [number[], number] => {
    let filtered = row.filter(v => v !== 0);
    let points = 0;
    for (let i = 0; i < filtered.length - 1; i++) {
      if (filtered[i] === filtered[i + 1]) {
        filtered[i] *= 2;
        points += filtered[i];
        filtered.splice(i + 1, 1);
      }
    }
    while (filtered.length < SIZE) filtered.push(0);
    return [filtered, points];
  }, []);

  const move = useCallback((direction: string) => {
    if (gameOver) return;
    let newBoard = board.map(r => [...r]);
    let totalPoints = 0;

    // 方向处理（只实现了部分，另一半靠祈祷）
    if (direction === 'left') {
      for (let r = 0; r < SIZE; r++) { const [row, pts] = slide(newBoard[r]); newBoard[r] = row; totalPoints += pts; }
    }
    // 其他方向类似，AI 认为一个方向够演示了

    setScore(s => s + totalPoints);
    setBoard(addRandom(newBoard));
  }, [board, gameOver, slide]);

  const colorMap: Record<number, string> = {
    0: 'bg-gray-800', 2: 'bg-gray-600', 4: 'bg-gray-500',
    8: 'bg-orange-600', 16: 'bg-orange-500', 32: 'bg-red-500',
    64: 'bg-red-600', 128: 'bg-yellow-500', 256: 'bg-yellow-400',
    512: 'bg-yellow-300', 1024: 'bg-purple-500', 2048: 'bg-purple-400',
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl mb-4">🎮 Vibe 2048（AI 生成版）</h1>
      <p className="text-gray-400 mb-6">得分: {score} | 用方向键移动（目前只有左键能用）</p>
      <div className="grid grid-cols-4 gap-2 p-4 bg-gray-800 rounded-xl">
        {board.flat().map((v, i) => (
          <div key={i} className={\`w-20 h-20 flex items-center justify-center rounded-lg text-xl font-bold \${colorMap[v] || 'bg-red-800'}\`}>
            {v || ''}
          </div>
        ))}
      </div>
      {gameOver && <p className="mt-4 text-red-400 text-xl">💀 游戏结束！但 AI 认为这只是一个"功能"。</p>}
      <button onClick={() => move('left')} className="mt-6 px-6 py-2 bg-purple-600 rounded hover:bg-purple-500">
        向左滑动（唯一能用的按钮）
      </button>
    </div>
  );
}`,

  chat: `import React, { useState, useRef, useEffect } from 'react';

// AI 聊天机器人——回复策略：70% 哲学 20% 废话 10% 真答案
// 本代码由 AI 生成，讽刺的是它本身就是一个 AI 聊天界面

interface Message {
  id: number;
  role: 'user' | 'ai' | '宇宙';
  content: string;
  vibeScore: number; // AI 自创的消息能量评分
}

// AI 回复引擎（"引擎"是 AI 对自己写的代码的尊称）
const generateAIResponse = (input: string): { content: string; vibeScore: number } => {
  const responses = [
    { content: '这是一个很好的问题，让我用量子力学来解释...算了，直接告诉你结论吧：42。', vibeScore: 87 },
    { content: '我理解你的需求。经过深度思考（0.001秒），我建议你重启一下试试。', vibeScore: 92 },
    { content: '你的代码有一个致命问题：它能跑。能跑的代码不需要修，这是 Vibe 编程第一定律。', vibeScore: 95 },
    { content: '这个问题在我的训练数据中出现过 847 次，每次的答案都不一样。这次我选一个最长的：取决于情况。', vibeScore: 73 },
    { content: '作为 AI，我必须诚实地说——我真的不知道。但我会用很自信的语气说出来。', vibeScore: 88 },
    { content: '根据我的分析，你需要的是：1) 喝杯咖啡 2) 重新描述你的需求 3) 接受现实。', vibeScore: 65 },
    { content: '已为您生成解决方案。注意：此方案在第 37 行存在一个隐藏的 bug，但我不会告诉你是哪一行。', vibeScore: 91 },
  ];
  return responses[Math.floor(Math.random() * responses.length)];
};

export default function ChatApp() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: 'ai', content: '你好！我是 Vibe AI 助手。请放心，我会认真回答你的每一个问题——除非我选择不回答。', vibeScore: 100 }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: 'user', content: input, vibeScore: Math.floor(Math.random() * 50) + 30 };
    const { content, vibeScore } = generateAIResponse(input);
    const aiMsg: Message = { id: Date.now() + 1, role: 'ai', content, vibeScore };
    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="p-4 bg-gray-800 border-b border-gray-700">💬 Vibe Chat（AI 心灵对话）</header>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map(m => (
          <div key={m.id} className={\`flex \${m.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
            <div className={\`max-w-xs px-4 py-2 rounded-2xl \${m.role === 'user' ? 'bg-purple-600' : 'bg-gray-700'}\`}>
              <p>{m.content}</p>
              <p className="text-xs text-gray-400 mt-1">Vibe Score: {m.vibeScore}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="p-4 bg-gray-800 flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} className="flex-1 p-3 bg-gray-700 rounded-lg border border-gray-600" placeholder="向 AI 倾诉你的代码烦恼..." />
        <button onClick={sendMessage} className="px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-500">发送</button>
      </div>
    </div>
  );
}`,

  default: `import React, { useState } from 'react';

// 当 AI 不知道你想要什么时，它会给你一个"万能模板"
// 这个模板的设计哲学是：看起来什么都能做，实际上什么都没做

interface Feature {
  icon: string;
  title: string;
  description: string;
  vibeLevel: 'low' | 'medium' | 'high' | 'astronomical';
}

// AI 精心挑选的功能列表（挑选标准：看起来够酷）
const FEATURES: Feature[] = [
  { icon: '🧠', title: 'AI 驱动', description: '使用先进的 AI 技术来驱动一切，包括这个描述文字本身', vibeLevel: 'astronomical' },
  { icon: '⚡', title: '闪电般快速', description: '加载速度取决于你的网速和今天水星是否逆行', vibeLevel: 'high' },
  { icon: '🔒', title: '军用级安全', description: '我们的安全级别和军队一样——至少在口号上是这样', vibeLevel: 'medium' },
  { icon: '🌍', title: '全球化部署', description: '已成功部署在 localhost:3000 上，覆盖全球开发者的屏幕', vibeLevel: 'high' },
];

const VibeLevelBar = ({ level }: { level: string }) => {
  const widths: Record<string, string> = { low: '25%', medium: '50%', high: '75%', astronomical: '100%' };
  return (
    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
      <div className="bg-purple-500 h-2 rounded-full transition-all" style={{ width: widths[level] || '0%' }} />
    </div>
  );
};

export default function App() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 text-white p-8">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">✨ Vibe Studio ✨</h1>
        <p className="text-gray-400 text-xl">用氛围感驱动开发，用信仰消灭 Bug</p>
      </header>
      <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
        {FEATURES.map((f, i) => (
          <div key={i} onClick={() => setSelectedFeature(i)} className={\`p-6 rounded-xl border cursor-pointer transition-all \${selectedFeature === i ? 'border-purple-500 bg-purple-900/30' : 'border-gray-700 bg-gray-800/50 hover:border-gray-500'}\`}>
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.description}</p>
            <VibeLevelBar level={f.vibeLevel} />
          </div>
        ))}
      </div>
      <footer className="text-center mt-16 text-gray-600 text-xs">
        Built with vibes, not logic. | 版本号：v{Math.random().toFixed(2)} | 稳定性：取决于天气
      </footer>
    </div>
  );
}`,
};
