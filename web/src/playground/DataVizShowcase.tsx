import { useMemo, useState } from "react";
import { ThemeProvider } from "@openuidev/react-ui";
import {
  CalendarHeatmap,
  DataTreeView,
  DataTreemap,
  DataViewSwitcher,
  DataVizCard,
  ExcelGrid,
  LineChart,
  PieChart,
  buildIntelDataViz,
  type ExcelRow,
  type IntelVizRecord,
} from "../data-viz";
import { LilycoProvider, useLilyco } from "../i18n";
import { ShortcutHelpDialog } from "../shortcuts";
import "../data-viz/data-viz.css";

const SAMPLE_INTEL: IntelVizRecord[] = [
  {
    id: "gh:osv-scanner",
    name: "google/osv-scanner",
    source: "github",
    category: "security/cve",
    score: 6.38,
    stars: 11834,
    recentDownloads: 0,
    license: "Apache-2.0",
    health: "active",
    updatedDate: "2026-12-19",
    url: "https://github.com/google/osv-scanner",
  },
  {
    id: "gh:cve-mcp",
    name: "mukul975/cve-mcp-server",
    source: "github",
    category: "ai/agent-mcp",
    score: 5.79,
    stars: 1826,
    recentDownloads: 0,
    license: "Apache-2.0",
    health: "active",
    updatedDate: "2026-12-18",
    url: "https://github.com/mukul975/cve-mcp-server",
  },
  {
    id: "crates:tao",
    name: "tao",
    source: "crates_io",
    category: "desktop/system",
    score: 6.41,
    stars: 2255,
    recentDownloads: 25946448,
    license: "Apache-2.0",
    health: "active",
    updatedDate: "2026-11-24",
    url: "https://crates.io/crates/tao",
  },
  {
    id: "crates:waterkit",
    name: "waterkit-hotkey",
    source: "crates_io",
    category: "desktop/system",
    score: 6.22,
    stars: 9,
    recentDownloads: 13080,
    license: "MIT OR Apache-2.0",
    health: "hidden_gem",
    updatedDate: "2026-12-18",
    url: "https://github.com/water-rs/waterkit",
  },
  {
    id: "gh:cvedeck",
    name: "HACKER2025998/cvedeck",
    source: "github",
    category: "security/cve",
    score: 5.58,
    stars: 505,
    recentDownloads: 0,
    license: "MIT",
    health: "active",
    updatedDate: "2026-12-15",
    url: "https://github.com/HACKER2025998/cvedeck",
  },
  {
    id: "crates:souvlaki",
    name: "souvlaki",
    source: "crates_io",
    category: "desktop/system",
    score: 6.17,
    stars: 156,
    recentDownloads: 255456,
    license: "MIT",
    health: "hidden_gem",
    updatedDate: "2026-10-27",
    url: "https://crates.io/crates/souvlaki",
  },
];

const TREND_DATA = [
  { month: "2026-07", crates: 18, github: 32, hn: 9 },
  { month: "2026-08", crates: 24, github: 41, hn: 14 },
  { month: "2026-09", crates: 31, github: 55, hn: 19 },
  { month: "2026-10", crates: 38, github: 68, hn: 26 },
  { month: "2026-11", crates: 44, github: 84, hn: 33 },
  { month: "2026-12", crates: 52, github: 99, hn: 45 },
];

const HEATMAP_DATA = [
  { date: "2026-12-01", value: 3 },
  { date: "2026-12-04", value: 7 },
  { date: "2026-12-08", value: 12 },
  { date: "2026-12-11", value: 5 },
  { date: "2026-12-15", value: 18 },
  { date: "2026-12-18", value: 24 },
  { date: "2026-12-19", value: 16 },
  { date: "2026-12-20", value: 31 },
];

function DataVizShowcaseInner({ mode }: { mode: "light" | "dark" }) {
  const { language, chooseLanguage } = useLilyco();
  const base = useMemo(() => buildIntelDataViz(SAMPLE_INTEL), []);
  const [rows, setRows] = useState<ExcelRow[]>(base.excelRows);
  const [selectedNote, setSelectedNote] = useState("");

  function handleCellChange(rowId: string, columnKey: string, nextValue: string) {
    setRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? { ...row, cells: { ...row.cells, [columnKey]: nextValue } }
          : row,
      ),
    );
  }

  return (
    <ThemeProvider mode={mode}>
      <div className="w-full space-y-4">
        <DataVizCard
          mode={mode}
          title={
            language === "zh"
              ? "全场景数据可视化套件 · DataViz"
              : "Data Visualization Suite · DataViz"
          }
          subtitle={
            language === "zh"
              ? "集成 Excel 电子表格、折线趋势、饼图分布、日期热力图、WAI-ARIA 树状图与比例矩形树图（支持实时中英切换与 ? 快捷键面板）"
              : "Unified ExcelGrid, Line, Pie, Date Heatmap, WAI-ARIA TreeView & Treemap with live i18n and ? shortcut help"
          }
          kpis={[
            { label: language === "zh" ? "示例条目" : "Items", value: rows.length },
            { label: "Hidden Gems", value: 2 },
            { label: language === "zh" ? "合规协议" : "Permissive", value: "100%" },
            { label: language === "zh" ? "视图模式" : "Views", value: 6 },
          ]}
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="ldv-btn"
                onClick={() => chooseLanguage(language === "zh" ? "en" : "zh")}
              >
                {language === "zh" ? "切换 English" : "切换中文"}
              </button>
              <ShortcutHelpDialog
                mode={mode}
                shortcuts={[
                  {
                    id: "cmd-palette",
                    shortcut: "mod+k",
                    label: language === "zh" ? "打开命令面板" : "Open Command Palette",
                    group: language === "zh" ? "全局导航" : "Navigation",
                  },
                  {
                    id: "shortcut-help",
                    shortcut: "?",
                    label: language === "zh" ? "打开快捷键速查" : "Toggle Shortcut Help",
                    group: language === "zh" ? "全局导航" : "Navigation",
                  },
                  {
                    id: "excel-edit",
                    shortcut: "enter",
                    label: language === "zh" ? "提交 Excel 单元格编辑" : "Commit Excel cell edit",
                    group: "ExcelGrid",
                  },
                ]}
              />
            </div>
          }
        >
          {selectedNote && (
            <p className="ldv-status" role="status">
              {selectedNote}
            </p>
          )}
          <DataViewSwitcher
            mode={mode}
            defaultView="excel"
            views={[
              {
                id: "excel",
                content: (
                  <ExcelGrid
                    mode={mode}
                    columns={base.excelColumns}
                    rows={rows}
                    onCellChange={handleCellChange}
                    exportFilename="lilyco-intel-demo.csv"
                  />
                ),
              },
              {
                id: "line",
                content: (
                  <LineChart
                    data={TREND_DATA}
                    categoryKey="month"
                    height={280}
                  />
                ),
              },
              {
                id: "pie",
                content: (
                  <PieChart
                    data={base.pieBySource}
                    categoryKey="category"
                    dataKey="value"
                    variant="donut"
                  />
                ),
              },
              {
                id: "date",
                content: (
                  <CalendarHeatmap data={HEATMAP_DATA} />
                ),
              },
              {
                id: "tree",
                content: (
                  <DataTreeView
                    mode={mode}
                    nodes={base.treeByCategory}
                    onSelect={(node) =>
                      setSelectedNote(`Selected tree node: ${node.label}`)
                    }
                  />
                ),
              },
              {
                id: "treemap",
                content: (
                  <DataTreemap
                    mode={mode}
                    nodes={base.treemapByCategory}
                    height={280}
                    onSelect={(rect) =>
                      setSelectedNote(
                        `Selected category: ${rect.label} (${rect.value} items, ${(rect.ratio * 100).toFixed(1)}%)`,
                      )
                    }
                  />
                ),
              },
            ]}
          />
        </DataVizCard>
      </div>
    </ThemeProvider>
  );
}

export function DataVizShowcase({ mode }: { mode: "light" | "dark" }) {
  return (
    <LilycoProvider mode={mode}>
      <DataVizShowcaseInner mode={mode} />
    </LilycoProvider>
  );
}
