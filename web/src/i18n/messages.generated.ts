// Auto-generated from locales/ui.toml by scripts/i18n-toml.mjs. Do not edit manually.
export const uiMessages = {
  "zh": {
    "preferences": {
      "language": "语言",
      "theme": "外观",
      "auto": "跟随系统",
      "dark": "深色",
      "light": "浅色",
      "zh": "中文",
      "en": "English",
      "reset": "恢复跟随系统"
    },
    "command": {
      "search": "搜索页面或执行命令",
      "empty": "没有匹配的命令",
      "recent": "最近使用",
      "navigate": "选择",
      "run": "执行",
      "close": "关闭",
      "executed": "已执行：{label}"
    },
    "shortcuts": {
      "title": "键盘快捷键",
      "trigger": "快捷键",
      "empty": "当前页面未注册快捷键",
      "close": "关闭快捷键列表",
      "generalGroup": "通用",
      "then": "然后"
    },
    "a11y": {
      "skipToMain": "跳到主要内容",
      "sidebarNav": "主导航",
      "closeModal": "关闭弹窗",
      "clearSearch": "清除搜索",
      "languageChanged": "语言已切换为中文",
      "themeChanged": "外观已切换为{mode}"
    },
    "dataViz": {
      "dateView": "日期热力图",
      "lineView": "折线趋势",
      "pieView": "饼图分布",
      "treeView": "树状结构",
      "treemapView": "矩形树图",
      "excelView": "Excel 表格",
      "filterPlaceholder": "筛选行或节点...",
      "exportCsv": "导出 Excel (CSV)",
      "copyTsv": "复制 TSV",
      "copied": "已复制到剪贴板",
      "exported": "已导出 {count} 行数据",
      "empty": "暂无可展示的数据",
      "loading": "正在加载数据...",
      "summaryCount": "计数",
      "summarySum": "合计",
      "summaryAvg": "均值",
      "expandAll": "展开全部",
      "collapseAll": "收起全部",
      "rowsCount": "共 {count} 行"
    },
    "studio": {
      "openNav": "打开导航菜单",
      "closeNav": "关闭导航菜单",
      "collapseRail": "收起侧边栏",
      "expandRail": "展开侧边栏",
      "primaryNav": "主导航",
      "clearSearch": "清空搜索",
      "externalLink": "在新标签页打开"
    }
  },
  "en": {
    "preferences": {
      "language": "Language",
      "theme": "Theme",
      "auto": "System",
      "dark": "Dark",
      "light": "Light",
      "zh": "中文",
      "en": "English",
      "reset": "Follow system"
    },
    "command": {
      "search": "Search pages or run a command",
      "empty": "No matching commands",
      "recent": "Recently used",
      "navigate": "Navigate",
      "run": "Run",
      "close": "Close",
      "executed": "Executed: {label}"
    },
    "shortcuts": {
      "title": "Keyboard Shortcuts",
      "trigger": "Shortcuts",
      "empty": "No shortcuts registered on this page",
      "close": "Close shortcuts",
      "generalGroup": "General",
      "then": "then"
    },
    "a11y": {
      "skipToMain": "Skip to main content",
      "sidebarNav": "Primary navigation",
      "closeModal": "Close dialog",
      "clearSearch": "Clear search",
      "languageChanged": "Language switched to English",
      "themeChanged": "Theme switched to {mode}"
    },
    "dataViz": {
      "dateView": "Date Heatmap",
      "lineView": "Line Trend",
      "pieView": "Pie Distribution",
      "treeView": "Tree Hierarchy",
      "treemapView": "Treemap",
      "excelView": "Excel Grid",
      "filterPlaceholder": "Filter rows or nodes...",
      "exportCsv": "Export Excel (CSV)",
      "copyTsv": "Copy TSV",
      "copied": "Copied to clipboard",
      "exported": "Exported {count} rows",
      "empty": "No data available",
      "loading": "Loading data...",
      "summaryCount": "Count",
      "summarySum": "Sum",
      "summaryAvg": "Avg",
      "expandAll": "Expand all",
      "collapseAll": "Collapse all",
      "rowsCount": "{count} rows"
    },
    "studio": {
      "openNav": "Open navigation menu",
      "closeNav": "Close navigation menu",
      "collapseRail": "Collapse sidebar",
      "expandRail": "Expand sidebar",
      "primaryNav": "Primary navigation",
      "clearSearch": "Clear search",
      "externalLink": "Opens in a new tab"
    }
  }
} as const;

export type UiLocale = keyof typeof uiMessages;
export type UiMessages = (typeof uiMessages)[UiLocale];
