# LxVoice-Promo — LXV 宣传片动效工程与成片

本仓库存放 **LXV（Lxvoice，轻量化语音软件）** 完整 90.2 秒 1080p 宣传片的 Remotion（React + TypeScript）工程源码、分镜脚本、音乐与定制音效素材以及渲染成片，方便随时在本地调整镜头、文案、节奏并重新导出。

## 成品视频

- **90.2 秒完整宣传片（v0.1.0）**：[`out/LXV-Promo-Master-2026-12-31.mp4`](./out/LXV-Promo-Master-2026-12-31.mp4)（1920×1080，30fps，H.264 + 48kHz 立体声 AAC，点进文件页后点击 **Download / View raw** 即可直接下载）
- **第一幕独立原型（Shot 1，60fps）**：[`out/shot1-1080p60.mp4`](./out/shot1-1080p60.mp4)

## 目录结构

```text
LxVoice-Promo/
├─ docs/
│  └─ storyboard-2026-12-31.md      完整 90 秒四幕分镜脚本与卡点说明
├─ out/
│  ├─ LXV-Promo-Master-2026-12-31.mp4  90.2 秒完整宣传片成品
│  └─ shot1-1080p60.mp4                第一幕独立 60fps 成品
├─ public/
│  ├─ audio/
│  │  └─ velvet-orbit-clean.wav        原声配乐（48kHz 立体声 PCM，120.000 BPM）
│  └─ sfx/                             13 条程序化合成 WAV 音效
├─ scripts/
│  └─ generate-sfx.mjs                 一键重新生成全部 13 条 WAV 音效的脚本
├─ src/
│  ├─ config/
│  │  ├─ masterTimeline.ts             全片帧率、120 BPM 卡点时间戳集中配置
│  │  ├─ timeline.ts                   Shot 1 时间轴与弹性参数
│  │  └─ tokens.ts                     LXV 真实色板与字体规范
│  ├─ components/
│  │  ├─ cursors/                      Windows 矢量默认光标与彩色拖尾光标
│  │  ├─ lxv-ui/                       1:1 还原 LXV 深/浅色真实界面元件
│  │  └─ modules/                      4 类独立模块窗口与背面资源对比面板
│  ├─ promo/
│  │  ├─ MasterPromo.tsx               90.2 秒主合成入口
│  │  ├─ MasterAudio.tsx               配乐与 13 条音效精准混音轨
│  │  ├─ Act1AndTransA.tsx             第一幕（多光标拼装）+ 转场 A（深浅主题切换）
│  │  ├─ Act2AndTransB.tsx             第二幕（独立模块生态 + 粒子蒸发 + 360° 翻转）+ 转场 B
│  │  ├─ Act3VoiceCore.tsx             第三幕（圆环布局 5→16→50 人点阵 + 戳一戳 + 成员音量 + 深海静音）
│  │  └─ Act4AndOutro.tsx              第四幕（涟漪点亮自托管 + 3D 地球遮挡）+ 片尾 LXV 图标
│  └─ shots/Shot1/                     第一幕独立镜头工程
├─ package.json
└─ remotion.config.ts
```

## 本地预览与渲染（Windows / macOS / Linux）

前置条件：安装 **Node.js 20+**。

```bash
# 1. 安装依赖
npm install

# 2. 启动 Remotion Studio 可视化预览（在浏览器里逐帧拖动、实时修改）
npm run studio

# 3. 渲染完整 90.2 秒 1080p MP4
npm run render:master
```

### 常见修改入口

- **切换 60fps 母版渲染**：打开 [`src/config/masterTimeline.ts`](./src/config/masterTimeline.ts)，将 `MASTER_VIDEO.fps` 从 `30` 改为 `60`，保存后运行 `npm run render:master`（所有动画均按秒计算，自动平滑升至 60fps，无需改任何镜头逻辑）。
- **微调各幕卡点节奏**：全部时间节点集中在 [`src/config/masterTimeline.ts`](./src/config/masterTimeline.ts) 的 `PROMO_TIMELINE`。
- **替换实测内存数据**：打开 [`src/components/modules/ModuleWindows.tsx`](./src/components/modules/ModuleWindows.tsx) 中的 `HiFiResourceBackCard`，替换 `38 MB` / `54 MB` 与右上角提示角标。
- **重新生成 13 条音效**：修改 [`scripts/generate-sfx.mjs`](./scripts/generate-sfx.mjs) 后运行 `npm run generate:sfx`。
