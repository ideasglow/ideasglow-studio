# Curated AI Video Agent Skills & Ecosystem Directory

A curated map of **IdeasGlow's built-in skills** alongside notable **open-source AI video skills, prompt frameworks, and programmatic video toolkits** across GitHub.

---

## 1. Built-In Skills in This Repository (`skills/`)

Drop any folder from `skills/` into your coding agent's skills directory (`.agents/skills/`, `.claude/skills/`, or Cursor rules) to use immediately:

| Skill | Category | What It Does |
| :--- | :--- | :--- |
| [`short-drama-script-to-storyboard`](../skills/short-drama-script-to-storyboard/SKILL.md) | Storyboarding | Turns raw ideas/scripts into 9:16 or 16:9 shot tables with 3s hooks & 180° continuity |
| [`cinematic-video-prompt-engineer`](../skills/cinematic-video-prompt-engineer/SKILL.md) | Prompting | 5-stage cinematography prompt builder for Seedance, Veo, Kling, Sora, and Wan |
| [`character-consistency-bible`](../skills/character-consistency-bible/SKILL.md) | Consistency | Generates locked character anchor tokens, wardrobe specs, and 3-view turnaround prompts |
| [`3d-previs-camera-director`](../skills/3d-previs-camera-director/SKILL.md) | 3D Previs | Plans 3D camera blocking, lens choice (24–85mm), and motion trajectories |
| [`ffmpeg-local-video-assembly`](../skills/ffmpeg-local-video-assembly/SKILL.md) | Local Post | Safe Probe → Normalize → Concat → Verify FFmpeg pipeline for clips & PNG sequences |
| [`commercial-product-video-director`](../skills/commercial-product-video-director/SKILL.md) | Commercial | 30s enterprise product video pacing, macro hero shots, and post-composite guardrails |

---

## 2. Notable Open-Source AI Video Skills & Toolkits on GitHub

> The projects below are maintained by their respective open-source authors. Links are provided for community discovery and ecosystem interoperability.

### Short Drama & Cinematic Prompting
- **`jnMetaCode/ai-shortfilm-prompts`** — 5-stage cinematic prompt skill tailored for AI short films across Sora, Kling, Veo, and Seedance.
- **`UnderleveledBuilder/awesome-short-drama-skills`** — Curated agent skills covering micro-drama script adaptation, visual style locks, and storyboarding.
- **`zenstory-ai/drama-skills`** — Open-source short drama workflow skills for script decomposition and character continuity.
- **`Emily2040/seedance-2.0`** — Prompt-engineering and agent operating workflows tailored for Seedance video generation.
- **`rea-video/rea-video`** — Reverse-engineers reference videos shot-by-shot into structured `VIDEO.md` remaking specs.

### Programmatic Video & Motion Graphics
- **`remotion-dev/skills`** — Official Remotion agent skills for writing, previewing, and headless-rendering React-based programmatic videos.
- **`vargHQ/awesome-ai-video-agents`** — Community directory of agentic video production pipelines combining voice, avatars, B-roll, and compositing.

### Local FFmpeg & Post-Production
- **`kajisho5/ffmpeg-skill`** — Structured FFmpeg/FFprobe agent toolkit covering lossless cuts, silence removal, captions, and color normalization.

---

## Contributing a Skill

Want to add an open-source AI video skill or workflow to this directory? Open a Pull Request following [CONTRIBUTING.md](../CONTRIBUTING.md).
