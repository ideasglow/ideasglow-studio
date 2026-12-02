import { Cpu, Layers, ScanFace, Scissors } from "lucide-react";

interface Props {
  onRequireCloud: (reason: string) => void;
}

const MODULES = [
  {
    icon: Scissors,
    color: "#34d399",
    title: "Client-Side FFmpeg Assembly",
    pkg: "@ffmpeg/ffmpeg (WASM + Web Worker)",
    desc: "Concatenate generated video clips, mux audio tracks, and encode 3D previs PNG sequences directly in the browser without uploading raw footage.",
  },
  {
    icon: ScanFace,
    color: "#22d3ee",
    title: "Face-Box Detection Worker",
    pkg: "@mediapipe/tasks-vision (WASM)",
    desc: "Zero-copy ImageBitmap transfer to a dedicated Web Worker for automatic character reference cropping and identity consistency anchors.",
  },
  {
    icon: Layers,
    color: "#a78bfa",
    title: "Video Depth Estimation Worker",
    pkg: "@huggingface/transformers (ONNX q8)",
    desc: "Self-hosted quantized depth estimation with cross-frame exponential smoothing to produce flicker-free depth control maps locally.",
  },
];

export function LocalMediaLabView({ onRequireCloud }: Props) {
  return (
    <div className="grid-layout">
      <div className="panel-card">
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <Cpu size={18} color="#22d3ee" />
          <h2 style={{ fontSize: 19 }}>Browser-Side Local Media Runtime</h2>
        </div>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
          Offload video concatenation, face detection, and depth-map generation to user devices via WebAssembly &
          Web Workers — keeping cloud GPU spend focused strictly on generative AI synthesis.
        </p>
      </div>

      <div className="grid-3">
        {MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.title} className="panel-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Icon size={18} color={m.color} />
                <strong>{m.title}</strong>
              </div>
              <span className="tag-pill" style={{ width: "fit-content" }}>{m.pkg}</span>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.55, flex: 1 }}>{m.desc}</p>
              <button className="btn-secondary" onClick={() => onRequireCloud(`${m.title} with Cloud Assets`)}>
                Try with Hosted Pipeline
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
