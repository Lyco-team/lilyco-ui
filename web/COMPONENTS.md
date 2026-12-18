# Lilyco UI 组件选型与接入

需要为现有封面添加放射光，先试 `MoonlightBeams`。需要连同原有的海报、遮罩和收尾一起播放，使用 `Version2`。需要替换两段标题和品牌配色，使用 `LightBeamStage`。

## 1 · 安装与入口

在库的 `web/` 下执行以下命令，生成可供其他项目安装的本地包。已有安装包可以跳过这一步。

```sh
npm install
npm run build:lib
npm pack
```

把生成的压缩包放入 React 19 项目根目录，执行以下命令。首次接入建议先使用本地包验证新入口。

```sh
npm install ./lyco-team-lilyco-ui-0.6.0.tgz lucide-react react-parallax-tilt vaul
```

| 需要的内容 | 从哪里导入组件 | 样式 |
| --- | --- | --- |
| 命令面板、快捷键、三栏布局 | `@lyco-team/lilyco-ui/clarity` | `@lyco-team/lilyco-ui/clarity.css` |
| 墨页风格的目录、搜索、行列表（无需 Tailwind） | `@lyco-team/lilyco-ui/moji` | `@lyco-team/lilyco-ui/moji.css` |
| 单独的月光图层 | `@lyco-team/lilyco-ui/moonlight` | `@lyco-team/lilyco-ui/moonlight.css` |
| 精确版章节、菜单、微特效 | `@lyco-team/lilyco-ui/cowardly-witch` | `@lyco-team/lilyco-ui/cowardly-witch.css` |
| 轻量动效、会员卡、结算、对比表 | `@lyco-team/lilyco-ui` | `@lyco-team/lilyco-ui/styles.css` |
| 门户插画和导航 | `@lyco-team/lilyco-ui` | `@lyco-team/lilyco-ui/iris.css` |
| 生成式界面和用量面板 | `@lyco-team/lilyco-ui/openui` | `@lyco-team/lilyco-ui/openui.css` |

单独月光图层使用普通 CSS。使用带 Tailwind 类的播放器控件、轻量组件、商业组件时，在应用样式中引入 Tailwind v4 并让它扫描发布包。以下路径假定样式文件在项目的 `src` 目录中。不要重复引入相同的样式。

```css
@import "tailwindcss";
@import "@lyco-team/lilyco-ui/styles.css";
@source "../node_modules/@lyco-team/lilyco-ui/dist-lib";
```

组件有交互时，在 Next.js 等框架中将使用组件的文件设为客户端组件。大型活动页宜按路由延迟加载。完整精确版含内嵌图像和全局选择器，与宿主样式冲突时，可像独立舞台一样放进有明确尺寸的 iframe，并把样式也引入 iframe 内。

## 2 · 先做一个可暂停、可重播的音乐封面

```tsx
import { useState } from "react";
import { MoonlightBeams } from "@lyco-team/lilyco-ui/moonlight";
import "@lyco-team/lilyco-ui/moonlight.css";

export function AlbumCover() {
  const [take, replay] = useState(0);
  const [paused, pause] = useState(false);
  return (
    <section>
      <div style={{ position: "relative", height: 320, background: "#30214e" }}>
        <MoonlightBeams replayKey={take} paused={paused} />
        <h2 style={{ position: "relative", color: "white" }}>月夜来信</h2>
      </div>
      <button type="button" onClick={() => pause(!paused)}>
        {paused ? "继续" : "暂停"}
      </button>
      <button type="button" onClick={() => { pause(false); replay(n => n + 1); }}>
        重播
      </button>
    </section>
  );
}
```

三个图层都铺满最近的定位容器。父级必须有高度。图层不接收点击，也不承载语义内容。把标题和按钮放在图层外，减少动态效果时依然能读到。三个图层支持相同的 `paused`、`replayKey`、`className`。改变 `replayKey` 只重建该层。系统选择减少动态效果时，这些装饰层会隐藏。

| 组件 | 适用场景 | 接入建议 |
| --- | --- | --- |
| `MoonlightShutters` | 封面之间的百叶遮罩 | 两排各十条，约 1.5 秒。放在封面上层，宿主负责切换封面 |
| `MoonlightPoster` | 有固定图案的预告片 | 三层海报约 4.9 秒。自有封面通常只需另两层 |
| `MoonlightBeams` | 暗色海报、专辑解锁 | 12 束光分三轮，约 4.55 秒。白底容易看不清 |

独立图层从自身第一个关键帧开始。将三层同时挂载会同时起播。需要原来的先后顺序时直接挂载完整章节，避免手动估算定时器。

## 3 · 播放完整的月光折射

```tsx
import { Version2 } from "@lyco-team/lilyco-ui/cowardly-witch";
import "@lyco-team/lilyco-ui/cowardly-witch.css";

export function ReleaseFilm({ onDone }: { onDone: () => void }) {
  return (
    <div className="cowardly-witch"
      style={{ position: "relative", height: 480, overflow: "hidden" }}>
      <Version2 onChangeChapter={onDone} />
    </div>
  );
}
```

替换导入和 JSX 中的名称即可试用下表中的其他章节。V1 至 V6 接收 `onChangeChapter`，由外层决定切换、卸载或改变 React 的 `key` 重播。V2 的百叶在约 4.8 秒开始，光束在 6 秒开始，约 11.9 秒结束。避免让动画回调承担支付确认、权益发放或必须完成的导航。含闪光的页面应提供跳过和静态替代。

| 组件 | 使用场景 | 参数与注意点 |
| --- | --- | --- |
| `CowardlyWitchExact` | 展台或整段专题 | 独立渲染，无需上例的包裹层。设置 `initialChapter="Version_2"`、`autoAdvance`、`showControls` |
| `Prologue` | 第一次访问时的开场 | 用 `onSkipChapter` 与 `onChangeChapter` 接到正文 |
| `VersionView` | 单独的编号过场 | 传 `version="2"`，支持字符串 1 到 6 |
| `Version1` | 角色剪影和品牌登场 | 需要自定义落字时换用 RadialOrbStage |
| `Version2` | 百叶、海报和光束的完整编排 | 保留内置图案，按上例调用 |
| `Version3` | 礼盒和奖励展示 | 确认解锁后播放，结束进入奖品详情 |
| `Version4` | 四主题切换 | 动画完成后再展示可操作的目录 |
| `Version5` | 绘画专题和调色工具 | 快速变色，避免重复出现于常规操作中 |
| `Version6` | 多作品介绍收尾 | 四栏闭合后跳转作品列表 |
| `Effect1` | 确认操作的同心波纹 | `<Effect1 standalone color1="#fff" color2="#283c5f" />`，第二色匹配底色 |
| `Effect2` | 收藏成功时的烟花 | `<Effect2 standalone color="#fff" />`，操作完成后挂载一次 |
| `Effect3` | 成就解锁时的交叉光线 | `<Effect3 standalone color="#ffdf94" />`，深色容器中播放 |
| `ExactMenu` | 专题站导航 | 传 `state="open"`，在 `onClose` 中改为 `close`，在 `onNavigate` 中接管路由 |
| `LastChapter` | 终章展示与导航 | 用 `onNavigate` 处理菜单。上线前检查内置链接和素材 |

微特效独立播放时传 `standalone`，嵌入原章节时省略它，沿用原时序。使用浏览器减少动态效果偏好时独立播放不启动。

## 4 · 可定制的轻量组件

从根入口按名称导入。舞台组件通常使用父容器的全部高度。先为外层设置 `position: relative`、明确的高度和 `overflow: hidden`。

```tsx
import { LightBeamStage } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function Launch() {
  return <div style={{position:"relative", height:420, overflow:"hidden"}}>
    <LightBeamStage title="新作" stage2Title="现已发布" beamColor="#96dfcb" />
  </div>;
}
```

| 组件 | 场景与选型 | 接入要点 |
| --- | --- | --- |
| `ChapterStage` | 自定义章节顺序 | 传 `chapters`、`activeId` 和 `onChange`。在 render 中把 next 交给章节的 onComplete |
| `CowardlyWitchShowcase` | 可换文案的整场演示 | 用 `brandTitle`、`brandTagline` 和 `autoAdvance` 控制 |
| `PrologueSearchHero` | 搜索主题开场 | 传 `caption` 和 `onSkip`，实际搜索框另行实现 |
| `ViewfinderReveal` | 短标题发布 | 传 `title`，可配 `subtitle`，长正文放在舞台外 |
| `RadialOrbStage` | 头像或头像框揭示 | 在 children 放头像，`kineticWord` 取前八个字符 |
| `LightBeamStage` | 品牌双标题切换 | 用上例替换两段文案和色彩 |
| `MagicBoxStage` | 自定义礼盒内容 | 在 children 放奖品，`boxColor` 设置盒色 |
| `QuadrantCollideStage` | 四主题对撞 | `colors` 传四种颜色，完成时触发 `onComplete` |
| `PaintBounceStage` | 多彩创作引导 | 用四种颜色组成 `palette`，配合 `title` |
| `SplitShutterStage` | 四栏作品导览 | `panels` 每项提供 id、label、tag、color。静态停留设 `closeShutter={false}` |
| `KineticCurtain` | 章节尾部盖幕 | 用 `strips`、`delayMs`、`staggerMs` 控制盖幕时机 |
| `ShutterWipe` | 两幅图切换 | 传 `direction="vertical"` 和条数 `strips`，将内容放在 children |
| `RingRippleBurst` | 点击波纹 | 设置 color1、color2 和 size，频繁操作避免循环 |
| `RadialSparkBurst` | 收藏和奖励反馈 | 用 color、size 控制烟花范围 |
| `CrossFlashBurst` | 关键解锁 | 在定位容器内用 color 指定激光颜色 |
| `RadialFillButton` | 主行动按钮 | 用 `variant="pill"`、`onClick` 和按钮文字。纯图标需 aria-label |
| `StitchedFrame` | 作品卡装饰 | `ornaments` 每项传 id、left、length，可选 kind。给正文留出空白 |
| `PolkaDrawer` | 活动目录抽屉 | 传 open、onClose 和 items，项目用 id、label、onSelect 定义 |

## 5 · 会员、门户与 OpenUI

| 组件 | 使用场景与接入 |
| --- | --- |
| `MetallicPassCard` | 会员身份展示。传 tier、title、holder、cardNo、expiresText，移动预览可用 compact。卡号仅传脱敏展示值 |
| `EntitlementMatrix` | 套餐对比。传 featureHeader、columns 和 rows，每行 values 顺序对齐列定义 |
| `ResponsiveCheckoutModal` | 支付确认页。由 open 和 onClose 控制，传 title、desktopPreview，移动端可加 mobilePreview。表单置于 children |
| `Preferences` | 语言和主题选择。用 `usePreferences()` 返回值作 state，labels 提供语言和主题选项文案 |
| `IrisScene` | 门户背景。用 `tone="dusk"` 等色调，不在插画内放重要说明 |
| `IrisRecord` | 播放状态装饰。把 playing 绑定到真实播放器状态 |
| `PortalLink` | 导航链接。像锚点一样传 href 和子节点 |
| `RouteSignal` | 门户跳转等待提示。与 PortalLink 配合，在布局中挂载一次，传 loading 和 slow 文案 |
| `Renderer` | 服务端动态界面。使用 `lilycoOnlyOpenUILibrary` 限制到自有组件，或选择 `lilycoOpenUILibrary` 使用扩展集合 |
| `HarnessSseTurn` | 流式对话回合。传 content、streaming，可附带 tools 和 usage |
| `HarnessToolCallTree` | 展示嵌套的工具调用。传 items，用 defaultExpanded 控制展开 |
| `HarnessTurnUsagePanel` | 展示用量和延迟。传 usage 和 streaming，缺失的统计值保持未知 |

OpenUI 项目可额外安装 `@openuidev/react-lang` 和 `zod@4`。从 `@lyco-team/lilyco-ui/openui` 引入 `useHarnessSseStream` 或需要的组件，配套导入 `@lyco-team/lilyco-ui/openui.css`。完整目录和事件格式见仓库 `docs/OPENUI_REFERENCE.md`。静态业务页面优先按需引入普通组件，避免将整个动态渲染库放进首屏。

## 6 · 在工坊验证

运行 `npm run dev`，在终端给出的本地地址后追加 `?component=Version2` 或 `?component=MoonlightBeams`。选择组件后，右侧查看场景和边界，左侧复制「使用代码 (TSX)」。源码标签展示实现细节，涉及相对导入的组件需要同时保留依赖。

在有 Chromium 的环境执行 `npm run check:showcase`。默认浏览器路径为 `/usr/bin/chromium`，可用环境变量 `CHROMIUM` 指向其他位置。

## 套餐卡片

在组件预览页打开 `?guide=plans`。同一应用的多个套餐放进一个 PlanTierGrid。单个商品也可以使用同一个容器。

```tsx
import "@lyco-team/lilyco-ui/styles.css";
import "@lyco-team/lilyco-ui/plans.css";
import { PlanTierCard, PlanTierGrid } from "@lyco-team/lilyco-ui/plans";

export function PlanExample({ onSelect }: { onSelect: () => void }) {
  return <section data-lilyco-theme="moji" data-mode="dark">
    <PlanTierGrid>
      <PlanTierCard title="Go" price="¥30" period="/ 30 天"
        features={["220 GB 流量", "峰值速率 300 Mbps"]}
        action={<button type="button" onClick={onSelect}>选择 Go</button>} />
    </PlanTierGrid>
  </section>;
}
```

示例价格仅供演示。实际接入时用服务端报价填充 price，折扣前价格填入 previousPrice。积分商品在 period 中标明积分单位与周期。通过 action 传入登录、选择或确认入口，宿主负责校验和支付。

## Clarity

在应用根部挂载一次。按 Ctrl + K 或 ⌘ + K，输入「文档」或 docs，使用方向键选择，回车执行，Esc 关闭并恢复焦点。触屏点击搜索按钮打开。将相同的 commands 传给 CommandMenu 即可内嵌显示。

```tsx
import { CommandPalette, commandLabels, type ClarityCommand } from "@lyco-team/lilyco-ui/clarity";
import "@lyco-team/lilyco-ui/clarity.css";

export function AppSearch() {
  const commands: ClarityCommand[] = [
    {
      id: "docs",
      label: "接口文档",
      group: "导航",
      keywords: ["docs", "api"],
      run: () => location.assign("/docs"),
    },
  ];
  return <CommandPalette commands={commands} labels={commandLabels.zh} />;
}
```

快捷键仅作用于当前网页。默认不存储历史。可选 historyKey 用于按应用和账户记录最近三条命令 ID。宿主传入完整的 labels 即可自定义语言。内嵌菜单和弹窗可以复用命令数据，ClarityShell 通过 sidebar、children、inspector 接收三个区域。
