export interface TreemapInputNode {
  id: string;
  label: string;
  value: number;
  group?: string;
}

// Computed layout rect DTO (>4 fields due to x/y/w/h geometry + label/ratio metadata).
export interface TreemapRect {
  id: string;
  label: string;
  value: number;
  ratio: number;
  group?: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DataTreeNode {
  id: string;
  label: string;
  value?: string | number;
  badge?: string;
  href?: string;
  children?: readonly DataTreeNode[];
}

export type CellValue = string | number | boolean | null | undefined;

// Excel column definition DTO (>4 fields for key, label, alignment, editability, numeric flag).
export interface ExcelColumn {
  key: string;
  label: string;
  numeric?: boolean;
  editable?: boolean;
  align?: "left" | "center" | "right";
}

export interface ExcelRow {
  id: string;
  cells: Record<string, CellValue>;
}

export interface SortSpec {
  key: string;
  direction: "asc" | "desc";
}

// Numeric column summary DTO (>4 fields: count, sum, avg, min, max).
export interface ColumnSummary {
  count: number;
  sum: number;
  avg: number;
  min: number;
  max: number;
}

/** Convert 0-based column index to Excel column letters (`0 -> "A"`, `26 -> "AA"`). */
export function excelColumnLabel(index: number): string {
  let n = Math.max(0, Math.floor(index));
  let out = "";
  do {
    out = String.fromCharCode(65 + (n % 26)) + out;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return out;
}

/**
 * Compute deterministic slice-and-dice proportional Treemap rectangles in `[0..width] x [0..height]`.
 * Zero or negative values are safely filtered out.
 */
export function computeTreemapLayout(
  nodes: readonly TreemapInputNode[],
  width: number,
  height: number,
): TreemapRect[] {
  if (width <= 0 || height <= 0) return [];
  const valid = nodes
    .filter((n) => Number.isFinite(n.value) && n.value > 0)
    .sort((a, b) => b.value - a.value);
  const total = valid.reduce((acc, n) => acc + n.value, 0);
  if (!valid.length || total <= 0) return [];

  const result: TreemapRect[] = [];
  let rx = 0;
  let ry = 0;
  let rw = width;
  let rh = height;
  let remaining = total;

  for (let i = 0; i < valid.length; i++) {
    const node = valid[i]!;
    const share = remaining > 0 ? node.value / remaining : 0;
    const isLast = i === valid.length - 1;
    if (rw >= rh) {
      const w = isLast ? rw : rw * share;
      result.push({
        id: node.id,
        label: node.label,
        value: node.value,
        ratio: node.value / total,
        group: node.group,
        x: rx,
        y: ry,
        w,
        h: rh,
      });
      rx += w;
      rw = Math.max(0, rw - w);
    } else {
      const h = isLast ? rh : rh * share;
      result.push({
        id: node.id,
        label: node.label,
        value: node.value,
        ratio: node.value / total,
        group: node.group,
        x: rx,
        y: ry,
        w: rw,
        h,
      });
      ry += h;
      rh = Math.max(0, rh - h);
    }
    remaining -= node.value;
  }
  return result;
}

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

/** Neutralize spreadsheet formula injection and escape RFC-4180 CSV cells. */
export function escapeExcelCsvCell(value: CellValue): string {
  if (value === null || value === undefined) return "";
  let text = String(value);
  if (typeof value === "string" && FORMULA_PREFIX.test(text)) {
    text = `'${text}`;
  }
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/** Serialize columns and rows into UTF-8 BOM CSV that Microsoft Excel opens cleanly with CJK text. */
export function rowsToExcelCsv(
  columns: readonly ExcelColumn[],
  rows: readonly ExcelRow[],
): string {
  const header = columns.map((c) => escapeExcelCsvCell(c.label)).join(",");
  const body = rows.map((row) =>
    columns.map((c) => escapeExcelCsvCell(row.cells[c.key])).join(","),
  );
  return `\uFEFF${[header, ...body].join("\r\n")}\r\n`;
}

/** Serialize columns and rows into clean TSV for direct paste into Excel / Google Sheets. */
export function rowsToTsv(
  columns: readonly ExcelColumn[],
  rows: readonly ExcelRow[],
): string {
  const clean = (v: CellValue) =>
    v === null || v === undefined
      ? ""
      : String(v).replace(/[\t\r\n]+/g, " ");
  const header = columns.map((c) => clean(c.label)).join("\t");
  const body = rows.map((row) =>
    columns.map((c) => clean(row.cells[c.key])).join("\t"),
  );
  return [header, ...body].join("\n");
}

export function computeColumnSummary(values: readonly CellValue[]): ColumnSummary | null {
  let count = 0;
  let sum = 0;
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (const val of values) {
    const num =
      typeof val === "number"
        ? val
        : typeof val === "string" && val.trim() !== ""
          ? Number(val)
          : Number.NaN;
    if (!Number.isFinite(num)) continue;
    count += 1;
    sum += num;
    if (num < min) min = num;
    if (num > max) max = num;
  }
  if (count === 0) return null;
  return { count, sum, avg: sum / count, min, max };
}

export function filterGridRows(
  rows: readonly ExcelRow[],
  columns: readonly ExcelColumn[],
  query: string,
): ExcelRow[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...rows];
  return rows.filter((row) =>
    columns.some((col) => {
      const val = row.cells[col.key];
      return val !== null && val !== undefined && String(val).toLowerCase().includes(needle);
    }),
  );
}

export function sortGridRows(
  rows: readonly ExcelRow[],
  sort: SortSpec | null,
): ExcelRow[] {
  if (!sort) return [...rows];
  const dir = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const av = a.cells[sort.key];
    const bv = b.cells[sort.key];
    const an = typeof av === "number" ? av : Number(av);
    const bn = typeof bv === "number" ? bv : Number(bv);
    if (
      av !== "" &&
      bv !== "" &&
      av !== null &&
      bv !== null &&
      av !== undefined &&
      bv !== undefined &&
      Number.isFinite(an) &&
      Number.isFinite(bn)
    ) {
      return (an - bn) * dir;
    }
    return String(av ?? "").localeCompare(String(bv ?? "")) * dir;
  });
}

// Adapter input DTO matching lilyco-intel exported entity shape (>4 fields).
export interface IntelVizRecord {
  id: string;
  name: string;
  source: string;
  category: string;
  score: number;
  stars: number;
  recentDownloads: number;
  license?: string;
  health?: string;
  updatedDate?: string;
  url?: string;
}

/**
 * Transform `lilyco-intel` records into ready-to-render datasets for
 * Pie (by source), Tree/Treemap (by category), Date Heatmap, and ExcelGrid.
 */
export function buildIntelDataViz(records: readonly IntelVizRecord[]) {
  const bySource = new Map<string, number>();
  const byCategory = new Map<string, IntelVizRecord[]>();
  const byDate = new Map<string, number>();

  for (const rec of records) {
    bySource.set(rec.source, (bySource.get(rec.source) ?? 0) + 1);
    const list = byCategory.get(rec.category) ?? [];
    list.push(rec);
    byCategory.set(rec.category, list);
    if (rec.updatedDate && /^\d{4}-\d{2}-\d{2}$/.test(rec.updatedDate)) {
      byDate.set(rec.updatedDate, (byDate.get(rec.updatedDate) ?? 0) + 1);
    }
  }

  const pieBySource = [...bySource].map(([category, value]) => ({
    category,
    value,
  }));

  const treemapByCategory: TreemapInputNode[] = [...byCategory].map(
    ([slug, list]) => ({
      id: slug,
      label: slug,
      value: list.length,
    }),
  );

  const treeByCategory: DataTreeNode[] = [...byCategory].map(([slug, list]) => ({
    id: `cat:${slug}`,
    label: slug,
    badge: String(list.length),
    children: list.map((rec) => ({
      id: rec.id,
      label: rec.name,
      value: rec.score.toFixed(2),
      badge: rec.health,
      href: rec.url,
    })),
  }));

  const dateHeatmap = [...byDate]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, value]) => ({ date, value }));

  const excelColumns: ExcelColumn[] = [
    { key: "name", label: "Name", editable: true },
    { key: "category", label: "Category" },
    { key: "source", label: "Source" },
    { key: "score", label: "Score", numeric: true, align: "right" },
    { key: "stars", label: "Stars", numeric: true, align: "right" },
    { key: "recentDownloads", label: "90d Downloads", numeric: true, align: "right" },
    { key: "license", label: "License" },
    { key: "health", label: "Health" },
  ];

  const excelRows: ExcelRow[] = records.map((rec) => ({
    id: rec.id,
    cells: {
      name: rec.name,
      category: rec.category,
      source: rec.source,
      score: Number(rec.score.toFixed(2)),
      stars: rec.stars,
      recentDownloads: rec.recentDownloads,
      license: rec.license ?? "?",
      health: rec.health ?? "active",
    },
  }));

  return {
    pieBySource,
    treemapByCategory,
    treeByCategory,
    dateHeatmap,
    excelColumns,
    excelRows,
  };
}
