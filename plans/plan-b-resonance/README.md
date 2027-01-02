# 方案 B：LXV · 回响 / Resonance（Python + ModernGL + Skia + FFmpeg）

本目录为 **LXV（Lxvoice）** 90.2 秒原生 **4K 60fps (`3840×2160`)** 概念宣传片的 **方案 B** 独立工程，与 `plans/plan-a-remotion/` 技术栈、素材与渲染管线完全隔离。

![LXV Resonance 15 帧预览总览](./Frames.jpg)

## 技术栈

- **图形与 3D 管线**：Python 3.14 + **ModernGL**（OpenGL 3.3 Core 自定义 GLSL 着色器：动态流光背景、3D 透视投影、径向动态模糊、Mipmap 泛光、GPU 粒子点云）
- **矢量界面与排版**：**Skia-Python** 离线高精度烘焙深/浅色 LXV 界面、角色头像、4 套模块窗口、中英文字体与客户端 `studio/icon.svg` 图标轮廓
- **音频分析与混音**：**NumPy** FFT 频谱包络提取（`beats.py` → `env.npy` 驱动画面低/中/高频律动）+ 程序化双声道音效合成混音（`sound.py`）
- **视频编码**：**FFmpeg**（支持 `h264_nvenc` GPU 硬件编码导出 4K60 母版与 1080p60 分发版）

## 目录说明

- `studio/engine.py`：ModernGL 上下文、GLSL 着色器、3D 矩阵、粒子系统与后处理管线
- `studio/art.py`：Skia-Python 界面、模块卡片、角色头像与文字贴图烘焙
- `studio/earth.py`：球面大陆点阵与自托管服务器连线弧线渲染
- `studio/movie.py`：全片 7 个段落（开场多光标、深浅切幕、模块墙、粒子消散、语音同心环/点阵、宇宙自托管地球、果冻落版）编排
- `studio/beats.py` / `studio/sound.py`：频谱包络分析与交互音效混音
- `studio/render.py` / `studio/export.ps1`：单帧/抽帧测试与三段全量 4K60/1080p60 导出脚本
- `studio/icon.svg`：LXV 客户端矢量图标轮廓
- `studio/orbit.wav`：主配乐 `Velvet Orbit`（48kHz 立体声，90.20s）

> 注：本地渲染的 `LXV-Resonance-4K60.mp4`、`LXV-Resonance-1080p60.mp4`、`studio/act1~3.mp4`、`studio/mix.wav`、`studio/mono.raw` 及本机 `env/` 二进制依赖均已在根目录 `.gitignore` 中忽略，**不会上传到 GitHub**。

## 环境准备与运行

前置条件：**Python 3.12+**（本机验证版本 Python 3.14）、支持 OpenGL 3.3 的显卡驱动、以及已加入 `PATH` 的 **FFmpeg**（全量 `export.ps1` 默认使用 NVIDIA `h264_nvenc`；无 NVIDIA 显卡可将 `render.py` / `export.ps1` 中的 `h264_nvenc` 替换为 `libx264`）。

```bash
# 1. 在 plans/plan-b-resonance/ 下安装 Python 依赖（推荐使用虚拟环境）
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt

# 2. 进入 studio 目录，快速生成抽帧预览图（输出 studio/test.jpg）
cd studio
python render.py test 8.8 22 48.6 64.5 78.6 88.8
```

从头完整渲染 4K60 与 1080p60 成片及 `Frames.jpg`（Windows PowerShell）：

```powershell
cd plans/plan-b-resonance/studio
./export.ps1 -FromScratch
```

更多制作细节见 [`studio/README.md`](./studio/README.md)。
