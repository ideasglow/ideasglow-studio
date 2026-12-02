<p align="center">
  <img src="public/brand/logo.png" width="84" alt="IdeasGlow Studio Logo" />
</p>

<h1 align="center">IdeasGlow Studio</h1>

<p align="center">
  <strong>Open-source creative frontend for AI video generation, short-drama production, infinite node canvas, and 3D previs direction.</strong>
</p>

<p align="center">
  <a href="https://ideasglow.ai?utm_source=github&utm_medium=readme&utm_campaign=studio_oss"><strong>🚀 Try IdeasGlow Online</strong></a> ·
  <a href="#ai-video-agent-skills-collection">⚡ AI Video Skills</a> ·
  <a href="#community">💬 Community</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="docs/architecture.md">Architecture & API</a> ·
  <a href="README.zh-CN.md">简体中文</a>
</p>

---

## Community

Join the **IdeasGlow** creator and developer community to share workflows, request features, and get updates:

- **Discord**: [discord.gg/wHpFg62zy](https://discord.gg/wHpFg62zy)
- **Telegram**: [t.me/IdeasGlow](https://t.me/IdeasGlow)
- **WhatsApp**: [Join WhatsApp Group](https://chat.whatsapp.com/INTUsjMFxW8EojKo6CNANd?mode=gi_t)

---

## Overview

**IdeasGlow Studio** is a modular React + TypeScript frontend preview for modern AI filmmaking and commercial video teams. It brings together four core creative workflows in a single cinema-dark workspace:

- **Infinite Node Canvas** — Connect script beats, character reference cards, keyframe images, video generation nodes, and audio tracks on a zoomable visual graph.
- **Short-Drama & Project Workspace** — Organize series bibles, character consistency profiles, episode scripts, and structured storyboard tables.
- **3D Previs Director** — Frame camera angles, focal lengths (24mm–85mm), aspect ratios (16:9 / 9:16 / 2.39:1), and camera paths to output structured cinematography prompts.
- **Browser-Side Local Media Architecture** — Designed for client-side WebAssembly video assembly (FFmpeg), face-box detection (MediaPipe), and depth-map estimation (ONNX WASM).

> **Note on this open-source preview:** This repository contains the standalone frontend workspace running on synthetic local sample data. Cloud AI video rendering, multi-model routing, team storage, and enterprise billing live on the hosted platform at **[ideasglow.ai](https://ideasglow.ai?utm_source=github&utm_medium=readme&utm_campaign=studio_oss)**.

---

## AI Video Agent Skills Collection

This repository ships **6 ready-to-use `SKILL.md` agent skills** (compatible with Claude Code, Codex, Cursor, and Antigravity) plus a **[Curated Open-Source AI Video Skills Directory](docs/awesome-ai-video-skills.md)**:

| Built-In Skill (`skills/`) | What It Solves |
| :--- | :--- |
| [`short-drama-script-to-storyboard`](skills/short-drama-script-to-storyboard/SKILL.md) | Script-to-storyboard breakdown with 0–3s hooks & 180° continuity rules |
| [`cinematic-video-prompt-engineer`](skills/cinematic-video-prompt-engineer/SKILL.md) | 5-stage cinematography prompt builder for Seedance, Veo, Kling, Sora & Wan |
| [`character-consistency-bible`](skills/character-consistency-bible/SKILL.md) | Character anchor tokens, wardrobe specs & 3-view turnaround prompts |
| [`3d-previs-camera-director`](skills/3d-previs-camera-director/SKILL.md) | 3D camera blocking, lens selection (24–85mm) & motion path prompts |
| [`ffmpeg-local-video-assembly`](skills/ffmpeg-local-video-assembly/SKILL.md) | Safe Probe → Normalize → Concat → Verify FFmpeg local post pipeline |
| [`commercial-product-video-director`](skills/commercial-product-video-director/SKILL.md) | 30s enterprise product video pacing & hero macro shot templates |

👉 Browse the full ecosystem map (including Remotion, FFmpeg, Seedance & Short Drama community skills): **[docs/awesome-ai-video-skills.md](docs/awesome-ai-video-skills.md)**

---

## Hosted Platform vs. Open Frontend Preview

| Capability | Open Frontend Preview (This Repo) | IdeasGlow Hosted Platform ([ideasglow.ai](https://ideasglow.ai?utm_source=github&utm_medium=readme&utm_campaign=studio_oss)) |
| :--- | :---: | :---: |
| Infinite Canvas UI & Node Graph | ✅ Included (Local Sample Data) | ✅ Full Cloud Sync & Collaboration |
| Short-Drama & Storyboard Workspace | ✅ Included (Local Sample Data) | ✅ Multi-Episode & Character Bible |
| 3D Previs Framing & Prompt Builder | ✅ Included | ✅ Full 3D Export & Video Previs |
| Multi-Model AI Video & Image Generation | ❌ Bring Your Own Backend | ✅ Built-in Cinema Models & Enterprise SLA |
| Cloud Asset Library & Team Permissions | ❌ Bring Your Own Backend | ✅ Included |

---

## Quick Start

Requires **Node.js 20+** (or **Bun 1.2+**). No account or API key is required to explore the interface locally:

```bash
git clone https://github.com/ideasglow/ideasglow-studio.git
cd ideasglow-studio
npm install
npm run dev
```

Open **http://127.0.0.1:5173** in your browser.

Build and verify the sanitized public bundle:

```bash
npm run audit:public
npm run build
npm run preview
```

---

## Project Structure

```text
src/
 ├── components/
 │    ├── InfiniteCanvasView.tsx   # Interactive node graph & connections
 │    ├── DramaWorkspaceView.tsx   # Project, character bible & storyboard table
 │    ├── PrevisDirectorView.tsx   # Interactive 3D framing & camera prompt studio
 │    └── LocalMediaLabView.tsx    # Browser-side WASM media capability specs
 ├── data/
 │    └── sampleData.ts            # Synthetic offline demo fixtures
 ├── App.tsx                       # Main shell & cloud CTA modal
 └── styles.css                    # Obsidian Cinema design system
docs/
 └── architecture.md               # Backend API contract & local WASM guide
scripts/
 └── audit-public.mjs              # Pre-publish security & sanitization check
```

---

## Connect Your Own Backend

See [docs/architecture.md](docs/architecture.md) for the REST/SSE contract covering projects, canvas snapshots, presigned media uploads, and asynchronous AI generation tasks. Keep all provider API keys strictly on your server.

## License

Released under the [MIT License](LICENSE).
