# Cowardly Witch (`臆病な魔女`) — 全量动效 / HTML / CSS / JS 参考手册

> **来源站点**：[https://cowardly-witch.netlify.app/](https://cowardly-witch.netlify.app/)（原作者：yui540 / `yui540.graphics`）  
> **采集方式**：通过 `ego-browser` 实机运行采集 DOM、全量 CSS（1.24 MB，含 101 个内联 SVG）、JS Bundle（246 KB）与关键帧截图。  
> **用途**：作为 `lilyco-ui`（`@lyco-team/lilyco-ui` Web 组件库及 Rust 原生 UI）的 **纯 CSS 编排动效、缓动曲线、几何转场与微交互参考**。

---

## 目录文件清单

| 文件 | 内容说明 |
| :--- | :--- |
| [`keyframes.css`](./keyframes.css) | 全站 **114 个 `@keyframes`** 完整源码（按 13 个功能模块分组格式化） |
| [`animations-and-transitions.css`](./animations-and-transitions.css) | 全站 **11 条 `transition` 微交互** + **565 条 `animation` 绑定规则** |
| [`app-components.js`](./app-components.js) | 从 `app.min.js` 提取的 **13 个业务 React 组件 + Redux 章节状态机 + 路由结构**（已剔除 React/ReactDOM 第三方库代码） |
| [`raw/index.html`](./raw/index.html) | 原始入口 HTML |
| [`raw/font.css`](./raw/font.css) | 自定义字体声明（`Boku`） |
| [`raw/style.readable.css`](./raw/style.readable.css) | 完整样式表可读版（保留全部 CSS 规则，将 101 处超长 Base64 SVG 替换为 `/* inline-svg-N */` 占位符） |
| [`screenshots/`](./screenshots/) | `ego-browser` 实机抓拍的 6 张关键帧截图（Prologue、Version View 网格取景器、Version 1 剪影、Last Chapter 主视觉、Menu 抽屉、Profile 子页） |

---

## 一、整体技术架构（HTML + CSS + JS 分工）

该站点的核心亮点是 **「零 JS 帧循环，100% 纯 CSS `@keyframes` 编排 + React `onAnimationEnd` 状态机」**：

1. **HTML 入口（[`raw/index.html`](./raw/index.html)）**
   - 极简 SPA 挂载点：`<main id="root"></main>` + `./stylesheets/font.css` + `./stylesheets/style.css` + `./scripts/app.min.js`。
2. **JS 职责（[`app-components.js`](./app-components.js)）**
   - **完全不写 `requestAnimationFrame` 或 JS 补间库**（无 GSAP / Anime.js / Framer Motion）。
   - 使用 **React + Redux + React Router** 维护章节状态机：
     - 主流程：`Prologue` → `Version_1` → `Version_2` → `Version_3` → `Version_4` → `Version_5` → `Version_6` → `LastChapter`
     - 每个章节容器的最后一个结束遮罩元素绑定 `onAnimationEnd={changeChapter}`，CSS 播完自动 dispatch 下一章；`Prologue` 右下角提供 `SKIP` 按钮直接 dispatch `skipChapter` 跳到 `LastChapter`。
     - 终章 `LastChapter` 与 4 个交互子页路由：`/`、`/profile`、`/site`、`/product`、`/memories`，以及全局侧边抽屉 `OPEN_MENU` / `CLOSE_MENU`。
   - DOM 结构采用 **纯几何多层容器嵌套**（`stage` → `bg` / `frame` / `rect` / `shutter` / `line` / `circle` / `bar` / `char`），所有视觉图形由 CSS `border`、`border-radius`、`transform`、`box-shadow` 与内联 Base64 SVG 背景构成。
3. **CSS 职责（[`keyframes.css`](./keyframes.css) & [`animations-and-transitions.css`](./animations-and-transitions.css)）**
   - **114 个 `@keyframes`** + **565 条 `animation` 时间轴绑定**，通过精确到 `0.05s` 的 `animation-delay` 错峰编排实现长达 ~80 秒的 MG（Motion Graphics）片头动画。
   - **11 条 `transition`** 负责终章与子页的 Hover 反馈、抽屉展开与按钮交互。

---

## 二、核心动效设计 Token（可直接复用到 `lilyco-ui`）

### 1. 签名缓动曲线（`cubic-bezier`）

统计全站高频使用的自定义贝塞尔曲线，按物理体感归类如下（可直接作为 `lilyco-ui` 的 `--ease-*` tokens）：

| 建议 Token 名 | 贝塞尔曲线 | 站点使用频次 | 物理体感与适用场景 |
| :--- | :--- | :---: | :--- |
| `--ease-whip` | `cubic-bezier(0.99, 0.01, 0, 1.01)` | 46 | **极速抽打 / 瞬切 S 曲线**（前慢→中极快→末微过冲），适合遮罩扫屏、面板切换、快门开关 |
| `--ease-gravity` | `cubic-bezier(0.48, 0.09, 0.77, 0.26)` | 40 | **重力加速坠落**，适合元素下落、弹球起跳前下落、退场加速 |
| `--ease-snap` | `cubic-bezier(0.96, 0.01, 0.01, 1)` | 25 | **硬朗急停 S 曲线**，适合网格线展开、取景框收缩、卡片翻转 |
| `--ease-expo-inout` | `cubic-bezier(0.76, 0.02, 0.15, 1)` | 14 | **强对比缓入缓出**，适合大面积背景滑入、章节转场 |
| `--ease-overshoot-out` | `cubic-bezier(0.18, 0.51, 0, 1.01)` | 14 | **轻盈过冲减速**，适合标题/徽章弹入、圆形扩散 |
| `--ease-swift-inout` | `cubic-bezier(0.79, 0.01, 0.25, 1)` | 12 | **灵动对称切换**，适合元素位移动画、进度条伸展 |
| `--ease-decel-soft` | `cubic-bezier(0.2, 0.85, 0.07, 0.97)` | 8 | **柔和快入慢停**，适合模态框/抽屉主体入场 |
| `--ease-pop-out` | `cubic-bezier(0.3, 0.88, 0.12, 1.01)` | 8 | **微弹性弹出**，适合按钮/Icon/标签入场 |
| `--ease-ripple` | `cubic-bezier(0.77, 0, 0.17, 1.02)` | Hover 专用 | **圆形伪元素填充 Hover**（`::before` 从 `scale(0)` 到 `scale(1)`） |

### 2. 色彩系统（日系扁平 MG 撞色板）

- **主深蓝（暗底/文字）**：`#283c5f`、`#43445b`、`#444d5a`
- **奶油米黄（画布/卡片）**：`#faf7d9`、`#fff`、`#eee`
- **珊瑚绯红（强调/警示）**：`#c45c66`、`#c56370`、`#a81e5b`、`#df7d81`
- **松石青绿（交互/Hover）**：`#4aa9a4`、`#8fcdda`
- **芥末青柠（点缀/装饰）**：`#c3ce5f`、`#c7d35e`、`#ebcb8b`、`#f2c047`

---

## 三、全量 114 个 `@keyframes` 分模块索引

完整 CSS 定义见 [`keyframes.css`](./keyframes.css)。

| 模块 | 数量 | 核心 `@keyframes` 列表 | 动效技法说明 |
| :--- | :---: | :--- | :--- |
| **00. 基础原子（Primitives）** | 11 | `fadein`, `fadeout`, `turn1`, `-turn1`, `slide-right`, `slide-left`, `slide-top`, `slide-bottom`, `width0-100per`, `height0-100per`, `scale0-1` | 通用原子动画，配合不同 `delay` 与 `cubic-bezier` 组合出 80% 的基础入场/退场 |
| **01. 全局几何特效（Global Effects）** | 5 | `effect-1__scale`, `effect-2__slide`, `effect-3__show-circle`, `effect-3__show-line-1`, `effect-3__show-line-2` | 圆形脉冲扩散、对角线滑扫、中心放射圆环 + 十字线条爆发 |
| **02. 章节过场取景器（Version View）** | 6 | `version-view__show-frame-1..4`, `version-view__show-text-1..2` | 蓝图网格背景 + 四角 L 形取景框展开 + 四条边框线接力绘制 + 居中双色块遮罩揭示文字（见 [`03-version-view-grid.png`](./screenshots/03-version-view-grid.png)） |
| **03. 序幕（Prologue）** | 8 | `prologue__bg`, `prologue__bloom-flower`, `prologue__show-search-btn`, `prologue__turn-search-wrapper`, `prologue__scale-box`, `prologue__input-word`, `prologue__input-word__sp`, `prologue__end` | 居中圆形画布展开 → 倾斜搜索框旋转摆正 → 两侧星花绽放 → 模拟打字机输入宽度递增 → 全屏缩放转场（见 [`02-prologue-searchbar.png`](./screenshots/02-prologue-searchbar.png)） |
| **04. Version 1（剪影与旋转舞台）** | 9 | `version-1__fail-bg`, `version-1__fail-bg__sp`, `version-1__show-bg-img`, `version-1__show-silhouette`, `version-1__rotate-stage`, `version-1__slide-line`, `version-1__show-label-2`, `version-1__show-word`, `version-1__end` | 背景坠落 + 大圆弧环绕 + 居中方形视口剪影缩放显现 + 舞台整体旋转 + 放射刻度圆环（见 [`01-version-1-silhouette.png`](./screenshots/01-version-1-silhouette.png)） |
| **05. Version 2（弹球与光柱）** | 5 | `version-2__bg`, `version-2__fail-ball`, `version-2__rotate-bar`, `version-2__light`, `version-2__height-line` | 球体下落、旋转横条、扫光束、垂直线条高度伸展、海报多列快门切换 |
| **06. Version 3（魔盒爆裂与双舞台）** | 19 | `version-3__show-block-1/2`, `rotate-block`, `open-box`, `close-box`, `box-effect`, `up-ball`, `down-ball`, `scale-bg`, `stage-1-end`, `fly-ball`, `blast-ball`, `show-stage-2-frame`, `slide-line-1/2`, `rotate-bg`, `rotate-char`, `verison-3__show-mazitenshi`, `verison-3__hidden-mazitenshi` | 方块拼接旋转 → 盒盖开合释放能量球 → 球体飞跃爆裂全屏缩放 → 第二舞台框架展开与角色旋转登场 |
| **07. Version 4（四象限与星芒）** | 12 | `version-4__rotate-bg-1/2`, `move-block-1..4`, `move-char-1/2`, `show-star`, `hidden-star`, `stage-1-end`, `turn-bar` | 双层背景反向旋转 + 四方向色块对撞 + 星芒闪烁 + 条带翻转 |
| **08. Version 5（泼墨弹跳与变色）** | 13 | `version-5__fail-paint`, `bound-1..4`, `color-1..4`, `move-1..3`, `jump-eriri` | 顶部油漆滴落 + 四段物理弹跳曲线 + 落地瞬间触发背景/色块同步变色 + 角色跳跃 |
| **09. Version 6（多段快门与角色滑入）** | 11 | `version-6__show-shutter`, `hidden-shutter`, `slide-char-1..4`, `show-char`, `down-shutter-1/2`, `hidden-shutter-1/2` | 四分屏角色交替滑入 + 上下双层百叶快门（Shutter）高速开合切场 |
| **10. 终章主视觉（Last Chapter）** | 3 | `last-chapter__show-frame`, `last-chapter__show-logo`, `last-chapter__show-decoration` | 缝线虚线外框展开 + 悬挂星星/弯月垂落摆动 + 中央弯月与主 Logo 弹入（见 [`04-last-chapter-landing.png`](./screenshots/04-last-chapter-landing.png)） |
| **11. 侧边菜单抽屉（Menu）** | 5 | `menu__rotate-icon`, `menu__close`, `menu__show-space-bg`, `menu__show-nav`, `menu__down-word` | 左侧波点大字母背景展开 + 右侧抽屉滑入 + 胶囊导航项逐条淡入上浮 + 关闭图标旋转（见 [`05-menu-drawer.png`](./screenshots/05-menu-drawer.png)） |
| **12. 内容子页（Pages & Profile）** | 7 | `page__show-frame`, `page__show-title`, `page__show-project`, `page__show-sub-title`, `page__down-decoration`, `page__rotate-decoration`, `profile-page__jump` | 子页双色顶底栏 + 缝线圆角框展开 + 错位双框标题揭示 + 垂直悬挂细线落下 + 头像弹跳（见 [`06-subpage-profile.png`](./screenshots/06-subpage-profile.png)） |

---

## 四、11 条交互微动效（`transition`）

完整规则见 [`animations-and-transitions.css`](./animations-and-transitions.css)：

1. **圆形扩散 Hover 按钮（`.last-chapter__sns-nav a::before` & `.last-chapter__menu-btn::before`）**
   - 伪元素 `::before` 预设 `transform: scale(0); border-radius: 50%; transition: all .35s cubic-bezier(0.77, 0, 0.17, 1.02)`，Hover 时 `scale(1)` 从中心爆发填满按钮，同时图标颜色同步过渡。
2. **右上角贴边圆形关闭按钮（`.menu__close-btn` / `.page__close-btn`）**
   - 初始 `transform: translateX(100%)`，进入页面/打开抽屉后 `transition: all .5s~.6s ease` 滑入并附带旋转 icon。
3. **导航胶囊项与内容卡片 Hover（`.menu__box .nav a` / `.memories-page__content .content` / `.product-page__content .content .inner` / `.profile-page__table .link-btn`）**
   - 统一的 `0.3s ~ 0.6s ease` 背景色/透明度/位移平滑过渡。

---

## 五、给 `lilyco-ui` 的落地借鉴建议

1. **动效曲线预设（`web/src/styles.css`）**：引入 `--ease-whip: cubic-bezier(0.99, 0.01, 0, 1.01)`、`--ease-snap: cubic-bezier(0.96, 0.01, 0.01, 1)`、`--ease-ripple: cubic-bezier(0.77, 0, 0.17, 1.02)`，比浏览器默认 `ease-in-out` 更有高级商业 UI 与 MG 质感。
2. **取景器 / 边框接力揭示（Viewfinder Reveal）**：复刻 `version-view` 的「四角 L 形括号 + 四边线错峰绘制 + 色块遮罩擦除」模式，非常适合用于 `lilyco-ui` 的 `MetallicPassCard` 入场、英雄区首屏揭示或模态框高级过渡。
3. **中心放射 Hover 按钮（Radial Fill Button）**：复刻 `.last-chapter__sns-nav a::before` 的 `scale(0) -> scale(1)` + `cubic-bezier(0.77, 0, 0.17, 1.02)`，零 JS、GPU 合成层渲染（仅 `transform`），可直接封装为通用按钮交互变体。
4. **纯 CSS 编排 + `onAnimationEnd` 状态机**：对于引导页、支付成功庆祝动效、骨架屏切换等线性多段动画，优先用 CSS `@keyframes` + `animation-delay` 编排，React 仅监听末尾节点的 `onAnimationEnd` 推进状态，零主线程开销。
