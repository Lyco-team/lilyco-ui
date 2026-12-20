import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Copy, Download, Search } from "lucide-react";
import { useI18n, useOptionalLilyco } from "../i18n/provider";
import { formatMessage } from "../i18n/translator";
import {
  computeColumnSummary,
  excelColumnLabel,
  filterGridRows,
  rowsToExcelCsv,
  rowsToTsv,
  sortGridRows,
  type CellValue,
  type ExcelColumn,
  type ExcelRow,
  type SortSpec,
} from "./layout";

// ExcelGrid props DTO (>4 fields due to columns, rows, editing callback, filename, and mode).
export interface ExcelGridProps {
  columns: readonly ExcelColumn[];
  rows: readonly ExcelRow[];
  onCellChange?: (rowId: string, columnKey: string, nextValue: string) => void;
  exportFilename?: string;
  showSummaryRow?: boolean;
  mode?: "light" | "dark";
}

function downloadBlob(content: string, filename: string) {
  if (typeof document === "undefined") return;
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Excel-style interactive data grid: A/B/C column letters, row indices,
 * multi-column sorting, live search, inline cell editing, SUM/AVG summary footer,
 * UTF-8 BOM CSV export (Excel-safe CJK + formula injection guard), and TSV copy.
 */
export function ExcelGrid({
  columns,
  rows,
  onCellChange,
  exportFilename = "lilyco-data.csv",
  showSummaryRow = true,
  mode,
}: ExcelGridProps) {
  const { messages } = useI18n();
  const ctx = useOptionalLilyco();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortSpec | null>(null);
  const [editing, setEditing] = useState<{ rowId: string; key: string } | null>(null);
  const [draft, setDraft] = useState("");
  const [statusNote, setStatusNote] = useState("");

  const processed = useMemo(() => {
    const filtered = filterGridRows(rows, columns, query);
    return sortGridRows(filtered, sort);
  }, [rows, columns, query, sort]);

  const summaries = useMemo(() => {
    if (!showSummaryRow) return new Map();
    const map = new Map<string, ReturnType<typeof computeColumnSummary>>();
    for (const col of columns) {
      if (!col.numeric) continue;
      map.set(
        col.key,
        computeColumnSummary(processed.map((r) => r.cells[col.key])),
      );
    }
    return map;
  }, [columns, processed, showSummaryRow]);

  function cycleSort(key: string) {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "desc" };
      if (prev.direction === "desc") return { key, direction: "asc" };
      return null;
    });
  }

  function startEdit(rowId: string, key: string, current: CellValue) {
    setEditing({ rowId, key });
    setDraft(current === null || current === undefined ? "" : String(current));
  }

  function commitEdit() {
    if (!editing) return;
    onCellChange?.(editing.rowId, editing.key, draft);
    setEditing(null);
  }

  function handleExportCsv() {
    const csv = rowsToExcelCsv(columns, processed);
    downloadBlob(csv, exportFilename);
    const note = formatMessage(messages.dataViz.exported, {
      count: processed.length,
    });
    setStatusNote(note);
    ctx?.announce(note, "polite");
  }

  async function handleCopyTsv() {
    const tsv = rowsToTsv(columns, processed);
    try {
      await navigator.clipboard.writeText(tsv);
      setStatusNote(messages.dataViz.copied);
      ctx?.announce(messages.dataViz.copied, "polite");
    } catch {
      /* restricted clipboard */
    }
  }

  return (
    <div className="ldv-excel" data-mode={mode}>
      <div className="ldv-toolbar">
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
        <div className="ldv-btn-group">
          <span className="ldv-count">
            {formatMessage(messages.dataViz.rowsCount, { count: processed.length })}
          </span>
          <button type="button" className="ldv-btn" onClick={handleCopyTsv}>
            <Copy size={14} aria-hidden />
            <span>{messages.dataViz.copyTsv}</span>
          </button>
          <button
            type="button"
            className="ldv-btn ldv-btn-primary"
            onClick={handleExportCsv}
          >
            <Download size={14} aria-hidden />
            <span>{messages.dataViz.exportCsv}</span>
          </button>
        </div>
      </div>

      {statusNote && (
        <p className="ldv-status" role="status" aria-live="polite">
          {statusNote}
        </p>
      )}

      <div className="ldv-table-scroll">
        <table className="ldv-grid-table" role="grid">
          <thead>
            <tr>
              <th className="ldv-row-num" scope="col">
                #
              </th>
              {columns.map((col, idx) => {
                const isSorted = sort?.key === col.key;
                const ariaSort = isSorted
                  ? sort.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : "none";
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSort}
                    className={col.align === "right" ? "ldv-num" : undefined}
                  >
                    <button
                      type="button"
                      className="ldv-sort-btn"
                      onClick={() => cycleSort(col.key)}
                    >
                      <span className="ldv-col-letter">{excelColumnLabel(idx)}</span>
                      <span>{col.label}</span>
                      {isSorted ? (
                        sort.direction === "asc" ? (
                          <ArrowUp size={13} aria-hidden />
                        ) : (
                          <ArrowDown size={13} aria-hidden />
                        )
                      ) : (
                        <ArrowUpDown size={13} aria-hidden />
                      )}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {!processed.length ? (
              <tr>
                <td colSpan={columns.length + 1} className="ldv-empty">
                  {messages.dataViz.empty}
                </td>
              </tr>
            ) : (
              processed.map((row, rIdx) => (
                <tr key={row.id}>
                  <td className="ldv-row-num">{rIdx + 1}</td>
                  {columns.map((col) => {
                    const val = row.cells[col.key];
                    const isEditing =
                      editing?.rowId === row.id && editing?.key === col.key;
                    const canEdit = Boolean(col.editable && onCellChange);
                    return (
                      <td
                        key={col.key}
                        className={col.align === "right" ? "ldv-num" : undefined}
                        onDoubleClick={() =>
                          canEdit && startEdit(row.id, col.key, val)
                        }
                      >
                        {isEditing ? (
                          <input
                            className="ldv-cell-input"
                            value={draft}
                            autoFocus
                            onChange={(e) => setDraft(e.target.value)}
                            onBlur={commitEdit}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitEdit();
                              if (e.key === "Escape") setEditing(null);
                            }}
                          />
                        ) : (
                          <span>{val === null || val === undefined ? "" : String(val)}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
          {showSummaryRow && processed.length > 0 && (
            <tfoot>
              <tr>
                <td className="ldv-row-num">Σ</td>
                {columns.map((col, idx) => {
                  const summary = summaries.get(col.key);
                  if (idx === 0 && !summary) {
                    return (
                      <td key={col.key} className="ldv-summary">
                        {messages.dataViz.summaryCount}: {processed.length}
                      </td>
                    );
                  }
                  if (!summary) return <td key={col.key} />;
                  return (
                    <td key={col.key} className="ldv-num ldv-summary">
                      {messages.dataViz.summarySum}:{" "}
                      {Number.isInteger(summary.sum)
                        ? summary.sum.toLocaleString()
                        : summary.sum.toFixed(2)}{" "}
                      · {messages.dataViz.summaryAvg}: {summary.avg.toFixed(1)}
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
