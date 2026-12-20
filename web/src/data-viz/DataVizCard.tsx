import type { ReactNode } from "react";
import { useI18n } from "../i18n/provider";

export interface DataKpiPill {
  label: string;
  value: string | number;
}

// Card container props DTO (>4 fields due to title/subtitle/KPIs/loading/empty/actions).
export interface DataVizCardProps {
  title: string;
  subtitle?: string;
  kpis?: readonly DataKpiPill[];
  actions?: ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyText?: string;
  mode?: "light" | "dark";
  children: ReactNode;
}

/** Shadcn/ui-styled high-contrast card shell for charts, trees, heatmaps, and grids. */
export function DataVizCard({
  title,
  subtitle,
  kpis,
  actions,
  loading = false,
  empty = false,
  emptyText,
  mode,
  children,
}: DataVizCardProps) {
  const { messages } = useI18n();
  return (
    <section className="ldv-card" data-mode={mode} aria-busy={loading || undefined}>
      <header className="ldv-card-head">
        <div className="ldv-card-titles">
          <h3 className="ldv-card-title">{title}</h3>
          {subtitle && <p className="ldv-card-sub">{subtitle}</p>}
        </div>
        {actions && <div className="ldv-card-actions">{actions}</div>}
      </header>
      {!!kpis?.length && (
        <div className="ldv-kpi-strip" role="list">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="ldv-kpi" role="listitem">
              <span className="ldv-kpi-label">{kpi.label}</span>
              <strong className="ldv-kpi-value">{kpi.value}</strong>
            </div>
          ))}
        </div>
      )}
      <div className="ldv-card-body">
        {loading ? (
          <div className="ldv-skeleton" role="status" aria-live="polite">
            <span className="lc-sr-only">{messages.dataViz.loading}</span>
          </div>
        ) : empty ? (
          <p className="ldv-empty">{emptyText ?? messages.dataViz.empty}</p>
        ) : (
          children
        )}
      </div>
    </section>
  );
}
