import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, ExternalLink, Search } from "lucide-react";
import { useI18n } from "../i18n/provider";
import type { DataTreeNode } from "./layout";

// TreeView props DTO (>4 fields due to nodes, initial expansion, filter, selection callback, mode).
export interface DataTreeViewProps {
  nodes: readonly DataTreeNode[];
  defaultExpandAll?: boolean;
  searchable?: boolean;
  onSelect?: (node: DataTreeNode) => void;
  mode?: "light" | "dark";
  ariaLabel?: string;
}

function collectBranchIds(nodes: readonly DataTreeNode[]): string[] {
  const ids: string[] = [];
  for (const node of nodes) {
    if (node.children?.length) {
      ids.push(node.id);
      ids.push(...collectBranchIds(node.children));
    }
  }
  return ids;
}

function filterTree(
  nodes: readonly DataTreeNode[],
  needle: string,
): DataTreeNode[] {
  if (!needle) return [...nodes];
  const out: DataTreeNode[] = [];
  for (const node of nodes) {
    const childHits = node.children ? filterTree(node.children, needle) : [];
    const selfHit =
      node.label.toLowerCase().includes(needle) ||
      (node.badge && node.badge.toLowerCase().includes(needle));
    if (selfHit || childHits.length) {
      out.push({
        ...node,
        children: childHits.length ? childHits : node.children,
      });
    }
  }
  return out;
}

/** Accessible WAI-ARIA hierarchical tree view with keyboard expand/collapse and live search. */
export function DataTreeView({
  nodes,
  defaultExpandAll = true,
  searchable = true,
  onSelect,
  mode,
  ariaLabel,
}: DataTreeViewProps) {
  const { messages } = useI18n();
  const [query, setQuery] = useState("");
  const allBranches = useMemo(() => collectBranchIds(nodes), [nodes]);
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(defaultExpandAll ? allBranches : []),
  );

  const visible = useMemo(
    () => filterTree(nodes, query.trim().toLowerCase()),
    [nodes, query],
  );

  function toggle(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function renderNodes(list: readonly DataTreeNode[], level: number) {
    return (
      <ul role={level === 1 ? "tree" : "group"} aria-label={level === 1 ? (ariaLabel ?? messages.dataViz.treeView) : undefined} className="ldv-tree-list">
        {list.map((node) => {
          const hasChildren = Boolean(node.children?.length);
          const isOpen = query.trim().length > 0 || expanded.has(node.id);
          return (
            <li
              key={node.id}
              role="treeitem"
              aria-expanded={hasChildren ? isOpen : undefined}
              aria-level={level}
              className="ldv-tree-item"
            >
              <div
                className="ldv-tree-row"
                style={{ paddingLeft: `${(level - 1) * 18 + 8}px` }}
              >
                {hasChildren ? (
                  <button
                    type="button"
                    className="ldv-tree-toggle"
                    aria-label={node.label}
                    onClick={() => toggle(node.id)}
                  >
                    {isOpen ? (
                      <ChevronDown size={15} aria-hidden />
                    ) : (
                      <ChevronRight size={15} aria-hidden />
                    )}
                  </button>
                ) : (
                  <span className="ldv-tree-spacer" aria-hidden="true" />
                )}
                <button
                  type="button"
                  className="ldv-tree-label"
                  onClick={() => (hasChildren ? toggle(node.id) : onSelect?.(node))}
                >
                  <span>{node.label}</span>
                  {node.badge && <span className="ldv-pill">{node.badge}</span>}
                </button>
                {node.value !== undefined && (
                  <span className="ldv-tree-val">{node.value}</span>
                )}
                {node.href && (
                  <a
                    href={node.href}
                    target="_blank"
                    rel="noreferrer"
                    className="ldv-tree-link"
                    aria-label={node.label}
                  >
                    <ExternalLink size={14} aria-hidden />
                  </a>
                )}
              </div>
              {hasChildren && isOpen && node.children && renderNodes(node.children, level + 1)}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="ldv-tree" data-mode={mode}>
      <div className="ldv-toolbar">
        {searchable && (
          <label className="ldv-search">
            <Search size={15} aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={messages.dataViz.filterPlaceholder}
              aria-label={messages.dataViz.filterPlaceholder}
            />
          </label>
        )}
        <div className="ldv-btn-group">
          <button
            type="button"
            className="ldv-btn"
            onClick={() => setExpanded(new Set(allBranches))}
          >
            {messages.dataViz.expandAll}
          </button>
          <button
            type="button"
            className="ldv-btn"
            onClick={() => setExpanded(new Set())}
          >
            {messages.dataViz.collapseAll}
          </button>
        </div>
      </div>
      {!visible.length ? (
        <p className="ldv-empty">{messages.dataViz.empty}</p>
      ) : (
        renderNodes(visible, 1)
      )}
    </div>
  );
}
