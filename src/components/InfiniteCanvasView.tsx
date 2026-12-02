import { useRef, useState } from "react";
import { Plus, RotateCcw, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import { INITIAL_EDGES, INITIAL_NODES, type NodeKind, type StudioNode } from "../data/sampleData";

const KIND_ACCENT: Record<NodeKind, string> = {
  script: "#a78bfa",
  character: "#22d3ee",
  director3d: "#f59e0b",
  video: "#34d399",
  audio: "#f472b6",
};

interface Props {
  onRequireCloud: (reason: string) => void;
}

export function InfiniteCanvasView({ onRequireCloud }: Props) {
  const [nodes, setNodes] = useState<StudioNode[]>(INITIAL_NODES);
  const [zoom, setZoom] = useState(1);
  const dragRef = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent, node: StudioNode) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: node.x,
      origY: node.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const { id, startX, startY, origX, origY } = dragRef.current;
    const dx = (e.clientX - startX) / zoom;
    const dy = (e.clientY - startY) / zoom;
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x: Math.round(origX + dx), y: Math.round(origY + dy) } : n)));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const addDemoNode = () => {
    const idx = nodes.length + 1;
    setNodes((prev) => [
      ...prev,
      {
        id: `n-custom-${idx}`,
        kind: "video",
        title: `Shot Node #${idx}`,
        subtitle: "Draft Node",
        summary: "Drag to reposition. Connect a backend to run live image or video generation.",
        badge: "Local Draft",
        x: 240 + (idx % 4) * 50,
        y: 120 + (idx % 3) * 60,
      },
    ]);
  };

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="canvas-viewport" onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
      <div className="canvas-toolbar">
        <button className="btn-secondary" onClick={addDemoNode}>
          <Plus size={14} /> Add Node
        </button>
        <button className="btn-secondary" onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}>
          <ZoomIn size={14} />
        </button>
        <span style={{ fontSize: 12, color: "var(--text-secondary)", minWidth: 42, textAlign: "center" }}>
          {Math.round(zoom * 100)}%
        </span>
        <button className="btn-secondary" onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}>
          <ZoomOut size={14} />
        </button>
        <button
          className="btn-secondary"
          onClick={() => {
            setNodes(INITIAL_NODES);
            setZoom(1);
          }}
        >
          <RotateCcw size={14} /> Reset
        </button>
        <button className="cta-button" onClick={() => onRequireCloud("Cloud AI Video Generation")}>
          <Sparkles size={13} /> Run Graph
        </button>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          {INITIAL_EDGES.map((edge) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const x1 = a.x + 248;
            const y1 = a.y + 64;
            const x2 = b.x;
            const y2 = b.y + 64;
            const cx = (x1 + x2) / 2;
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke="rgba(124, 92, 255, 0.55)"
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className="canvas-node"
            style={{ left: node.x, top: node.y, borderTop: `3px solid ${KIND_ACCENT[node.kind]}` }}
            onPointerDown={(e) => handlePointerDown(e, node)}
          >
            <div className="canvas-node-header">
              <span>{node.title}</span>
              <span className="tag-pill">{node.badge}</span>
            </div>
            <div className="canvas-node-body">
              <div style={{ fontSize: 11, color: KIND_ACCENT[node.kind], marginBottom: 6 }}>{node.subtitle}</div>
              <div>{node.summary}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
