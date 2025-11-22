# 赛博学者生存指南 (CyberScholar Survival Guide) 🎓🚀

一个为现代数字学者打造的赛博朋克风格互动生存指南。本应用通过沉浸式的故事讲述、数据可视化和平滑的滚动交互，带领用户通过一段充满挑战与策略的科技世界探索之旅。

![Project Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

[English Version](README_EN.md)

## 📖 关于本项目

**赛博学者生存指南** 是一个基于 React 的 Web 应用程序，设计为垂直滚动的演示文稿形式。它引导用户经历数字时代的 6 个不同阶段——从“觉醒”到“生存”，深入探讨职业角色（程序员、产品经理、设计师）、工具库（硬件、软件）以及成功策略。

### ✨ 核心特性
- **沉浸式 UI**：赛博朋克美学，包含暗黑模式、霓虹点缀和响应式布局。
- **平滑导航**：全屏捕捉式滚动（Snap Scrolling），提供如演示文稿般的流畅体验。
- **交互元素**：使用 Framer Motion 构建引人入胜的动画效果。
- **数据可视化**：集成 Recharts 展示统计数据和趋势。

## 🗺️ 旅程地图 (章节)

应用程序包含 6 个叙事部分：

1.  **第一部分：觉醒 (Awakening)** 👁️
    -   *启动 (Boot)*：系统初始化与介绍。
    -   *焦虑 (Anxiety)*：识别面临的挑战。
    -   *真相 (Truth)*：揭示行业现实。
2.  **第二部分：职业选择 (Class Selection)** 🛡️
    -   探索不同路径：*程序员 (Coder)*、*产品经理 (PM)*、*设计师 (Designer)*。
3.  **第三部分：军火库 (The Arsenal)** ⚔️
    -   生存工具：*硬件 (Hardware)*、*软件 (Software)* 和 *情报 (Intel)*。
4.  **第四部分：策略 (Strategy)** ♟️
    -   *队友 (Teammate)*：协作的重要性。
    -   *象限 (Quadrant)*：战略定位。
    -   *连招 (Combo)*：技能协同。
5.  **第五部分：模拟演练 (Simulation)** 🎮
    -   *防御 (Defense)*：保护你的工作成果和心理健康。
    -   *墓地 (Graveyard)*：从失败中学习。
6.  **第六部分：终局 (Endgame)** 🏁
    -   *时间线 (Timeline)*：职业发展轨迹。
    -   *心智 (Mental)*：心理韧性。
    -   *下载 (Download)*：关键总结与资源。

## 🛠️ 技术栈

- **框架**: [React 19](https://react.dev/)
- **构建工具**: [Vite](https://vitejs.dev/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **图标**: [Lucide React](https://lucide.dev/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **图表**: [Recharts](https://recharts.org/)

## 🚀 快速开始

按照以下步骤在本地运行项目。

### 前置要求
- Node.js (推荐 v16 或更高版本)
- npm 或 yarn

### 安装

1.  克隆仓库（如果适用）或进入项目目录。
2.  安装依赖：
    ```bash
    npm install
    ```

### 配置

1.  在根目录下创建一个 `.env.local` 文件。
2.  (可选) 如果特定功能需要，请添加你的 API 密钥：
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

### 启动开发服务器

启动本地开发服务器：
```bash
npm run dev
```
在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看。

### 构建生产版本

构建用于部署的应用程序：
```bash
npm run build
```
这将在 `dist` 目录下生成静态文件。

## 📂 项目结构

```
src/
├── components/         # 可复用的 UI 组件
│   ├── slides/         # 每个章节的独立幻灯片组件
│   │   ├── Part1_...
│   │   ├── Part2_...
│   │   └── ...
├── App.tsx            # 主应用布局和幻灯片编排
├── index.tsx          # 入口文件
├── index.css          # 全局样式和 Tailwind 指令
└── types.ts           # TypeScript 定义
```


