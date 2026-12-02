import { ArrowRight, Film, Plus, Users } from "lucide-react";
import { SAMPLE_CHARACTERS, SAMPLE_SHOTS } from "../data/sampleData";

interface Props {
  onOpenCanvas: () => void;
  onRequireCloud: (reason: string) => void;
}

export function DramaWorkspaceView({ onOpenCanvas, onRequireCloud }: Props) {
  return (
    <div className="grid-layout">
      <div className="panel-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <span className="badge-preview">Sample Project · 9:16 Short Drama</span>
          <h2 style={{ fontSize: 20, marginTop: 8 }}>Neon Horizon — Episode 01</h2>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>
            Synthetic demo project showing series bible, character anchors, and storyboard-to-canvas handoff.
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary" onClick={onOpenCanvas}>
            Open Linked Canvas <ArrowRight size={14} />
          </button>
          <button className="cta-button" onClick={() => onRequireCloud("Create Cloud Drama Project")}>
            <Plus size={14} /> New Project
          </button>
        </div>
      </div>

      <div className="grid-2">
        {SAMPLE_CHARACTERS.map((char) => (
          <div key={char.name} className="panel-card">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <Users size={15} color="#22d3ee" />
              <strong>{char.name}</strong>
              <span className="tag-pill">{char.role}</span>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.55 }}>{char.traits}</p>
          </div>
        ))}
      </div>

      <div className="panel-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Film size={16} color="#a78bfa" />
            <strong>Structured Storyboard Table</strong>
          </div>
          <button className="btn-secondary" onClick={() => onRequireCloud("Batch Render Storyboard Shots")}>
            Batch Render Episode
          </button>
        </div>
        <table className="shot-table">
          <thead>
            <tr>
              <th>Shot</th>
              <th>Framing</th>
              <th>Camera Move</th>
              <th>Duration</th>
              <th>Visual Prompt</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_SHOTS.map((shot) => (
              <tr key={shot.id}>
                <td><strong>{shot.shotNo}</strong></td>
                <td>{shot.framing}</td>
                <td>{shot.cameraMove}</td>
                <td>{shot.duration}</td>
                <td style={{ color: "var(--text-secondary)" }}>{shot.prompt}</td>
                <td><span className="tag-pill">{shot.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
