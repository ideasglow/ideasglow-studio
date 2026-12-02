export const IDEASGLOW_CLOUD_URL =
  "https://ideasglow.ai?utm_source=github&utm_medium=studio_preview&utm_campaign=open_frontend";

export type NodeKind = "script" | "character" | "director3d" | "video" | "audio";

export interface StudioNode {
  id: string;
  kind: NodeKind;
  title: string;
  subtitle: string;
  summary: string;
  badge: string;
  x: number;
  y: number;
}

export interface StudioEdge {
  from: string;
  to: string;
}

export const INITIAL_NODES: StudioNode[] = [
  {
    id: "n-script",
    kind: "script",
    title: "EP01 · Opening Beat",
    subtitle: "Script Node",
    summary: "Rain-slicked rooftop at midnight. Protagonist spots a glowing signal beacon across the skyline.",
    badge: "9:16 Drama",
    x: 60,
    y: 120,
  },
  {
    id: "n-char",
    kind: "character",
    title: "Lin · Lead Character",
    subtitle: "Character Anchor",
    summary: "Face-box anchor ready for consistent identity transfer across shots. Wardrobe: matte obsidian trench.",
    badge: "Face Lock",
    x: 60,
    y: 340,
  },
  {
    id: "n-3d",
    kind: "director3d",
    title: "3D Previs · Shot 01",
    subtitle: "3D Director Node",
    summary: "35mm low-angle dolly-in from 4.2m to 1.8m. Subject positioned on right rule-of-thirds vertical.",
    badge: "35mm Dolly-In",
    x: 410,
    y: 210,
  },
  {
    id: "n-video",
    kind: "video",
    title: "Cinema Video Render",
    subtitle: "AI Video Node",
    summary: "5s · 1080p · First-frame conditioned by 3D Previs + Character Anchor.",
    badge: "Cloud Render",
    x: 760,
    y: 180,
  },
  {
    id: "n-audio",
    kind: "audio",
    title: "Ambient Rain & Score",
    subtitle: "Audio Track",
    summary: "48kHz stereo ambience ready for client-side FFmpeg muxing.",
    badge: "Local Mux",
    x: 760,
    y: 390,
  },
];

export const INITIAL_EDGES: StudioEdge[] = [
  { from: "n-script", to: "n-3d" },
  { from: "n-char", to: "n-3d" },
  { from: "n-3d", to: "n-video" },
  { from: "n-video", to: "n-audio" },
];

export interface StoryboardShot {
  id: string;
  shotNo: string;
  framing: string;
  cameraMove: string;
  duration: string;
  prompt: string;
  status: "Previs Ready" | "Draft";
}

export const SAMPLE_SHOTS: StoryboardShot[] = [
  {
    id: "s1",
    shotNo: "SH-01",
    framing: "Wide Establishing · 24mm",
    cameraMove: "Slow Crane Down",
    duration: "4.0s",
    prompt: "Neon rain over dark skyline, wet rooftop reflections, cinematic volumetric haze",
    status: "Previs Ready",
  },
  {
    id: "s2",
    shotNo: "SH-02",
    framing: "Medium Close-Up · 50mm",
    cameraMove: "Dolly-In",
    duration: "5.0s",
    prompt: "Lead character turns toward cyan beacon light, sharp rim lighting, shallow depth of field",
    status: "Previs Ready",
  },
  {
    id: "s3",
    shotNo: "SH-03",
    framing: "Over-the-Shoulder · 35mm",
    cameraMove: "Handheld Orbit",
    duration: "4.5s",
    prompt: "Holographic signal pulses above the distant tower, rain streaks illuminated in foreground",
    status: "Draft",
  },
];

export const SAMPLE_CHARACTERS = [
  {
    name: "Lin (Protagonist)",
    role: "Lead · Investigative Architect",
    traits: "Dark trench coat, silver-rimmed glasses, cool cyan rim light",
  },
  {
    name: "Kael (Mentor)",
    role: "Supporting · Signal Engineer",
    traits: "Weathered leather jacket, warm amber practical light, calm posture",
  },
];
