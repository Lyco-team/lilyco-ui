export interface EntitlementRow {
  label: string;
  values: string[];
}

export interface EntitlementColumn {
  id: string;
  label: string;
  accentClass?: string;
}

export interface EntitlementMatrixProps {
  featureHeader: string;
  columns: EntitlementColumn[];
  rows: EntitlementRow[];
}

/**
 * Responsive plan entitlements comparison matrix:
 * renders a clean table on desktop (md+) and zero-overflow stacked cards on mobile.
 */
export function EntitlementMatrix({
  featureHeader,
  columns,
  rows,
}: EntitlementMatrixProps) {
  return (
    <>
      <div className="hidden md:block overflow-hidden rounded-xl border bg-card">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
              <th className="py-3 px-4 font-medium">{featureHeader}</th>
              {columns.map((col) => (
                <th
                  key={col.id}
                  className={`py-3 px-4 font-semibold ${col.accentClass || "text-foreground"}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 text-xs font-medium text-muted-foreground">
                  {row.label}
                </td>
                {row.values.map((val, idx) => (
                  <td key={columns[idx]?.id ?? idx} className="py-3 px-4 text-xs font-medium">
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 gap-3 md:hidden">
        {rows.map((row) => (
          <div key={row.label} className="rounded-2xl border bg-card p-4 space-y-2.5">
            <div className="text-sm leading-5 font-semibold text-foreground">{row.label}</div>
            <div
              className="grid gap-2 text-xs leading-4"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(84px, 1fr))" }}
            >
              {columns.map((col, idx) => (
                <div key={col.id} className="rounded-xl bg-muted/60 p-2.5 min-w-0">
                  <div className={`mb-1 font-medium truncate ${col.accentClass || "text-muted-foreground"}`}>
                    {col.label}
                  </div>
                  <div className="font-semibold text-foreground break-words">{row.values[idx] ?? "-"}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
