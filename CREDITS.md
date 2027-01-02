# Credits & Third-Party Attributions

本项目以 **MIT License** 开源（见 [LICENSE](LICENSE)）。  
凡在项目中引入的外部 **开源依赖**、**Skill**、**特效 / 动效实现**、**独立设计参考**、**音频或素材**，均在此公开署名作者、出处与 GitHub 仓库链接，以尊重原作者劳动并便于社区溯源。

---

## 1. 核心框架与开源依赖

### 方案 A（`plans/plan-a-remotion/`）

| 项目 | 作者 / 组织 | GitHub 仓库 | 协议 | 用途 |
|---|---|---|---|---|
| Remotion | Remotion Team | https://github.com/remotion-dev/remotion | Remotion License / MIT (SDK) | 代码驱动视频渲染与时间轴合成 |
| React | Meta Open Source | https://github.com/facebook/react | MIT | 声明式组件化镜头构建 |
| TypeScript | Microsoft | https://github.com/microsoft/TypeScript | Apache-2.0 | 类型安全配置与时间轴约束 |

### 方案 B（`plans/plan-b-resonance/`）

| 项目 | 作者 / 组织 | GitHub 仓库 | 协议 | 用途 |
|---|---|---|---|---|
| ModernGL | Szabolcs Dombi & ModernGL Contributors | https://github.com/moderngl/moderngl | MIT | OpenGL 3.3 Core GLSL 着色器与 GPU 渲染管线 |
| glcontext | ModernGL Contributors | https://github.com/moderngl/glcontext | MIT | 无窗口 OpenGL 上下文创建 |
| skia-python | Kota Yamaguchi (`kyamagu`) & Contributors (binding to Google Skia) | https://github.com/kyamagu/skia-python | BSD-3-Clause | 矢量界面、字体与角色头像离线高精绘制 |
| NumPy | NumPy Developers | https://github.com/numpy/numpy | BSD-3-Clause | FFT 频谱包络分析、粒子数组计算与音频合成 |
| Pillow | Jeffrey A. Clark & Contributors | https://github.com/python-pillow/Pillow | MIT-CMU | 抽帧预览拼图与图像编码 |
| FFmpeg | FFmpeg Developers | https://github.com/FFmpeg/FFmpeg | LGPL / GPL（外部 CLI 工具） | 音视频解码、混音封装与 NVENC 4K60 / 1080p60 编码 |

---

## 2. 仓库收录的 Skills（作者署名表）

> 凡上传到本仓库的 Skill，均需在此登记原作者、原始仓库链接与协议。

| Skill 名称 | 原作者 | 原始 GitHub 仓库 | 协议 | 仓库内路径 | 说明 |
|---|---|---|---|---|---|
| _（待添加）_ | — | — | — | — | 新增 Skill 时请同步登记 |

---

## 3. 外部特效、动效与独立设计参考

> 凡复用、改编或参考他人的特效代码、动效方案或独立视觉设计，均需在此公开标注作者与出处。

| 特效 / 动效 / 设计参考 | 作者 / 来源 | 公开 GitHub 仓库 / 出处 | 协议 / 性质 | 使用位置 | 说明 |
|---|---|---|---|---|---|
| 多光标群像轨迹思路（CursorSwarm 概念） | _待补充原作者/仓库链接_ | _如参考特定仓库请补全 URL_ | 设计思路参考 | `plans/plan-a-remotion/src/promo/Act1AndTransA.tsx`, `plans/plan-a-remotion/src/shots/Shot1/`, `plans/plan-b-resonance/studio/movie.py` | 第一幕多光标爆发与协同拼装编排 |
| 粒子蒸发消散视觉风格 | Telegram（视觉风格参考） | — | 视觉风格参考（独立重写实现） | `plans/plan-a-remotion/src/promo/Act2AndTransB.tsx`, `plans/plan-b-resonance/studio/movie.py` | 第二幕模块清零粒子消散动画 |
| 对角光幕切换 & 微距轨道运镜语言 | Apple 发布会 /《了不起的设计》（视觉风格参考） | — | 镜头语言参考（独立重写实现） | `plans/plan-a-remotion/src/promo/`, `plans/plan-b-resonance/studio/movie.py` | 转场深浅切换光幕、第三幕双圈微距运镜 |
| 节拍涟漪视觉语言 | osu!（视觉风格参考） | https://github.com/ppy/osu | 视觉风格参考（独立重写实现） | `plans/plan-a-remotion/src/promo/Act4AndOutro.tsx`, `plans/plan-b-resonance/studio/movie.py` | 第四幕节拍涟漪脉冲 |
| 3D 光锥圆柱卡片陈列语言 | 崩坏：星穹铁道（视觉风格参考） | — | 视觉风格参考（独立重写实现） | `plans/plan-a-remotion/src/promo/Act2AndTransB.tsx`, `plans/plan-b-resonance/studio/movie.py` | 第二幕模块 3D 圆柱旋转展示 |

---

## 4. 音频与品牌矢量素材

| 素材 | 来源 / 生成方式 | 仓库内路径 | 说明 |
|---|---|---|---|
| `velvet-orbit-clean.wav` / `orbit.wav` | GoogleFlowMusic 生成（48kHz 立体声，120.000 BPM，90.20s） | `plans/plan-a-remotion/public/audio/velvet-orbit-clean.wav`, `plans/plan-b-resonance/studio/orbit.wav` | 全片主配乐（两套方案各自隔离保存） |
| 方案 A 13 条交互与转场 WAV 音效 | 本仓库脚本程序化合成（Node.js） | `plans/plan-a-remotion/scripts/generate-sfx.mjs` → `public/sfx/` | 点击、卡位、蓄力、爆破、倒带、蒸发、涟漪、果冻落版等 |
| 方案 B 程序化立体声交互音效 | 本仓库脚本程序化合成（Python + NumPy） | `plans/plan-b-resonance/studio/sound.py` | 实时按时间戳合成混音 |
| LXV 图标矢量轮廓 | Lxvoice 客户端临时图标 `lxv-app-icon.svg`（MVPLIANGXI） | `plans/plan-b-resonance/studio/icon.svg` | 片尾 LXV 图标轮廓 |
