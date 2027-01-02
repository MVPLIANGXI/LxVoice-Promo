# 方案 A：Remotion + React + TypeScript（Web 声明式合成）

本目录为 **LXV（Lxvoice）** 90.2 秒 1080p 宣传片的 **方案 A** 独立工程，与 `plans/plan-b-resonance/` 技术栈、素材与构建完全隔离。

## 技术栈

- **框架**：Remotion 4 (`@remotion/cli`, `@remotion/media`) + React 19 + TypeScript 5.8
- **渲染路线**：DOM / CSS / SVG 组件化界面 + 确定性 `random(seed)` 粒子与多光标编排 + Node.js 程序化 13 条 WAV 音效合成
- **主配乐**：`public/audio/velvet-orbit-clean.wav`（48kHz 立体声 PCM，120.000 BPM，`t0 = 0.450s`）

## 本地预览与渲染

前置条件：**Node.js 20+**。在当前目录 `plans/plan-a-remotion/` 下执行：

```bash
# 1. 安装依赖（Windows PowerShell 若拦截 npm.ps1，请改用 npm.cmd）
npm install

# 2. 启动 Remotion Studio 实时逐帧预览
npm run studio

# 3. 类型检查
npm run typecheck

# 4. 渲染 90.2 秒完整 1080p MP4（输出到本目录 out/，不会上传至 GitHub）
npm run render:master
```

## 常用修改入口

- **切换 30fps / 60fps**：修改 [`src/config/masterTimeline.ts`](./src/config/masterTimeline.ts) 的 `MASTER_VIDEO.fps`（全部动画基于秒数 `frame / fps` 计算，无损升帧）。
- **微调各幕卡点**：集中配置在 [`src/config/masterTimeline.ts`](./src/config/masterTimeline.ts) 的 `PROMO_TIMELINE`。
- **LXV 客户端色板与字体**：[`src/config/tokens.ts`](./src/config/tokens.ts)。
- **重新合成 13 条 WAV 音效**：编辑 [`scripts/generate-sfx.mjs`](./scripts/generate-sfx.mjs) 后运行 `npm run generate:sfx`。
- **共享分镜大纲**：[`../../docs/storyboard-2026-12-31.md`](../../docs/storyboard-2026-12-31.md)。
