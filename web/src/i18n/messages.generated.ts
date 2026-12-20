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
    }
  }
} as const;

export type UiLocale = keyof typeof uiMessages;
export type UiMessages = (typeof uiMessages)[UiLocale];
