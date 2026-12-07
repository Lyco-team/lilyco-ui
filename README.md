# lilyco-ui

> **在线交互式组件工坊（实时调参 + 一键复制 TSX / 完整源码）**：👉 **[https://lyco-team.github.io/lilyco-ui/](https://lyco-team.github.io/lilyco-ui/)**

Lilyco UI & `@lyco-team/lilyco-ui` — 面向 **高效信息展示** 与 **高级感商业 UI** 的跨端组件套件，覆盖 React 19 + Tailwind v4 + shadcn/ui Web 组件库与 Rust 桌面/原生 UI 模块。

本仓库为 [Lyco-team/lilyco](https://github.com/Lyco-team/lilyco) 生态的独立主题仓（Hub-and-Spoke 架构），方便第三方与社区开发者低门槛预览、调参、复用与贡献。

## 在线预览与快速跳转

- **交互式工坊（GitHub Pages）**：[https://lyco-team.github.io/lilyco-ui/](https://lyco-team.github.io/lilyco-ui/)
- **生产落地示例（Lain42 会员中心）**：[https://dev.lain42.top/membership](https://dev.lain42.top/membership)
- **Web 组件源码与文档**：[`web/README.md`](./web/README.md)

## 包含模块

- **`web`（`@lyco-team/lilyco-ui`）**：React 19 + Tailwind v4 + shadcn/ui 高效信息展示与高级感商业组件库（`MetallicPassCard`、`ResponsiveCheckoutModal`、`EntitlementMatrix`）
- `lilyco-gui`
- `lilyco-tauri`
- `lilyco-ultra-ui`
- `lilyco-ultra-ui-example`
- `lilyco-native-ui`
- `lilyco-graphite`
- `lilyco-float`

## 快速开始

```bash
# 本地启动 @lilyco/ui 交互式组件工坊
cd web && bun install && bun run dev

# 检查 Rust UI 核心 crates
cargo check --workspace
```
