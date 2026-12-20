# `@lyco-team/lilyco-ui` (Web)

Clarity 提供命令面板、内嵌搜索和三栏布局。工坊入口为 `/?guide=clarity`，参阅[接入代码](COMPONENTS.md#clarity)。
[组件选型与接入指南](COMPONENTS.md) · 月光折射分层、精确版章节、轻量动效、会员组件与 OpenUI。

面向 **高效信息展示** 与 **商业级高级感 UI** 的 React 19 + Tailwind CSS v4 + shadcn/ui 组合组件库。

## 墨页内容界面

仓库内参阅 [设计指南](../docs/moji.md)。启动工坊后访问 `/?guide=moji` 预览搜索、状态反馈及布局。主题变量随 `styles.css` 一起构建，使用 `data-lilyco-theme="moji"` 启用。

## 核心组件
- **`MetallicPassCard`**：X-Money / Apple Pay 风格 3D 视差金属质感会员卡（`black` / `gold` / `silver` / `white` 四档，流光扫射，零业务耦合）。
- **`ResponsiveCheckoutModal`**：桌面端垂直居中双栏弹窗 + 移动端紧凑 3D 金属卡一屏直达支付抽屉（内置 `safe-area-inset-bottom` 安全区）。
- **`EntitlementMatrix`**：桌面端高密度对比表 + 移动端零横向溢出堆叠卡片，用于清晰展示套餐/会员权益差异。

## 验证
```bash
bun install
npm run typecheck
```

## Iris 星夜与转场

引入 `@lyco-team/lilyco-ui/iris.css`。页面放置一份 RouteSignal，在跨页面链接上使用 PortalLink，普通锚点和单页应用内部路由保留原链接。加载提示不阻塞原生导航，4 秒提示网络较慢，16 秒自动收起。按 Esc 或从后退缓存恢复会清除提示。中键和组合键不触发当前页的等待状态。

```tsx
<IrisScene tone="dusk" />
<RouteSignal loading={t.opening} slow={t.slow} />
<PortalLink href="/account/">{t.account}</PortalLink>
```

插画为装饰性 SVG，容器决定尺寸。dusk、tide、rose 仅切换天空色，不改变正文对比度。减少动态效果时直接显示静态天空与加载提示。可在设计指南的星夜示例切换三套主题。

IrisRecord 使用与 IrisScene 相同的六种 tone 值。通过 playing 控制唱片转动，暂停时保留角度。使用者自行提供播放按钮和可访问名称。减少动态效果时保持静止，动画不代表音量或音频频谱。

### Clarity command registry

Create one registry per app or SSR request. Use stable, non-sensitive IDs. Bind
the same visible snapshot to the sidebar and the palette. Commands with a
stable identity can also follow component lifetime via registry.useCommand.
Use server authorization for all privileged operations.

```tsx
import { createCommandRegistry, CommandPalette, commandLabels, type ClarityCommand } from "@lyco-team/lilyco-ui/clarity";

const registry = createCommandRegistry<ClarityCommand & { role?: string }>();
const unregister = registry.register({
  id: "wallet", label: "钱包充值", keywords: ["wallet", "qianbao"],
  run: () => location.assign("/#/wallet"),
});

function Search({ role }: { role: string }) {
  const commands = registry.useCommands(node => !node.role || node.role === role);
  return <CommandPalette commands={commands} labels={commandLabels.zh} />;
}
// Call unregister() when unloading the plugin.
```
