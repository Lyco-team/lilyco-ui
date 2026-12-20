import { useState, type ReactNode } from "react";
import {
  Calendar as CalendarIcon,
  FolderTree,
  LayoutGrid,
  PieChart as PieIcon,
  Sheet,
  TrendingUp,
} from "lucide-react";
import { useI18n, useOptionalLilyco } from "../i18n/provider";

export type DataViewKind =
  | "line"
  | "pie"
  | "date"
  | "tree"
  | "treemap"
  | "excel";

export interface DataViewTab {
  id: DataViewKind;
  label?: string;
  content: ReactNode;
}

export interface DataViewSwitcherProps {
  views: readonly DataViewTab[];
  defaultView?: DataViewKind;
  mode?: "light" | "dark";
}

function viewIcon(id: DataViewKind) {
  switch (id) {
    case "line":
      return <TrendingUp size={15} aria-hidden />;
    case "pie":
      return <PieIcon size={15} aria-hidden />;
    case "date":
      return <CalendarIcon size={15} aria-hidden />;
    case "tree":
      return <FolderTree size={15} aria-hidden />;
    case "treemap":
      return <LayoutGrid size={15} aria-hidden />;
    case "excel":
      return <Sheet size={15} aria-hidden />;
  }
}

/** Accessible multi-view data switcher (Line / Pie / Date / Tree / Treemap / Excel). */
export function DataViewSwitcher({
  views,
  defaultView,
  mode,
}: DataViewSwitcherProps) {
  const { messages } = useI18n();
  const ctx = useOptionalLilyco();
  const [active, setActive] = useState<DataViewKind>(
    defaultView ?? views[0]?.id ?? "excel",
  );

  const labelFor = (tab: DataViewTab): string => {
    if (tab.label) return tab.label;
    switch (tab.id) {
      case "line":
        return messages.dataViz.lineView;
      case "pie":
        return messages.dataViz.pieView;
      case "date":
        return messages.dataViz.dateView;
      case "tree":
        return messages.dataViz.treeView;
      case "treemap":
        return messages.dataViz.treemapView;
      case "excel":
        return messages.dataViz.excelView;
    }
  };

  const current = views.find((v) => v.id === active) ?? views[0];

  return (
    <div className="ldv-switcher" data-mode={mode}>
      <div className="ldv-tabs" role="tablist">
        {views.map((tab) => {
          const selected = current?.id === tab.id;
          const label = labelFor(tab);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={selected ? "ldv-tab ldv-tab-active" : "ldv-tab"}
              onClick={() => {
                setActive(tab.id);
                ctx?.announce(label, "polite");
              }}
            >
              {viewIcon(tab.id)}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
      <div className="ldv-panel" role="tabpanel">
        {current?.content}
      </div>
    </div>
  );
}
