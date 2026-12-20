import { useMemo, useState } from "react";
import { useI18n } from "../i18n/provider";
import {
  computeTreemapLayout,
  type TreemapInputNode,
  type TreemapRect,
} from "./layout";

const PALETTE = [
  "#0f766e",
  "#2563eb",
  "#7c3aed",
  "#d97706",
  "#e11d48",
  "#0284c7",
  "#059669",
  "#9333ea",
];

// Treemap props DTO (>4 fields due to geometry, click callback, mode, and aria label).
export interface DataTreemapProps {
  nodes: readonly TreemapInputNode[];
  height?: number;
  onSelect?: (rect: TreemapRect) => void;
  mode?: "light" | "dark";
  ariaLabel?: string;
}

/** Interactive proportional Treemap with keyboard focus, hover percentages, and click drill-down. */
export function DataTreemap({
  nodes,
  height = 280,
  onSelect,
  mode,
  ariaLabel,
}: DataTreemapProps) {
  const { messages } = useI18n();
  const [activeId, setActiveId] = useState<string | null>(null);
  const rects = useMemo(
    () => computeTreemapLayout(nodes, 100, 100),
    [nodes],
  );

  if (!rects.length) {
    return <p className="ldv-empty">{messages.dataViz.empty}</p>;
  }

  return (
    <div
      className="ldv-treemap"
      data-mode={mode}
      style={{ height: `${height}px` }}
      role="list"
      aria-label={ariaLabel ?? messages.dataViz.treemapView}
    >
      {rects.map((rect, index) => {
        const pct = `${(rect.ratio * 100).toFixed(1)}%`;
        const bg = PALETTE[index % PALETTE.length]!;
        const isActive = activeId === rect.id;
        return (
          <button
            key={rect.id}
            type="button"
            role="listitem"
            className={isActive ? "ldv-treemap-cell ldv-treemap-active" : "ldv-treemap-cell"}
            style={{
              left: `${rect.x}%`,
              top: `${rect.y}%`,
              width: `${rect.w}%`,
              height: `${rect.h}%`,
              background: bg,
            }}
            onMouseEnter={() => setActiveId(rect.id)}
            onMouseLeave={() => setActiveId(null)}
            onFocus={() => setActiveId(rect.id)}
            onBlur={() => setActiveId(null)}
            onClick={() => onSelect?.(rect)}
            aria-label={`${rect.label}: ${rect.value} (${pct})`}
          >
            <span className="ldv-treemap-name">{rect.label}</span>
            <span className="ldv-treemap-meta">
              {rect.value} · {pct}
            </span>
          </button>
        );
      })}
    </div>
  );
}
