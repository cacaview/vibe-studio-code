# 🎰 Vibe Studio Code

> 面向"氛围感程序员"的沉浸式赛博赌博开发工具

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)](https://vitejs.dev)
[![Zustand](https://img.shields.io/badge/Zustand-5-443E38)](https://zustand-demo.pmnd.rs)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## 🤔 这是什么？

**Vibe Studio Code (VSC)** 是一个讽刺性项目，用最严谨的现代软件工程架构，包装一个完全荒诞的"玄学编程"体验。就像文科生真的能取代工科程序员一样。

它幻想了这样一个未来：程序员不再写代码，而是对着输入框许愿，然后看着 AI 生成一堆无法理解的代码，最后在 127.0.0.1 上"全球发布"。这跟对着电脑念二进制圣经一样，充满着荒诞的行为艺术

---

## ✨ 核心功能

### 🎰 老虎机终端 — 输入愿望，点击 Generate

在输入框里写下你的编程愿望（比如"实现一个登录页面"），点击 **Generate** 按钮。系统会：

1. 连接到"Vibe Cloud 量子服务器"
2. 校准氛围感参数
3. 掷骰子选择实现方案
4. 生成一段荒诞但语法正确的代码
5. 终端疯狂输出嘲讽日志

### 🚫 禁止手动编程

代码区是**只读**的。如果你点击它：

- 屏幕震动 + 红光闪烁
- 弹出"氛围感污染警告"
- 告诉你根据《Vibe 编程法》第 42 条，手动编程最高可判处终身使用记事本

### 🚀 PROD DEPLOY

点击底部的 **PROD DEPLOY 🚀** 按钮：

1. 火箭发射动画 🚀
2. 五彩纸屑庆祝 🎉
3. 弹出"发布成功"弹窗
4. 部署地址：`http://127.0.0.1:8080`
5. 全球节点数：1（就是你面前这台电脑）

### 🔮 Faith Compiler — 玄学编译

终端输入框旁的 **Run ▶** 按钮会启动"玄学编译器"，输出一段基于当前时间的随机占卜结果。

### 💰 Token 高血压劫持

当你生成的代码足够长时，系统会模拟"Token 预算耗尽"，弹出三个绝望的选项：

- 📰 看洗脑 AI 文章
- 🪵 物理超度积攒功德
- 🎲 赌徒重开

### 💀 理性禁言系统

如果你在输入框里使用了"理性工程思维"关键词（比如"性能优化"、"单元测试"），系统会立即弹窗警告并禁止你继续使用。

### 🧠 心理健康监控

连续使用超过一定时间后，系统会弹出"心理健康评估"弹窗，建议你去晒太阳。

---

## 🚀 快速开始

```bash
# 克隆项目
git clone <repo-url>
cd vibe-studio-code

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

然后打开浏览器访问 `http://localhost:5173`。

---

## 🛠️ 技术栈

| 技术            | 用途                 |
| --------------- | -------------------- |
| React 19        | UI 框架              |
| TypeScript 5    | 类型安全             |
| Vite 8          | 构建工具             |
| Zustand 5       | 状态管理（7个store） |
| Tailwind CSS 4  | 样式                 |
| Framer Motion   | 动画                 |
| lucide-react    | 图标                 |
| canvas-confetti | 五彩纸屑庆祝         |

---

## 📁 项目结构

```
src/
├── components/
│   ├── layout/       # TitleBar, Sidebar, StatusBar, MainPanel, AppShell
│   ├── editor/       # ReadOnlyCodeViewer, EditorToolbar, EmptyEditorState
│   ├── terminal/     # AgentTerminal, TerminalHeader, ChatInput, SlotMachine
│   ├── sidebar/      # FileTree, FileTreeNode, TabBar
│   ├── deploy/       # ProdDeployButton
│   ├── effects/      # ScreenShake, RedFlash, RocketLaunch, Fireworks, WoodenFish, AiBrainwashAd
│   └── modals/       # ModalContainer + 6个弹窗组件
├── stores/           # 7个Zustand store
├── services/         # agentSimulator, tokenTruncator, faithCompiler, rationalDetector, mentalHealthMonitor, codeGenerator
├── hooks/            # useScreenShake, useRedFlash, useCountdown, useStreamingText, useRationalBan, useMentalHealth
├── data/             # fakeAgentLogs, codeSnippets, brainwashAds, banKeywords, deployMessages, warningMessages
├── types/            # editor, terminal, modal, effects, game
└── lib/              # cn (clsx+twMerge), constants, random, ansiColors
```

---

## 🎭 讽刺了什么？

这个项目是对以下现象的讽刺：

- **Vibe Coding** — 不写代码，只靠提示词"许愿"
- **AI 生成代码** — 生成了一堆没人看得懂的东西，但编译居然通过了
- **Token 焦虑** — 盯着 Agent 输出流心率飙升，生怕 Context 耗尽
- **127.0.0.1 发布** — 在本地开个端口就以为面向全球公测了
- **玄学编程** — 代码能不能跑全靠运气，修 Bug 靠掷骰子
- **从不读代码** — 生成了 2000 行代码，直接 Ctrl+A 全选复制到项目里

### 📜 附：《Vibe 编程法》

本项目还起草了一份完整的 [《Vibe 编程法》](./VIBE_CODING_LAW.md)，共 10 章 31 条 + 3 个附录。

---

## 📄 License

MIT — 随便用，反正代码是 AI 生成的，出了事别找我。

---

<p align="center">
  <b>记住：真正的 Vibe Coder 从不手写代码。</b><br>
</p>

当然最离谱，最荒诞的是什么？当然就是这个项目也是vibe coding出来的
