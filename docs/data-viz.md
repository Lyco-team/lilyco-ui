# Lilyco UI — Data Visualization Suite (`@lyco-team/lilyco-ui/data-viz`)

## Goal
Provide a cohesive, shadcn/ui-styled data visualization toolkit covering **Date Heatmaps / Pickers, Pie Charts, Line/Area Charts, Tree & Treemap Hierarchies, and Excel-grade Spreadsheets**, with built-in TOML i18n, WAI-ARIA accessibility, light/dark themes, and zero horizontal overflow on mobile.

## What Is Reused vs Newly Built
- **Reused directly from `@openuidev/react-ui` (re-exported via `@lyco-team/lilyco-ui/data-viz`)**:
  - `LineChart`, `AreaChart`, `PieChart`, `BarChart`, `HorizontalBarChart`, `RadarChart`, `RadialChart`, `ScatterChart`, `FunnelChart`, `HeatmapChart`, `CalendarHeatmap`, `DatePicker`, `Calendar`.
- **Newly built to fill gaps**:
  - `DataTreeView`: WAI-ARIA `role="tree"` collapsible hierarchy with search & expand/collapse all.
  - `DataTreemap`: Interactive proportional Treemap (`computeTreemapLayout`).
  - `ExcelGrid`: A/B/C column letters, row indices, sorting (`aria-sort`), live search, inline editing, `SUM`/`AVG`/`COUNT` summary footer, formula-injection-safe UTF-8 BOM Excel CSV export, and TSV copy.
  - `DataVizCard` & `DataViewSwitcher`: Responsive multi-view dashboard container with 44px touch targets and `LiveRegion` announcements.
  - `buildIntelDataViz`: Ready-to-use adapter turning `lilyco-intel` JSON output into Pie, Tree, Treemap, Date Heatmap, and ExcelGrid datasets.

## Quick Example

```tsx
import { LilycoProvider } from "@lyco-team/lilyco-ui";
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
} from "@lyco-team/lilyco-ui/data-viz";
import "@lyco-team/lilyco-ui/openui.css";
import "@lyco-team/lilyco-ui/data-viz.css";
```
