# LxVoice-Promo — LXV 宣传片动效工程与双架构实验仓库

本仓库是 **LXV（Lxvoice，轻量化语音软件）** 宣传片的开源实验与技术架构探索仓库，采用 **MIT License** 开源（见 [`LICENSE`](./LICENSE)）。

目前仓库并行维护**两套完全隔离、不同技术栈与素材管线的 90.2 秒完整宣传片方案**：

| 维度 | 方案 A：`plans/plan-a-remotion/` | 方案 B：`plans/plan-b-resonance/`（LXV · 回响 / Resonance） |
|---|---|---|
| **核心技术栈** | Remotion 4 + React 19 + TypeScript + DOM/SVG + Node.js SFX | Python 3.14 + ModernGL (GLSL) + Skia-Python + NumPy + FFmpeg |
| **渲染特征** | 声明式 Web 动画、浏览器 Studio 逐帧实时预览、1:1 复刻客户端 WinUI 3 Mica 界面 | 原生 GPU 硬件着色器渲染、FFT 音频包络实时驱动、景深/径向模糊/泛光/3D 球面点云 |
| **默认分辨率 / 帧率** | 1920×1080 @ 30fps（按秒计算，一键切 60fps） | 原生 **3840×2160 (4K) @ 60fps** + 1080p60 分发版 |
| **音效管线** | 13 条程序化 WAV 音效（`scripts/generate-sfx.mjs`）+ Remotion 音轨混音 | FFT 节奏分析（`beats.py`）+ 程序化立体声混音（`sound.py`） |
| **独立说明** | [`plans/plan-a-remotion/README.md`](./plans/plan-a-remotion/README.md) | [`plans/plan-b-resonance/README.md`](./plans/plan-b-resonance/README.md) |

### 方案 B 抽帧预览（`LXV · 回响 / Resonance`）

![方案 B 15 帧预览](./plans/plan-b-resonance/Frames.jpg)

---

## 仓库目录结构

```text
LxVoice-Promo/
├─ AGENTS.md                           Agent 协作总纲（双方案隔离、开源边界、署名规范）
├─ CREDITS.md                          第三方开源依赖、Skills、特效与视觉参考署名表
├─ LICENSE                             MIT 开源协议
├─ README.md                           仓库总览（本文件）
├─ docs/
│  └─ storyboard-2026-12-31.md         90.2 秒四幕共享分镜大纲与 120 BPM 踩点基线
└─ plans/
   ├─ plan-a-remotion/                 【方案 A】Remotion + React + TypeScript 独立工程
   │  ├─ README.md
   │  ├─ package.json
   │  ├─ remotion.config.ts
   │  ├─ tsconfig.json
   │  ├─ public/                       方案 A 音频与 13 条 WAV 音效
   │  ├─ scripts/                      程序化音效生成脚本
   │  └─ src/                          四幕 + 片尾组件与时间轴源码
   └─ plan-b-resonance/                【方案 B】Python + ModernGL + Skia 独立工程
      ├─ README.md
      ├─ requirements.txt              Python 依赖清单
      ├─ Frames.jpg                    15 帧成片抽帧预览总览
      └─ studio/                       GLSL/Skia 引擎、镜头编排、音频分析、icon.svg 与导出脚本
```

---

## 开源说明与署名规范

- **开源协议**：本项目以 [**MIT License**](./LICENSE) 开源，所有人均可自由学习、修改、复用与二次创作。
- **视频不入库原则**：本仓库只提交源码、可复用素材、文档与 Skills；所有渲染成片与本地 4K / 1080p 视频文件（`*.mp4`、`*.mov`、`*.mkv` 等）以及本地环境二进制（`node_modules/`、`plans/plan-b-resonance/env/`）均留在本地，通过 [`.gitignore`](./.gitignore) 隔离，**不上传至 GitHub**。
- **强制署名与致谢**：凡引入或参考他人的 Skill、特效、动效、Shader 或独立设计，均在 [`CREDITS.md`](./CREDITS.md) 中公开注明原作者、协议与 GitHub 仓库链接。
- **Agent 协作指南**：详见 [`AGENTS.md`](./AGENTS.md)。
