# AGENTS.md

Open-source (**MIT**) workbench for exploring **LXV (Lxvoice)** promotional videos, motion graphics, and video-as-code architectures.

This repository hosts **two strictly isolated plans** with different tech stacks and asset pipelines—keep them decoupled and never cross-import code or assets between them:

- **Plan A (`plans/plan-a-remotion/`)**: Remotion 4 + React 19 + TypeScript + DOM/SVG + Node.js procedural WAV SFX.
- **Plan B (`plans/plan-b-resonance/`)**: Python 3.14 + ModernGL (OpenGL 3.3 GLSL) + Skia-Python + NumPy + FFmpeg (native 4K60 GPU rendering).

## Publishing & Open-Source Boundaries

- **Code, reusable assets, docs, and skills only**: Commit source code, shaders/motion architecture, reusable audio/SFX/vector assets, lightweight preview sheets (`Frames.jpg`), documentation, and skills to GitHub.
- **Keep video files and local binary environments out of git**: Rendered outputs, intermediate video segments, raw 4K/1080p footage (`.mp4`, `.mov`, `.mkv`, `.webm`, `.avi`, `.m4v`, `.prores`, `.mxf`), generated mix/raw intermediates (`mono.raw`, `mix.wav`), and local dependency trees (`node_modules/`, `plans/plan-b-resonance/env/`, `.venv/`) stay local via `.gitignore`. Before staging or pushing, verify `git status` contains zero video binaries or environment folders.
- **MIT license compatibility**: Everything committed here ships under [LICENSE](LICENSE) (MIT). Before integrating external code, effects, shaders, or skills, verify its license is compatible with MIT; if incompatible or unclear, stop and ask the user.

## Mandatory Attribution & Credits

Whenever you add, port, or draw from an external **skill**, **effect / motion technique**, **shader**, **component**, or **independent design reference**:

1. **Tell the user explicitly** in your reply: who the author is, what was used or referenced, and the public GitHub repository (or canonical URL).
2. **Record it in [CREDITS.md](CREDITS.md)** in the same change: author, item/effect/skill name, public GitHub URL, license, and the files where it is used.
3. **Preserve author headers in skills**: Any skill stored in this repository must retain its original author name and upstream GitHub link in its `SKILL.md` (or header) as well as in [CREDITS.md](CREDITS.md).

## Architecture & Context Pointers

Consult the single source of truth for the plan you are editing instead of duplicating values:

- **Shared storyboard & LXV terminology** → [docs/storyboard-2026-12-31.md](docs/storyboard-2026-12-31.md) — read when editing scenes, pacing, or copy in either plan. Follow LXV terminology strictly: use「模块」(not「插件」),「闭麦」「静音」「离开语音频道」「服务器指纹」「自托管」.
- **Plan A (Remotion)** → [plans/plan-a-remotion/README.md](plans/plan-a-remotion/README.md)
  - Timeline, 120 BPM beat grid & FPS (`30` ↔ `60`, second-based math `frame / fps`) → [plans/plan-a-remotion/src/config/masterTimeline.ts](plans/plan-a-remotion/src/config/masterTimeline.ts)
  - LXV authentic WinUI 3 Mica UI tokens → [plans/plan-a-remotion/src/config/tokens.ts](plans/plan-a-remotion/src/config/tokens.ts)
  - Audio mix & procedural SFX → [plans/plan-a-remotion/src/promo/MasterAudio.tsx](plans/plan-a-remotion/src/promo/MasterAudio.tsx) and [plans/plan-a-remotion/scripts/generate-sfx.mjs](plans/plan-a-remotion/scripts/generate-sfx.mjs)
- **Plan B (Resonance · Python/ModernGL/Skia)** → [plans/plan-b-resonance/README.md](plans/plan-b-resonance/README.md) and [plans/plan-b-resonance/studio/README.md](plans/plan-b-resonance/studio/README.md)
  - GLSL engine, projection, particles & post-processing → [plans/plan-b-resonance/studio/engine.py](plans/plan-b-resonance/studio/engine.py)
  - Skia vector UI, avatars & module baking → [plans/plan-b-resonance/studio/art.py](plans/plan-b-resonance/studio/art.py)
  - Scene choreography (`t = sec - 0.45`) & 3D Earth → [plans/plan-b-resonance/studio/movie.py](plans/plan-b-resonance/studio/movie.py) and [plans/plan-b-resonance/studio/earth.py](plans/plan-b-resonance/studio/earth.py)
  - Beat envelope, stereo SFX mix & 4K60/1080p60 export → [plans/plan-b-resonance/studio/beats.py](plans/plan-b-resonance/studio/beats.py), [plans/plan-b-resonance/studio/sound.py](plans/plan-b-resonance/studio/sound.py), [plans/plan-b-resonance/studio/render.py](plans/plan-b-resonance/studio/render.py), [plans/plan-b-resonance/studio/export.ps1](plans/plan-b-resonance/studio/export.ps1)
- **Third-party attributions & skills registry** → [CREDITS.md](CREDITS.md) — read and update whenever introducing external effects, dependencies, inspirations, or skills.

## Local Dev Gotchas

- **Plan A on Windows PowerShell**: Run commands inside `plans/plan-a-remotion/`. If execution policy blocks `npm.ps1`, invoke `npm.cmd` (`npm.cmd install`, `npm.cmd run typecheck`, `npm.cmd run studio`, `npm.cmd run render:master`). Keep renders deterministic with Remotion's `random(seed)` instead of `Math.random()`.
- **Plan B on Windows**: Run scripts with working directory `plans/plan-b-resonance/studio/`. `engine.py` adds `../env` to `sys.path` for the local Windows wheel folder while GitHub clones install via `pip install -r ../requirements.txt`. Preview stills fast with `python render.py test 8.8 22 48.6 64.5 78.6 88.8` (writes ignored `studio/test.jpg`).

## Done Criteria

A task is complete only when every applicable check passes:

1. **Plan A touched**: `npm.cmd run typecheck` inside `plans/plan-a-remotion/` exits 0.
2. **Plan B touched**: `python -m py_compile` on modified `.py` files (and a `render.py test` smoke frame when visual logic changed) succeeds without errors.
3. **Clean git boundary**: `git status` shows zero video binaries, zero `env/` / `node_modules/` binaries, and zero unintended intermediate artifacts staged or exposed.
4. **Full attribution**: Every external skill, library, effect, motion technique, or independent design reference introduced or referenced is disclosed to the user and logged in [CREDITS.md](CREDITS.md) with author and public GitHub repository.
