# lilyco-ui

[Clarity 设计参考与命令面板](docs/clarity.md) · 在本地组件工坊按 Ctrl + K 或 ⌘ + K。
[组件选型与接入指南](web/COMPONENTS.md) · 月光折射分层、精确版章节、轻量动效、会员组件与 OpenUI。

> **在线交互式组件工坊（实时调参 + 一键复制 TSX / 完整源码）**：👉 **[https://lyco-team.github.io/lilyco-ui/](https://lyco-team.github.io/lilyco-ui/)**

`@lyco-team/lilyco-ui` — 面向 **高效信息展示** 与 **高级感商业 UI** 的 React 19 + Tailwind v4 + shadcn/ui 组件库。

本仓库只做两件事：**组件源码** 与 **GitHub Pages 交互式展示**。

## 内容型界面设计

[墨页设计指南与验收清单](./docs/moji.md) · [桌面预览](./docs/moji-1280.png) · [手机预览](./docs/moji-390.png)

以 [墨页漫画](https://moji.lilyco42.top/) 为参考，覆盖搜索、列表、阅读、异常恢复与会员入口。工坊中选择「墨页设计规范」可切换交互状态。通过 `data-lilyco-theme="moji"` 在局部启用深灰主题。

## 在线预览

- **交互式工坊（GitHub Pages）**：[https://lyco-team.github.io/lilyco-ui/](https://lyco-team.github.io/lilyco-ui/)
- **生产落地示例（Lain42 会员中心）**：[https://dev.lain42.top/membership](https://dev.lain42.top/membership)

## 组件

| 组件 | 说明 |
|---|---|
| `MetallicPassCard` | X-Money / Apple Pay 风格 3D 视差金属质感会员卡（`black` / `gold` / `silver` / `white` 四档，流光扫射，零业务耦合） |
| `ResponsiveCheckoutModal` | 桌面端垂直居中双栏弹窗 + 移动端紧凑金属卡一屏直达支付抽屉（内置 `safe-area-inset-bottom`） |
| `EntitlementMatrix` | 桌面端高密度对比表 + 移动端零横向溢出堆叠卡片，展示套餐权益差异 |

## 安装

```bash
npm install @lyco-team/lilyco-ui react-parallax-tilt lucide-react vaul
```

```tsx
import { MetallicPassCard } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";
```

也可以在工坊里点「完整源码」直接复制到自己的 `src/components/ui/`，零依赖接入。

## 本地开发

```bash
cd web
bun install
bun run dev        # 启动交互式工坊
bun run typecheck  # 类型检查
bun run build      # 构建 GitHub Pages 站点
bun run build:lib  # 构建 npm 发布产物
```

组件源码在 [`web/src/components/`](./web/src/components)，工坊在 [`web/src/playground/`](./web/src/playground)，更多说明见 [`web/README.md`](./web/README.md)。

## 许可证

MIT OR Apache-2.0
