import { useState } from "react";
import { Camera, Copy, Check, Sparkles } from "lucide-react";

interface Props {
  onRequireCloud: (reason: string) => void;
}

const FOCAL_LENGTHS = [24, 35, 50, 85] as const;
const ASPECTS = ["16:9", "9:16", "2.39:1"] as const;

export function PrevisDirectorView({ onRequireCloud }: Props) {
  const [yaw, setYaw] = useState(28);
  const [pitch, setPitch] = useState(-10);
  const [focal, setFocal] = useState<(typeof FOCAL_LENGTHS)[number]>(35);
  const [aspect, setAspect] = useState<(typeof ASPECTS)[number]>("16:9");
  const [progress, setProgress] = useState(35);
  const [copied, setCopied] = useState(false);

  const angleLabel = pitch < -6 ? "low-angle hero shot" : pitch > 8 ? "high-angle overhead" : "eye-level framing";
  const motionLabel = progress > 50 ? "smooth dolly-in push" : "controlled lateral orbit";
  const generatedPrompt = `${focal}mm cinema lens, ${aspect} framing, ${angleLabel} (${yaw}° azimuth), ${motionLabel}, dramatic obsidian rim lighting, crisp subject separation`;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid-layout">
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="panel-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Camera size={16} color="#f59e0b" />
              <strong>3D Camera Framing Viewport (Interactive Preview)</strong>
            </div>
            <span className="tag-pill">{aspect} · {focal}mm</span>
          </div>

          <div
            style={{
              height: 320,
              borderRadius: 12,
              background:
                "radial-gradient(circle at 50% 45%, rgba(124,92,255,0.22), rgba(5,5,10,0.96) 70%)",
              border: "1px solid var(--border-subtle)",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              perspective: 700,
            }}
          >
            {/* Interactive 3D perspective stage grid */}
            <div
              style={{
                width: 240,
                height: 240,
                border: "1px solid rgba(34, 211, 238, 0.35)",
                backgroundImage:
                  "linear-gradient(rgba(34,211,238,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.16) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
                transform: `rotateX(${62 + pitch * 0.6}deg) rotateZ(${yaw}deg) scale(${focal / 40})`,
                transition: "transform 0.12s ease-out",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #7c5cff, #22d3ee)",
                  boxShadow: "0 0 24px rgba(34,211,238,0.65)",
                }}
                title="Subject Stand-in"
              />
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 12,
                left: 12,
                fontSize: 11,
                color: "var(--text-secondary)",
              }}
            >
              Timeline Keyframe: {progress}% · Orbit {yaw}° · Pitch {pitch}°
            </div>
          </div>
        </div>

        <div className="panel-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <strong>Camera & Lens Controls</strong>

          <label style={{ fontSize: 12, color: "var(--text-secondary)" }}>
            Camera Azimuth ({yaw}°)
            <input
              type="range"
              min={-90}
              max={90}
              value={yaw}
              onChange={(e) => setYaw(Number(e.target.value))}
              style={{ width: "100%", marginTop: 6 }}
            />
          </label>

          <label style={{ fontSize: 12, color: "var(--text-secondary)" }}>
            Camera Pitch ({pitch}°)
            <input
              type="range"
              min={-30}
              max={30}
              value={pitch}
              onChange={(e) => setPitch(Number(e.target.value))}
              style={{ width: "100%", marginTop: 6 }}
            />
          </label>

          <label style={{ fontSize: 12, color: "var(--text-secondary)" }}>
            Shot Timeline Scrubber ({progress}%)
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              style={{ width: "100%", marginTop: 6 }}
            />
          </label>

          <div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 6 }}>Focal Length</div>
            <div style={{ display: "flex", gap: 8 }}>
              {FOCAL_LENGTHS.map((mm) => (
                <button
                  key={mm}
                  className={focal === mm ? "cta-button" : "btn-secondary"}
                  onClick={() => setFocal(mm)}
                >
                  {mm}mm
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 6 }}>Aspect Ratio</div>
            <div style={{ display: "flex", gap: 8 }}>
              {ASPECTS.map((ratio) => (
                <button
                  key={ratio}
                  className={aspect === ratio ? "cta-button" : "btn-secondary"}
                  onClick={() => setAspect(ratio)}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>Generated Cinematography Prompt</span>
              <button className="btn-secondary" onClick={copyPrompt}>
                {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="mono-box">{generatedPrompt}</div>
          </div>

          <button className="cta-button" onClick={() => onRequireCloud("Export 3D Previs to Cloud Video Generator")}>
            <Sparkles size={14} /> Send Framing to Cloud Generator
          </button>
        </div>
      </div>
    </div>
  );
}
