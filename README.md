# lilyco-ui

Lilyco UI & desktop surface suite: GUI, Tauri shell, ultra-ui, native-ui, Graphite editor & floating window

本仓库为 [lilyco-42/lilyco](https://github.com/lilyco-42/lilyco) 生态的独立主题仓（Hub-and-Spoke 架构），从合并完 PR #75 / #44 / #43 后的最新 `main` 拆分而来，以便外部开发者低门槛贡献、独立编译与按主题发版。

## 包含模块

- `lilyco-gui`
- `lilyco-tauri`
- `lilyco-ultra-ui`
- `lilyco-ultra-ui-example`
- `lilyco-native-ui`
- `lilyco-graphite`
- `lilyco-float`
- `web`（`@lilyco/ui` — React 19 + Tailwind v4 + shadcn/ui 高效信息展示与高级感商业组件库：`MetallicPassCard`、`ResponsiveCheckoutModal`、`EntitlementMatrix`）

## 快速开始

```bash
cargo check --workspace
cargo test --workspace
```
