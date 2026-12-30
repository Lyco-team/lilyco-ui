import { CommandPalette, commandLabels } from "../clarity";
import { motionGuide } from "./motionGuide";
import { exactGuide } from "./exactGuide";
import { useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  CreditCard,
  Github,
  Layers,
  Menu,
  Moon,
  Sliders,
  Sparkles,
  Sun,
  Table2,
  Terminal,
  TrendingUp,
  Wand2,
  X,
  Cpu,
  BookOpen,
  Command as CommandIcon,
  PanelsTopLeft,
} from "lucide-react";
import {
  CowardlyWitchShowcase,
  CrossFlashBurst,
  EntitlementMatrix,
  LightBeamStage,
  MagicBoxStage,
  MetallicPassCard,
  PaintBounceStage,
  QuadrantCollideStage,
  RadialFillButton,
  RadialSparkBurst,
  ResponsiveCheckoutModal,
  RingRippleBurst,
  ShutterWipe,
  SplitShutterStage,
  StitchedFrame,
  ViewfinderReveal,
  type PassCardTier,
} from "../index";
import {
  EXACT_UNITS,
  ExactComponentStage,
  type ExactUnitId,
} from "./ExactComponentInspector";
import {
  OPENUI_PRESETS,
  OpenUIShowcase,
  lilycoOpenUILibrary,
} from "./OpenUIShowcase";
import { DataVizShowcase } from "./DataVizShowcase";
import dataVizShowcaseSource from "./DataVizShowcase.tsx?raw";
import openuiShowcaseSource from "./OpenUIShowcase.tsx?raw";
import metallicPassCardSource from "../components/MetallicPassCard.tsx?raw";
import responsiveCheckoutSource from "../components/ResponsiveCheckoutModal.tsx?raw";
import entitlementMatrixSource from "../components/EntitlementMatrix.tsx?raw";
const motionSources = import.meta.glob<string>("../components/motion/*.tsx", { query:"?raw", import:"default", eager:true });

const demos = [
  { id: "data-viz", label: "数据可视化 · Excel/树图/饼图/折线", icon: TrendingUp },
  { id: "pass-card", label: "3D 金属会员卡", icon: CreditCard },
  { id: "checkout-modal", label: "响应式买卡收银台", icon: Layers },
  { id: "entitlement-matrix", label: "自适应权益矩阵", icon: Table2 },
  { id: "cowardly-witch", label: "魔女 1:1 复刻 + 拆解组件", icon: Wand2 },
  { id: "openui", label: "OpenUI 生成式 UI", icon: Cpu },
] as const;

type DemoId =
  | "data-viz"
  | "pass-card"
  | "checkout-modal"
  | "entitlement-matrix"
  | "cowardly-witch"
  | "openui";
type WitchAtomPreview =
  | "exact"
  | "full"
  | "effects-123"
  | "viewfinder"
  | "v2-beam"
  | "v3-box"
  | "v4-quad"
  | "v5-paint"
  | "v6-split"
  | "shutter"
  | "radial-btn"
  | "stitched";
type CodeTab = "usage" | "source" | "install";

const TIERS: { id: PassCardTier; label: string; dot: string }[] = [
  { id: "black", label: "Black Ultra", dot: "bg-[#141417] border-[#D4AF37]" },
  { id: "gold", label: "Satin Gold", dot: "bg-[#C4A364] border-[#F3E5C3]" },
  { id: "silver", label: "Titanium Silver", dot: "bg-[#CFD3DB] border-white" },
  { id: "white", label: "Ceramic White", dot: "bg-[#F5F6F8] border-[#D4D7DD]" },
];

export function PlaygroundApp() {
  const [dark, setDark] = useState(true);
  const selected = new URLSearchParams(location.search).get("component");
  const requestedDemo = new URLSearchParams(location.search).get("demo");
  const initial = EXACT_UNITS.find(unit=>unit.id===selected);
  const initialDemo: DemoId =
    initial
      ? "cowardly-witch"
      : demos.some((d) => d.id === requestedDemo)
        ? (requestedDemo as DemoId)
        : "data-viz";
  const [demo, setDemo] = useState<DemoId>(initialDemo);
  const [codeTab, setCodeTab] = useState<CodeTab>("usage");
  const [copied, setCopied] = useState(false);

  // Live editable MetallicPassCard props (积木式实时调参)
  const [tier, setTier] = useState<PassCardTier>("black");
  const [title, setTitle] = useState("Ultra 高级会员 · 独享家宽");
  const [brandMonogram, setBrandMonogram] = useState("L42");
  const [holder, setHolder] = useState("DEDICATED RESIDENTIAL IP");
  const [cardNo, setCardNo] = useState("BPRO-8888-ULTR-2026");
  const [expiresText, setExpiresText] = useState("¥120 / 月起");
  const [quotaText, setQuotaText] = useState("1000 GB");
  const [actionLabel, setActionLabel] = useState("立即开通");
  const [compact, setCompact] = useState(false);

  // Live ResponsiveCheckoutModal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCycle, setSelectedCycle] = useState<"1m" | "3m" | "1y">("1m");

  // Live EntitlementMatrix props
  const [col1, setCol1] = useState("Plus 会员");
  const [col2, setCol2] = useState("Pro 会员");
  const [col3, setCol3] = useState("Ultra 会员");

  // Live Cowardly Witch Motion Replica props
  const [witchMode, setWitchMode] = useState<WitchAtomPreview>("exact");
  const [exactUnit, setExactUnit] = useState<ExactUnitId>(initial?.id??"all");
  const [exactVersionNum, setExactVersionNum] = useState<"1" | "2" | "3" | "4" | "5" | "6">("1");
  const [witchAutoAdvance, setWitchAutoAdvance] = useState(true);
  const [witchTitle, setWitchTitle] = useState("臆病な魔女 × lilyco");
  const [witchTagline, setWitchTagline] = useState("纯 CSS 编排动效 · 模块化可复用组件复刻");
  const [atomReplay, setAtomReplay] = useState(0);

  // Live OpenUI Showcase props
  const [openuiPreset, setOpenuiPreset] = useState(OPENUI_PRESETS[0].id);
  const [openuiCode, setOpenuiCode] = useState(OPENUI_PRESETS[0].lang);

  // Mobile M3 "More" navigation bottom sheet state
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  const activeExactMeta = useMemo(
    () => EXACT_UNITS.find((u) => u.id === exactUnit) ?? EXACT_UNITS[0],
    [exactUnit],
  );

  function toggleTheme() {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      document.documentElement.setAttribute("data-mode", next ? "dark" : "light");
      return next;
    });
  }

  const generatedUsage = useMemo(() => {
    if (demo === "pass-card") {
      return `import { MetallicPassCard } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function Example() {
  return (
    <MetallicPassCard
      tier="${tier}"
      brandMonogram="${brandMonogram}"
      title="${title}"
      holder="${holder}"
      cardNo="${cardNo}"
      expiresText="${expiresText}"
      quotaText="${quotaText}"
      actionLabel="${actionLabel}"${compact ? "\n      compact" : ""}
      onClick={() => console.log("Open checkout")}
    />
  );
}`;
    }
    if (demo === "checkout-modal") {
      return `import { useState } from "react";
import { MetallicPassCard, ResponsiveCheckoutModal } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function CheckoutExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MetallicPassCard
        tier="${tier}"
        title="${title}"
        holder="${holder}"
        cardNo="${cardNo}"
        expiresText="${expiresText}"
        quotaText="${quotaText}"
        actionLabel="${actionLabel}"
        onClick={() => setOpen(true)}
      />
      <ResponsiveCheckoutModal
        open={open}
        onClose={() => setOpen(false)}
        title="${title}"
        subtitle="桌面端垂直居中双栏 · 移动端紧凑 3D 金属卡一屏直达支付"
        desktopPreview={
          <MetallicPassCard
            tier="${tier}"
            title="${title}"
            holder="${holder}"
            cardNo="${cardNo}"
            expiresText="${expiresText}"
            quotaText="${quotaText}"
          />
        }
        mobilePreview={
          <MetallicPassCard
            tier="${tier}"
            title="${title}"
            holder="${holder}"
            cardNo="${cardNo}"
            expiresText="${expiresText}"
            quotaText="${quotaText}"
            compact
          />
        }
      >
        {/* 在此组合你的 shadcn/ui 周期选择与支付按钮 */}
      </ResponsiveCheckoutModal>
    </>
  );
}`;
    }
    if (demo === "cowardly-witch") {
      if (witchMode === "exact") {
        return exactUnit === "VersionView" ? activeExactMeta.usage.replace(/version="[1-6]"/, `version="${exactVersionNum}"`) : activeExactMeta.usage;
      }
      if (witchMode !== "full") return motionGuide(witchMode).code;
      return `import {
  CowardlyWitchShowcase,
  // 也可按需单独引入 17 个轻量动效原语（零 1.2MB 样式负担）：
  // RingRippleBurst, RadialSparkBurst, CrossFlashBurst,
  // ViewfinderReveal, RadialFillButton, ShutterWipe, StitchedFrame, PolkaDrawer
} from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

export function MotionDemo() {
  return (
    <CowardlyWitchShowcase
      brandTitle="${witchTitle}"
      brandTagline="${witchTagline}"
      autoAdvance={${witchAutoAdvance}}
    />
  );
}`;
    }
    if (demo === "openui") {
      return `import { createLibrary, defineComponent, Renderer } from "@openuidev/react-lang";
import { z } from "zod/v4";
import { MetallicPassCard, IrisScene, ViewfinderReveal, RadialFillButton } from "@lyco-team/lilyco-ui";
import "@lyco-team/lilyco-ui/styles.css";

// 1. 注册 @lyco-team/lilyco-ui 组件到 OpenUI Library
// 2. 用 library.prompt() 生成 LLM System Prompt
// 3. 将模型流式返回的 OpenUI Lang 传给 <Renderer />：
const response = \`${openuiCode}\`;

export function OpenUIDemo() {
  return <Renderer library={lilycoOpenUILibrary} response={response} />;
}`;
    }
    if (demo === "data-viz") {
      return `import { LilycoProvider } from "@lyco-team/lilyco-ui";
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
import "@lyco-team/lilyco-ui/data-viz.css";`;
    }
    return `import { EntitlementMatrix } from "@lyco-team/lilyco-ui";

export function MatrixExample() {
  return (
    <EntitlementMatrix
      featureHeader="权益项目"
      columns={[
        { id: "plus", label: "${col1}" },
        { id: "pro", label: "${col2}", accentClass: "text-emerald-500" },
        { id: "ultra", label: "${col3}", accentClass: "text-amber-500" },
      ]}
      rows={[
        { label: "月度流量", values: ["100 GB", "220 GB", "1000 GB"] },
        { label: "设备上限", values: ["3 台", "5 台", "10 台"] },
        { label: "IP 类型", values: ["高速多区", "最高优先级", "独享住宅静态 IP"] },
      ]}
    />
  );
}`;
  }, [
    demo,
    tier,
    brandMonogram,
    title,
    holder,
    cardNo,
    expiresText,
    quotaText,
    actionLabel,
    compact,
    col1,
    col2,
    col3,
    witchMode,
    activeExactMeta,
    exactVersionNum,
    exactUnit,
    witchTitle,
    witchTagline,
    witchAutoAdvance,
    openuiCode,
  ]);

  const activeSource = useMemo(() => {
    if (demo === "data-viz") return dataVizShowcaseSource;
    if (demo === "pass-card") return metallicPassCardSource;
    if (demo === "checkout-modal") return responsiveCheckoutSource;
    if (demo === "openui") return openuiShowcaseSource;
    if (demo === "cowardly-witch") {
      if (witchMode === "exact") return activeExactMeta.source;
      const files = witchMode === "full" ? ["CowardlyWitchShowcase"] : motionGuide(witchMode).files;
      return files.map(name => "// "+name+".tsx\n"+motionSources["../components/motion/"+name+".tsx"]).join("\n");
    }
    return entitlementMatrixSource;
  }, [demo, witchMode, activeExactMeta]);

  const installSnippet = `# React 19 项目，从本地打包文件安装（在 web 内执行 npm run build:lib 和 npm pack）
npm install ./lyco-team-lilyco-ui-0.5.1.tgz lucide-react react-parallax-tilt vaul${demo==="openui"?" @openuidev/react-lang zod@4":""}
${demo==="cowardly-witch"&&witchMode==="exact"&&exactUnit.startsWith("Moonlight")?"# 仅需 moonlight.css，父容器设 position:relative 和明确高度。":"# 使用 Tailwind v4 时，在应用 CSS 中添加 @source \"../node_modules/@lyco-team/lilyco-ui/dist-lib\"。"}

# 切到「使用代码 (TSX)」复制组件和对应 CSS 的导入代码。
# 单文件源码展示只用于阅读，依赖的子组件与样式需一同保留。`;

  const displayedCode =
    codeTab === "usage"
      ? generatedUsage
      : codeTab === "source"
      ? activeSource
      : installSnippet;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(displayedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div data-mode={dark ? "dark" : "light"} className="min-h-dvh flex flex-col bg-background text-foreground pb-[calc(76px+env(safe-area-inset-bottom))] sm:pb-0">
      {/* Studio Top Bar (MD3 Small App Bar: 64dp on mobile, preserved desktop layout) */}
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-14 max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="hidden min-[360px]:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-xs">
              UI
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-[18px] leading-6 min-[360px]:text-[22px] min-[360px]:leading-7 sm:text-sm sm:leading-5 sm:font-bold tracking-tight flex items-center gap-1.5 whitespace-nowrap">
                <span className="truncate">
                  <span className="sm:hidden">Lilyco UI</span>
                  <span className="hidden sm:inline">@lyco-team/lilyco-ui</span>
                </span>
                <span className="hidden sm:inline-flex rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] leading-4 font-mono text-emerald-500">
                  v{__LYCO_VERSION__}
                </span>
              </div>
              <div className="hidden sm:block text-xs text-muted-foreground truncate">
                高效信息展示 · 高级感 React + shadcn/ui 交互组件工坊
              </div>
            </div>
          </div>

          <div className="pg-header-search hidden sm:flex">
            <CommandPalette mode={dark?"dark":"light"} labels={commandLabels.zh} triggerLabel="搜索" historyKey="lyco.studio.recent"
              commands={[
                ...demos.map(({id,label,icon:Icon})=>({id,label,group:"组件",icon:<Icon/>,run:()=>setDemo(id)})),
                {id:"clarity",label:"Clarity 命令面板",group:"指南",run:()=>location.assign("?guide=clarity")},
                {id:"moji",label:"墨页设计规范",group:"指南",run:()=>location.assign("?guide=moji")},
                {id:"plans",label:"套餐档位卡片",group:"指南",run:()=>location.assign("?guide=plans")},
                {id:"theme",label:"切换明暗主题",group:"偏好",run:toggleTheme}
              ]}/>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="pg-header-search sm:hidden">
              <CommandPalette mode={dark?"dark":"light"} labels={commandLabels.zh} triggerLabel="搜索" historyKey="lyco.studio.recent"
                commands={[
                  ...demos.map(({id,label,icon:Icon})=>({id,label,group:"组件",icon:<Icon/>,run:()=>setDemo(id)})),
                  {id:"clarity",label:"Clarity 命令面板",group:"指南",run:()=>location.assign("?guide=clarity")},
                  {id:"moji",label:"墨页设计规范",group:"指南",run:()=>location.assign("?guide=moji")},
                  {id:"plans",label:"套餐档位卡片",group:"指南",run:()=>location.assign("?guide=plans")},
                  {id:"theme",label:"切换明暗主题",group:"偏好",run:toggleTheme}
                ]}/>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="切换明暗主题"
              className="inline-flex h-12 w-12 sm:h-10 sm:w-10 items-center justify-center rounded-full sm:rounded-lg border bg-card hover:bg-accent cursor-pointer"
            >
              {dark ? <Sun className="h-5 w-5 sm:h-4 sm:w-4" /> : <Moon className="h-5 w-5 sm:h-4 sm:w-4" />}
            </button>
            <a
              href="https://github.com/Lyco-team/lilyco-ui"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-12 w-12 sm:h-10 sm:w-auto items-center justify-center gap-1.5 rounded-full sm:rounded-lg border bg-card sm:px-3 text-xs font-medium hover:bg-accent"
            >
              <Github className="h-5 w-5 sm:hidden" aria-hidden />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Component Picker Strip (desktop & tablet; mobile uses M3 Expressive bottom nav bar) */}
      <div className="hidden sm:block border-b bg-card/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-2.5">
          {demos.map(({ id, label, icon: Icon }) => {
            const active = demo === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setDemo(id)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                    : "bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
          <a href="?guide=clarity" className="inline-flex min-h-10 items-center rounded-lg border bg-card px-3 text-xs sm:text-sm font-medium hover:bg-accent">Clarity 命令面板 ↗</a>
          <a
            href="?guide=moji"
            className="inline-flex min-h-10 items-center rounded-lg border bg-card px-3 text-xs sm:text-sm font-medium hover:bg-accent"
          >
            墨页设计规范 ↗
          </a>
        </div>
      </div>

      {/* Main 2-Column Studio Workspace */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-4 sm:gap-5 px-4 py-4 lg:grid-cols-12">
        {/* Left: Live Interactive Stage */}
        <section className="lg:col-span-7 flex flex-col gap-4 min-w-0">
          <div className="stage-grid relative flex min-h-[300px] sm:min-h-[420px] flex-col items-center justify-center gap-3 rounded-2xl border bg-card/60 p-4 sm:p-8">
            <div className="self-start inline-flex items-center gap-1.5 rounded-full border bg-background/90 px-3 py-1 text-xs leading-4 text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              <span>实时交互预览（支持 3D 视差）</span>
            </div>

            {demo === "pass-card" && (
              <div className="w-full max-w-[360px] py-2">
                <MetallicPassCard
                  tier={tier}
                  brandMonogram={brandMonogram}
                  title={title}
                  holder={holder}
                  cardNo={cardNo}
                  expiresText={expiresText}
                  quotaText={quotaText}
                  actionLabel={actionLabel}
                  compact={compact}
                  onClick={() => setModalOpen(true)}
                />
              </div>
            )}

            {demo === "checkout-modal" && (
              <div className="w-full max-w-[360px] space-y-4 py-2 text-center">
                <MetallicPassCard
                  tier={tier}
                  brandMonogram={brandMonogram}
                  title={title}
                  holder={holder}
                  cardNo={cardNo}
                  expiresText={expiresText}
                  quotaText={quotaText}
                  actionLabel="点击弹出收银台"
                  onClick={() => setModalOpen(true)}
                />
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  预览桌面居中 / 手机一屏收银台
                </button>
              </div>
            )}

            {demo === "entitlement-matrix" && (
              <div className="w-full py-2">
                <EntitlementMatrix
                  featureHeader="权益项目"
                  columns={[
                    { id: "plus", label: col1 },
                    { id: "pro", label: col2, accentClass: "text-emerald-500" },
                    { id: "ultra", label: col3, accentClass: "text-amber-500" },
                  ]}
                  rows={[
                    { label: "月度流量", values: ["100 GB", "220 GB", "1000 GB"] },
                    { label: "同时在线设备", values: ["3 台", "5 台", "10 台"] },
                    { label: "线路 / IP", values: ["多区高速", "最高优先级", "独享住宅静态 IP"] },
                    { label: "生态福利", values: ["免费漫画+音乐", "免费漫画+音乐", "全部福利+1对1"] },
                  ]}
                />
              </div>
            )}

            {demo === "data-viz" && (
              <DataVizShowcase mode={dark ? "dark" : "light"} />
            )}

            {demo === "openui" && (
              <OpenUIShowcase
                presetId={openuiPreset}
                customCode={openuiCode}
                onCodeChange={setOpenuiCode}
                mode={dark ? "dark" : "light"}
              />
            )}

            {demo === "cowardly-witch" && (
              <div className="w-full py-2">
                {witchMode === "exact" && (
                  <ExactComponentStage
                    unit={exactUnit}
                    autoAdvance={witchAutoAdvance}
                    replayKey={atomReplay}
                    versionNum={exactVersionNum}
                    onReplay={() => setAtomReplay((n) => n + 1)}
                  />
                )}
                {witchMode === "full" && (
                  <CowardlyWitchShowcase
                    brandTitle={witchTitle}
                    brandTagline={witchTagline}
                    autoAdvance={witchAutoAdvance}
                  />
                )}
                {witchMode === "effects-123" && (
                  <div
                    key={atomReplay}
                    className="relative grid min-h-[420px] sm:h-[420px] w-full grid-cols-1 sm:grid-cols-3 overflow-hidden rounded-2xl border bg-[#283c5f]"
                  >
                    <div className="relative flex min-h-[180px] flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-white/10 p-4">
                      <RingRippleBurst color1="#faf7d9" color2="#283c5f" size={120} loop />
                      <span className="mt-3 font-mono text-xs text-[#faf7d9]">
                        Effect 1 · RingRippleBurst
                      </span>
                    </div>
                    <div className="relative flex min-h-[180px] flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-white/10 p-4">
                      <RadialSparkBurst color="#f2c047" size={120} loop />
                      <span className="mt-3 font-mono text-xs text-[#faf7d9]">
                        Effect 2 · RadialSparkBurst
                      </span>
                    </div>
                    <div className="relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden p-4">
                      <CrossFlashBurst color="#4aa9a4" loop />
                      <span className="relative z-10 mt-24 font-mono text-xs text-[#faf7d9]">
                        Effect 3 · CrossFlashBurst
                      </span>
                    </div>
                  </div>
                )}
                {witchMode === "viewfinder" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <ViewfinderReveal
                      title="LILYCO UI"
                      subtitle="VIEWFINDER REVEAL PRIMITIVE"
                    />
                  </div>
                )}
                {witchMode === "v2-beam" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <LightBeamStage />
                  </div>
                )}
                {witchMode === "v3-box" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <MagicBoxStage />
                  </div>
                )}
                {witchMode === "v4-quad" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <QuadrantCollideStage />
                  </div>
                )}
                {witchMode === "v5-paint" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <PaintBounceStage />
                  </div>
                )}
                {witchMode === "v6-split" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <SplitShutterStage />
                  </div>
                )}
                {witchMode === "shutter" && (
                  <div key={atomReplay} className="h-[420px] w-full overflow-hidden rounded-2xl border">
                    <ShutterWipe strips={4} direction="vertical">
                      <div className="flex h-full w-full items-center justify-center bg-[#283c5f] font-mono text-lg font-bold tracking-widest text-[#faf7d9]">
                        SHUTTER WIPE REVEALED
                      </div>
                    </ShutterWipe>
                  </div>
                )}
                {witchMode === "radial-btn" && (
                  <div className="flex h-[320px] flex-wrap items-center justify-center gap-4 rounded-2xl border bg-[#283c5f] p-6">
                    <RadialFillButton variant="pill" fillColor="#4aa9a4">
                      中心扩散主按钮
                    </RadialFillButton>
                    <RadialFillButton variant="pill" fillColor="#c45c66">
                      珊瑚强调色
                    </RadialFillButton>
                    <RadialFillButton
                      variant="circle"
                      fillColor="#c3ce5f"
                      icon={<Sparkles className="h-4 w-4" />}
                    />
                    <RadialFillButton
                      variant="square"
                      fillColor="#4aa9a4"
                      icon={<Wand2 className="h-5 w-5" />}
                    />
                  </div>
                )}
                {witchMode === "stitched" && (
                  <div key={atomReplay} className="h-[380px] w-full overflow-hidden rounded-2xl border bg-[#283c5f]">
                    <StitchedFrame
                      borderColor="#faf7d9"
                      topBarColor="#c45c66"
                      bottomBarColor="#c3ce5f"
                      rounded
                      ornaments={[
                        { id: "s1", left: "18%", length: 90, kind: "star" },
                        { id: "s2", left: "80%", length: 120, kind: "moon" },
                      ]}
                    >
                      <div className="flex h-full items-center justify-center text-sm font-bold tracking-widest text-[#faf7d9]">
                        STITCHED FRAME + HANGING ORNAMENTS
                      </div>
                    </StitchedFrame>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Live Code Export Panel */}
          <div className="overflow-hidden rounded-2xl border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "usage", label: "使用代码 (TSX)", icon: Code2 },
                    { id: "source", label: "组件源码", icon: Layers },
                    { id: "install", label: "安装指引", icon: Terminal },
                  ] as const
                ).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCodeTab(id)}
                    className={`inline-flex h-12 sm:h-9 items-center gap-1.5 rounded-lg px-3 sm:px-2.5 text-xs font-medium cursor-pointer ${
                      codeTab === id
                        ? "bg-background text-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-12 sm:h-9 items-center gap-1.5 rounded-full sm:rounded-lg bg-emerald-600 px-4 sm:px-3 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "已复制" : "一键复制"}
              </button>
            </div>
            <pre className="max-h-[300px] overflow-auto p-4 text-xs leading-relaxed font-mono text-foreground/90">
              <code data-example="active">{displayedCode}</code>
            </pre>
          </div>
        </section>

        {/* Right: Live Props & Style Customizer (积木参数面板) */}
        <aside className="lg:col-span-5 rounded-2xl border bg-card p-4 sm:p-5 space-y-4 h-fit">
          <div className="flex items-center gap-2 border-b pb-3">
            <Sliders className="h-4 w-4 text-emerald-500" />
            <div>
              <div className="font-semibold text-sm">实时参数与样式配置器</div>
              <div className="text-xs text-muted-foreground">
                修改任意参数，左侧预览与 TSX 代码实时同步生成
              </div>
            </div>
          </div>

          {demo === "pass-card" || demo === "checkout-modal" ? (
            <div className="space-y-3.5">
              {/* Tier Palette Picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  金属材质主题 (`tier`)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TIERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item.id)}
                      className={`flex min-h-12 sm:min-h-11 items-center gap-2 rounded-xl border px-3 text-xs font-medium cursor-pointer ${
                        tier === item.id
                          ? "border-emerald-500 bg-emerald-500/10 text-foreground"
                          : "bg-background text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      <span className={`h-3.5 w-3.5 rounded-full border ${item.dot}`} />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">标题 (`title`)</span>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">品牌徽标 (`brandMonogram`)</span>
                  <input
                    value={brandMonogram}
                    onChange={(e) => setBrandMonogram(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm font-mono"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">卡号 (`cardNo`)</span>
                  <input
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm font-mono"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">持卡人/副标 (`holder`)</span>
                  <input
                    value={holder}
                    onChange={(e) => setHolder(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">价格/有效期 (`expiresText`)</span>
                  <input
                    value={expiresText}
                    onChange={(e) => setExpiresText(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">配额胶囊 (`quotaText`)</span>
                  <input
                    value={quotaText}
                    onChange={(e) => setQuotaText(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <label className="space-y-1 text-xs">
                  <span className="text-muted-foreground">按钮文案 (`actionLabel`)</span>
                  <input
                    value={actionLabel}
                    onChange={(e) => setActionLabel(e.target.value)}
                    className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                  />
                </label>
                <label className="flex min-h-12 sm:min-h-10 items-center gap-2 rounded-lg border bg-background px-3 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={compact}
                    onChange={(e) => setCompact(e.target.checked)}
                    className="accent-emerald-500"
                  />
                  <span>紧凑模式 (`compact`)</span>
                </label>
              </div>
            </div>
          ) : demo === "openui" ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs text-muted-foreground">
                  OpenUI Lang 预设场景（基于 @openuidev/react-lang）
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {OPENUI_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setOpenuiPreset(p.id);
                        setOpenuiCode(p.lang);
                      }}
                      className={`min-h-12 sm:min-h-10 cursor-pointer rounded-lg border px-3 text-left text-xs font-medium transition ${
                        openuiPreset === p.id
                          ? "border-emerald-500 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                          : "bg-background text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
                已向 OpenUI Library 注册 6 个 Lilyco 组件：
                <code className="mt-1 block font-mono text-[11px] text-foreground">
                  Stack · PassCard · Matrix · IrisHero · Viewfinder · ActionButton
                </code>
                <span className="mt-2 block">
                  System Prompt 自动生成长度：{lilycoOpenUILibrary.prompt().length} 字符，可直接喂给任意 LLM 流式输出 UI。
                </span>
              </div>
            </div>
          ) : demo === "cowardly-witch" ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs text-muted-foreground">预览模式（整站复刻 / 原子拆解）</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: "exact", label: "精确版与独立图层 (17 项)" },
                      { id: "full", label: "商业化抽象版 (9 章)" },
                      { id: "effects-123", label: "Effect 1/2/3 特效原语" },
                      { id: "viewfinder", label: "ViewfinderReveal" },
                      { id: "v2-beam", label: "V2 LightBeam (2段)" },
                      { id: "v3-box", label: "V3 MagicBox (2段)" },
                      { id: "v4-quad", label: "V4 Quadrant (2段)" },
                      { id: "v5-paint", label: "V5 PaintBounce (2段)" },
                      { id: "v6-split", label: "V6 SplitShutter" },
                      { id: "shutter", label: "ShutterWipe" },
                      { id: "radial-btn", label: "RadialFillButton" },
                      { id: "stitched", label: "StitchedFrame" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      data-mode-id={item.id}
                      type="button"
                      onClick={() => {
                        setCodeTab("usage");
                        setWitchMode(item.id);
                        setAtomReplay((n) => n + 1);
                      }}
                      className={`min-h-12 sm:min-h-9 cursor-pointer rounded-lg border px-2.5 text-xs font-medium transition ${
                        witchMode === item.id
                          ? "border-emerald-500 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                          : "bg-background text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {witchMode !== "exact" && <p className="text-sm text-muted-foreground">{witchMode==="full"?"品牌故事连续播放。传入品牌标题与副标题，按需关闭自动推进。":motionGuide(witchMode).scene}</p>}
              {witchMode === "exact" ? (
                <div className="space-y-3 border-t pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      精确版组件与独立图层
                    </span>
                    <span className="font-mono text-[10px] text-emerald-500">
                      {activeExactMeta.file}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {EXACT_UNITS.map((u) => (
                      <button
                        key={u.id}
                        data-unit={u.id}
                        aria-pressed={exactUnit===u.id}
                        type="button"
                        onClick={() => {
                          setCodeTab("usage");
                          setExactUnit(u.id);
                          setAtomReplay((n) => n + 1);
                        }}
                        className={`min-h-11 sm:min-h-8 cursor-pointer rounded-lg border px-2 text-xs font-mono transition ${
                          exactUnit === u.id
                            ? "border-emerald-500 bg-emerald-500/15 font-bold text-emerald-600 dark:text-emerald-400"
                            : "bg-background text-muted-foreground hover:bg-accent"
                        }`}
                      >
                        {u.label}
                      </button>
                    ))}
                  </div>
                  <p className="rounded-lg bg-muted/50 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
                    {activeExactMeta.summary}
                  </p>

                  <dl className="space-y-2 text-xs leading-relaxed" aria-label="组件接入指南">
                    {exactGuide[exactUnit].map((text,i)=><div key={i}>
                      <dt className="font-semibold">{["适用场景","接入步骤","使用边界"][i]}</dt>
                      <dd className="text-muted-foreground">{text}</dd>
                    </div>)}
                  </dl>
                  <a className="inline-flex min-h-11 sm:min-h-0 items-center text-xs underline" href={"?component="+exactUnit}>打开当前组件的独立链接</a>
                  {exactUnit === "VersionView" && (
                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground">VersionView 版本号 (1~6)</span>
                      <div className="grid grid-cols-6 gap-1">
                        {(["1", "2", "3", "4", "5", "6"] as const).map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => {
                              setExactVersionNum(v);
                              setAtomReplay((n) => n + 1);
                            }}
                            className={`min-h-11 sm:min-h-8 cursor-pointer rounded-md border font-mono text-xs ${
                              exactVersionNum === v
                                ? "border-emerald-500 bg-emerald-500/15 font-bold text-emerald-500"
                                : "bg-background text-muted-foreground"
                            }`}
                          >
                            V{v}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {exactUnit === "all" ? (
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={witchAutoAdvance}
                        onChange={(e) => setWitchAutoAdvance(e.target.checked)}
                        className="h-4 w-4 accent-emerald-600"
                      />
                      <span>纯 CSS onAnimationEnd 自动推进章节</span>
                    </label>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAtomReplay((n) => n + 1)}
                      className="w-full min-h-12 sm:min-h-10 cursor-pointer rounded-full sm:rounded-lg bg-emerald-600 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      重播单个组件：{exactUnit}
                    </button>
                  )}
                </div>
              ) : witchMode === "full" ? (
                <>
                  <label className="block space-y-1 text-xs">
                    <span className="text-muted-foreground">终章主标题</span>
                    <input
                      value={witchTitle}
                      onChange={(e) => setWitchTitle(e.target.value)}
                      className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="block space-y-1 text-xs">
                    <span className="text-muted-foreground">终章副标题</span>
                    <input
                      value={witchTagline}
                      onChange={(e) => setWitchTagline(e.target.value)}
                      className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="flex min-h-12 sm:min-h-0 items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={witchAutoAdvance}
                      onChange={(e) => setWitchAutoAdvance(e.target.checked)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span>纯 CSS onAnimationEnd 自动推进章节</span>
                  </label>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setAtomReplay((n) => n + 1)}
                  className="w-full min-h-12 sm:min-h-10 cursor-pointer rounded-full sm:rounded-lg bg-emerald-600 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  重播当前原子组件动效
                </button>
              )}
            </div>
          ) : demo === "data-viz" ? (
            <div className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                支持 6 种视图切换：Excel 电子表格（列字母、排序、筛选、双击编辑、CSV 导出）、折线趋势、环形占比、日期热力图、WAI-ARIA 树状视图与比例矩形树图。
              </p>
              <ul className="space-y-2 text-xs leading-5">
                <li>• 手机端视图选项卡支持横向滑动切换，不折行挤占首屏。</li>
                <li>• 表格区域支持局部横向滑动与首列固定，避免整页横向溢出。</li>
                <li>• 点击卡片右上角可实时切换中英文与快捷键速查面板。</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="block space-y-1 text-xs">
                <span className="text-muted-foreground">档位 1 名称</span>
                <input
                  value={col1}
                  onChange={(e) => setCol1(e.target.value)}
                  className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="text-muted-foreground">档位 2 名称</span>
                <input
                  value={col2}
                  onChange={(e) => setCol2(e.target.value)}
                  className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="text-muted-foreground">档位 3 名称</span>
                <input
                  value={col3}
                  onChange={(e) => setCol3(e.target.value)}
                  className="w-full min-h-12 sm:min-h-10 rounded-lg border bg-background px-3 text-sm"
                />
              </label>
            </div>
          )}
        </aside>
      </main>

      {/* Mobile M3 Expressive Flexible Navigation Bar (< 640px) */}
      <nav aria-label="主导航" className="lyco-m3-navbar pg-m3-navbar sm:hidden">
        {(
          [
            { id: "data-viz", label: "数据", icon: TrendingUp },
            { id: "pass-card", label: "会员卡", icon: CreditCard },
            { id: "checkout-modal", label: "收银台", icon: Layers },
            { id: "entitlement-matrix", label: "矩阵", icon: Table2 },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = demo === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? "page" : undefined}
              data-active={active ? "true" : undefined}
              onClick={() => {
                setDemo(id);
                setMoreSheetOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="lyco-m3-nav-item"
            >
              <span className="lyco-m3-nav-indicator" aria-hidden="true">
                <Icon className="h-6 w-6" strokeWidth={active ? 2.2 : 1.75} />
              </span>
              <span className="lyco-m3-nav-label">{label}</span>
            </button>
          );
        })}
        <button
          type="button"
          aria-expanded={moreSheetOpen}
          data-active={moreSheetOpen || demo === "cowardly-witch" || demo === "openui" ? "true" : undefined}
          onClick={() => setMoreSheetOpen(true)}
          className="lyco-m3-nav-item"
        >
          <span className="lyco-m3-nav-indicator" aria-hidden="true">
            <Menu className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <span className="lyco-m3-nav-label">更多</span>
        </button>
      </nav>

      {/* Mobile MD3 Bottom Sheet for Additional Demos & Guides */}
      {moreSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50 sm:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMoreSheetOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="更多组件与指南"
            className="w-full rounded-t-[28px] border-t bg-card text-card-foreground shadow-2xl px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] space-y-3"
          >
            <div className="mx-auto h-1 w-8 rounded-full bg-muted-foreground/40" aria-hidden="true" />
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[22px] leading-7 font-semibold">更多组件与指南</h2>
              <button
                type="button"
                aria-label="关闭菜单"
                onClick={() => setMoreSheetOpen(false)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full hover:bg-accent cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => {
                  setDemo("cowardly-witch");
                  setMoreSheetOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex min-h-12 items-center gap-3 rounded-2xl border px-4 text-sm font-medium text-left cursor-pointer ${
                  demo === "cowardly-witch" ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-500" : "bg-background hover:bg-accent"
                }`}
              >
                <Wand2 className="h-5 w-5 shrink-0" />
                <span>魔女 1:1 复刻 + 拆解组件</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDemo("openui");
                  setMoreSheetOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex min-h-12 items-center gap-3 rounded-2xl border px-4 text-sm font-medium text-left cursor-pointer ${
                  demo === "openui" ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-500" : "bg-background hover:bg-accent"
                }`}
              >
                <Cpu className="h-5 w-5 shrink-0" />
                <span>OpenUI 生成式 UI</span>
              </button>
              <div className="my-1 border-t" />
              <a
                href="?guide=clarity"
                className="flex min-h-12 items-center gap-3 rounded-2xl border bg-background px-4 text-sm font-medium hover:bg-accent"
              >
                <CommandIcon className="h-5 w-5 shrink-0" />
                <span>Clarity 命令面板指南</span>
              </a>
              <a
                href="?guide=moji"
                className="flex min-h-12 items-center gap-3 rounded-2xl border bg-background px-4 text-sm font-medium hover:bg-accent"
              >
                <BookOpen className="h-5 w-5 shrink-0" />
                <span>墨页设计规范</span>
              </a>
              <a
                href="?guide=moji-kit"
                className="flex min-h-12 items-center gap-3 rounded-2xl border bg-background px-4 text-sm font-medium hover:bg-accent"
              >
                <Layers className="h-5 w-5 shrink-0" />
                <span>Moji Kit 内容组件</span>
              </a>
              <a
                href="?guide=plans"
                className="flex min-h-12 items-center gap-3 rounded-2xl border bg-background px-4 text-sm font-medium hover:bg-accent"
              >
                <PanelsTopLeft className="h-5 w-5 shrink-0" />
                <span>套餐档位卡片</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Live Interactive Checkout Modal Demo */}
      <ResponsiveCheckoutModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={title}
        subtitle="桌面端垂直居中双栏 · 移动端紧凑 3D 金属卡一屏直达支付"
        desktopPreview={
          <MetallicPassCard
            tier={tier}
            brandMonogram={brandMonogram}
            title={title}
            holder={holder}
            cardNo={cardNo}
            expiresText={expiresText}
            quotaText={quotaText}
          />
        }
        mobilePreview={
          <MetallicPassCard
            tier={tier}
            brandMonogram={brandMonogram}
            title={title}
            holder={holder}
            cardNo={cardNo}
            expiresText={expiresText}
            quotaText={quotaText}
            compact
          />
        }
      >
        <div className="space-y-3">
          <div className="text-xs font-medium text-muted-foreground">选择周期</div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "1m", label: "按月", price: "¥120" },
                { id: "3m", label: "按季 9折", price: "¥324" },
                { id: "1y", label: "按年 8折", price: "¥1152" },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCycle(c.id)}
                className={`min-h-12 rounded-xl border p-2 text-left text-xs cursor-pointer ${
                  selectedCycle === c.id
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "hover:bg-accent"
                }`}
              >
                <div className="font-semibold">{c.label}</div>
                <div className="font-mono text-sm font-bold mt-0.5">{c.price}</div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="w-full min-h-12 rounded-full bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-500 cursor-pointer"
          >
            立即开通（演示关闭）
          </button>
        </div>
      </ResponsiveCheckoutModal>
    </div>
  );
}
