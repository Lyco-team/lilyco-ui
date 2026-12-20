import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildIntelDataViz,
  computeColumnSummary,
  computeTreemapLayout,
  escapeExcelCsvCell,
  excelColumnLabel,
  filterGridRows,
  rowsToExcelCsv,
  rowsToTsv,
  sortGridRows,
} from "../dist-lib/data-viz.js";

test("excelColumnLabel generates standard spreadsheet column letters", () => {
  assert.equal(excelColumnLabel(0), "A");
  assert.equal(excelColumnLabel(25), "Z");
  assert.equal(excelColumnLabel(26), "AA");
  assert.equal(excelColumnLabel(27), "AB");
});

test("computeTreemapLayout tiles 100% of bounding box and ignores non-positive values", () => {
  const rects = computeTreemapLayout(
    [
      { id: "a", label: "Security", value: 60 },
      { id: "b", label: "Desktop", value: 40 },
      { id: "zero", label: "Zero", value: 0 },
      { id: "neg", label: "Neg", value: -5 },
    ],
    100,
    100,
  );
  assert.equal(rects.length, 2);
  const totalArea = rects.reduce((acc, r) => acc + r.w * r.h, 0);
  assert.ok(Math.abs(totalArea - 10_000) < 0.01);
  assert.equal(rects[0].id, "a");
  assert.equal(rects[0].ratio, 0.6);
});

test("rowsToExcelCsv prepends UTF-8 BOM and neutralizes Excel formula injection", () => {
  assert.equal(escapeExcelCsvCell("=CMD|' /C calc'!A0"), "'=CMD|' /C calc'!A0");
  assert.equal(escapeExcelCsvCell("+1+1"), "'+1+1");
  const cols = [
    { key: "name", label: "项目" },
    { key: "score", label: "评分", numeric: true },
  ];
  const rows = [
    { id: "1", cells: { name: "google/osv-scanner", score: 6.38 } },
    { id: "2", cells: { name: "=SUM(A1:A2)", score: 5.5 } },
  ];
  const csv = rowsToExcelCsv(cols, rows);
  assert.ok(csv.startsWith("\uFEFF项目,评分\r\n"));
  assert.ok(csv.includes("'=SUM(A1:A2),5.5"));

  const tsv = rowsToTsv(cols, rows);
  assert.ok(tsv.includes("项目\t评分\n"));
});

test("sorting, filtering, numeric summary, and lilyco-intel adapter work cleanly", () => {
  const viz = buildIntelDataViz([
    {
      id: "1",
      name: "google/osv-scanner",
      source: "github",
      category: "security/cve",
      score: 6.38,
      stars: 11834,
      recentDownloads: 0,
      license: "Apache-2.0",
      health: "active",
      updatedDate: "2026-12-19",
    },
    {
      id: "2",
      name: "tao",
      source: "crates_io",
      category: "desktop/system",
      score: 6.1,
      stars: 2255,
      recentDownloads: 25000000,
      license: "Apache-2.0",
      health: "active",
      updatedDate: "2026-12-19",
    },
  ]);
  assert.equal(viz.pieBySource.length, 2);
  assert.equal(viz.treemapByCategory.length, 2);
  assert.equal(viz.treeByCategory.length, 2);
  assert.deepEqual(viz.dateHeatmap, [{ date: "2026-12-19", value: 2 }]);

  const filtered = filterGridRows(viz.excelRows, viz.excelColumns, "osv");
  assert.equal(filtered.length, 1);

  const sorted = sortGridRows(viz.excelRows, { key: "stars", direction: "asc" });
  assert.equal(sorted[0].cells.name, "tao");

  const summary = computeColumnSummary(viz.excelRows.map((r) => r.cells.stars));
  assert.equal(summary.count, 2);
  assert.equal(summary.sum, 14089);
  assert.equal(summary.min, 2255);
  assert.equal(summary.max, 11834);
});
