import { useState } from "react";
import { Clapperboard, Cpu, ExternalLink, Film, Network, Sparkles, X } from "lucide-react";
import { IDEASGLOW_CLOUD_URL } from "./data/sampleData";
import { InfiniteCanvasView } from "./components/InfiniteCanvasView";
import { DramaWorkspaceView } from "./components/DramaWorkspaceView";
import { PrevisDirectorView } from "./components/PrevisDirectorView";
import { LocalMediaLabView } from "./components/LocalMediaLabView";

type TabId = "canvas" | "drama" | "director" | "media";

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>("canvas");
  const [cloudModalReason, setCloudModalReason] = useState<string | null>(null);

  return (
    <div className="studio-shell">
      <header className="topbar">
        <div className="brand-group">
          <img src="/brand/logo.png" alt="IdeasGlow" className="brand-logo" />
          <span className="brand-title">IdeasGlow Studio</span>
          <span className="badge-preview">Open Frontend Preview</span>
        </div>

        <nav className="nav-tabs" aria-label="Workspace navigation">
          <button
            className={`nav-tab ${activeTab === "canvas" ? "active" : ""}`}
            onClick={() => setActiveTab("canvas")}
          >
            <Network size={15} />
            Infinite Canvas
          </button>
          <button
            className={`nav-tab ${activeTab === "drama" ? "active" : ""}`}
            onClick={() => setActiveTab("drama")}
          >
            <Film size={15} />
            Drama Workspace
          </button>
          <button
            className={`nav-tab ${activeTab === "director" ? "active" : ""}`}
            onClick={() => setActiveTab("director")}
          >
            <Clapperboard size={15} />
            3D Previs Director
          </button>
          <button
            className={`nav-tab ${activeTab === "media" ? "active" : ""}`}
            onClick={() => setActiveTab("media")}
          >
            <Cpu size={15} />
            Local Media Lab
          </button>
        </nav>

        <a
          href={IDEASGLOW_CLOUD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button"
        >
          <Sparkles size={14} />
          Try Full Cloud Platform
          <ExternalLink size={13} />
        </a>
      </header>

      <main className="workspace-body">
        {activeTab === "canvas" && (
          <InfiniteCanvasView onRequireCloud={(reason) => setCloudModalReason(reason)} />
        )}
        {activeTab === "drama" && (
          <DramaWorkspaceView
            onOpenCanvas={() => setActiveTab("canvas")}
            onRequireCloud={(reason) => setCloudModalReason(reason)}
          />
        )}
        {activeTab === "director" && (
          <PrevisDirectorView onRequireCloud={(reason) => setCloudModalReason(reason)} />
        )}
        {activeTab === "media" && (
          <LocalMediaLabView onRequireCloud={(reason) => setCloudModalReason(reason)} />
        )}
      </main>

      {cloudModalReason && (
        <div className="modal-backdrop" onClick={() => setCloudModalReason(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>Cloud Backend Required</span>
              <button className="btn-secondary" onClick={() => setCloudModalReason(null)} aria-label="Close">
                <X size={14} />
              </button>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 16 }}>
              <strong style={{ color: "var(--text-primary)" }}>{cloudModalReason}</strong> requires a connected
              AI generation backend and cloud storage. This open-source repository runs completely offline with
              synthetic sample data.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn-secondary" onClick={() => setCloudModalReason(null)}>
                Continue Local Preview
              </button>
              <a
                href={IDEASGLOW_CLOUD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button"
              >
                Open IdeasGlow.ai
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
