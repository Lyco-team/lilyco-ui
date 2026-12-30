import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Layers, Play, Sparkles } from "lucide-react";
import "@openuidev/react-ui/index.css";
import {
  LILYCO_OPENUI_CATALOG,
  Renderer,
  ThemeProvider,
  lilycoOpenUILibrary,
} from "../openui";
import "../iris/iris.css";

export { lilycoOpenUILibrary };

export const OPENUI_PRESETS: { id: string; label: string; lang: string }[] = [
  {
    id: "dashboard",
    label: "OpenUI 图表 + 表格 + Lilyco 卡",
    lang: `root = Stack([header, notice, chart, tbl, card])
header = TextContent("Lilyco42 生态月度增长 · OpenUI 全量组件实渲染", "large-heavy")
notice = Callout("success", "已接入全量 @openuidev/react-ui (70+ 组件)", "图表、可编辑表格、表单、KPI 卡片、Tabs、Steps 与 Lilyco 动效组件可在同一 OpenUI Lang 树中自由混排。")
chart = BarChart(months, [s1, s2], "grouped")
months = ["Q1", "Q2", "Q3", "Q4"]
s1 = Series("Lilyco Desk 装机", [120, 210, 340, 520])
s2 = Series("Lilyco UI 下载", [90, 165, 290, 480])
tbl = Table([Col("模块", mods), Col("协议", lics), Col("状态", states)])
mods = ["OpenUI React UI", "Lilyco Motion", "Cowardly Witch 1:1", "Iris Starry Sky"]
lics = ["MIT", "MIT/Apache-2.0", "MIT/Apache-2.0", "MIT/Apache-2.0"]
states = ["已全量导出", "17 原语", "14 独立组件", "6 套星夜色板"]
card = PassCard("black", "Ultra 独享会员 · OpenUI 实时生成", "GENERATIVE UI PASS", "OPEN-UI-2026-L42", "¥120 / 月起", "1000 GB", "立即开通")`,
  },
  {
    id: "tabs-kpi",
    label: "OpenUI KPI + Tabs",
    lang: `root = Stack([title, tabs])
title = TextContent("OpenUI × Lilyco 架构对比", "large-heavy")
tabs = Tabs([tabOpenUI, tabLilyco])
tabOpenUI = TabItem("openui", "OpenUI 标准组件 (70+)", openuiContent)
tabLilyco = TabItem("lilyco", "Lilyco 动效与奢华卡片", lilycoContent)
openuiContent = [TextContent("内置 BarChart / LineChart / AreaChart / PieChart / RadarChart / ScatterChart / EditableTable / Form / Modal / Steps / Accordion / CardBlocks 等全量组件。"), Callout("info", "一键引入", "import { BarChart, EditableTable, ThemeProvider, lilycoOpenUILibrary } from '@lyco-team/lilyco-ui/openui'")]
lilycoContent = [IrisHero("aurora", "Lilyco42 统一生态 · OpenUI Lang 驱动"), ActionButton("探索 lilyco42.top", "#4aa9a4")]`,
  },
  {
    id: "form-full",
    label: "OpenUI 校验表单",
    lang: `root = Stack([title, form])
title = TextContent("OpenUI 强类型表单 (Form + Select + TextArea)", "large-heavy")
form = Form("contact", btns, [nameField, emailField, planField, msgField])
nameField = FormControl("昵称", Input("name", "输入你的昵称", "text", { required: true, minLength: 2 }))
emailField = FormControl("邮箱", Input("email", "you@lilyco42.top", "email", { required: true, email: true }))
planField = FormControl("目标端", Select("platform", platformOpts, "选择目标平台...", { required: true }))
msgField = FormControl("需求描述", TextArea("message", "描述需要生成的界面或功能...", 3, { required: true, minLength: 6 }))
platformOpts = [SelectItem("web", "Web / React 19"), SelectItem("desktop", "Windows / Linux (Tauri)"), SelectItem("android", "Android Mobile")]
btns = Buttons([Button("提交生成", @ToAssistant("Submit"), "primary"), Button("重置", @ToAssistant("Cancel"), "secondary")])`,
  },
  {
    id: "iris-sky",
    label: "Iris 星夜 + 金卡",
    lang: `root = Stack([hero, card, btn])
hero = IrisHero("aurora", "Lilyco42 统一生态 · OpenUI Lang 驱动")
card = PassCard("gold", "Satin Gold 典藏通行证", "MOJI + MUSIC + CUTOUT", "IRIS-8888-GOLD-2026", "¥68 / 季", "500 GB", "进入生态")
btn = ActionButton("探索 lilyco42.top", "#c45c66")`,
  },
  {
    id: "witch-motion",
    label: "魔女取景器 + 权益矩阵",
    lang: `root = Stack([vf, matrix, btn])
vf = Viewfinder("OPENUI × LILYCO", "STREAMING GENERATIVE MOTION")
matrix = Matrix("套餐权益对比")
btn = ActionButton("中心圆形扩散交互", "#4aa9a4")`,
  },
];

export interface OpenUIShowcaseProps {
  presetId: string;
  customCode: string;
  onCodeChange: (code: string) => void;
  mode?: "light" | "dark";
}

export function OpenUIShowcase({
  presetId,
  customCode,
  onCodeChange,
  mode = "light",
}: OpenUIShowcaseProps) {
  const [streaming, setStreaming] = useState(false);
  const [streamLen, setStreamLen] = useState<number | null>(null);
  const [copiedImport, setCopiedImport] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    setStreaming(false);
    setStreamLen(null);
    if (timerRef.current) window.clearInterval(timerRef.current);
  }, [presetId]);

  function simulateStream() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setStreaming(true);
    setStreamLen(16);
    let pos = 16;
    timerRef.current = window.setInterval(() => {
      pos += 22;
      if (pos >= customCode.length) {
        setStreamLen(null);
        setStreaming(false);
        if (timerRef.current) window.clearInterval(timerRef.current);
      } else {
        setStreamLen(pos);
      }
    }, 28);
  }

  const responseText =
    streamLen !== null ? customCode.slice(0, streamLen) : customCode;

  const totalComponents = useMemo(
    () =>
      LILYCO_OPENUI_CATALOG.reduce((sum, g) => sum + g.components.length, 0),
    [],
  );

  const systemPromptPreview = useMemo(
    () =>
      lilycoOpenUILibrary.prompt({
        preamble: "You are a Lilyco UI assistant emitting OpenUI Lang.",
        examples: [OPENUI_PRESETS[0].lang],
      }),
    [],
  );

  const importSnippet = `import "@lyco-team/lilyco-ui/openui.css";
import {
  ThemeProvider,
  Renderer,
  lilycoOpenUILibrary,
  // 也可直接按需引入全部 75+ OpenUI 原生 React 组件：
  // BarChart, EditableTable, Card, Tabs, Steps, Callout, DotMatrixLoader, OpenUIChat...
} from "@lyco-team/lilyco-ui/openui";`;

  return (
    <div className="w-full space-y-4 py-2">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border bg-background/80 px-4 py-3 text-xs">
        <div className="flex items-center gap-2 font-mono text-emerald-500 min-w-0">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span className="break-words">
            @openuidev/react-ui v0.20 + react-lang v1.3 · 共 {totalComponents}{" "}
            个可用组件
          </span>
        </div>
        <button
          type="button"
          onClick={simulateStream}
          className="inline-flex min-h-12 sm:min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          <Play className="h-3.5 w-3.5" />
          {streaming ? "流式渲染中…" : "模拟 LLM 流式生成"}
        </button>
      </div>

      {/* Live OpenUI Renderer wrapped in ThemeProvider */}
      <div className="overflow-x-auto rounded-2xl border bg-background/90 p-4 sm:p-5">
        <ThemeProvider mode={mode}>
          <Renderer
            library={lilycoOpenUILibrary}
            response={responseText}
            isStreaming={streaming}
          />
        </ThemeProvider>
      </div>

      {/* Editable OpenUI Lang source */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
          <span className="font-mono">OpenUI Lang（直接编辑即时生效）</span>
          <span className="font-mono text-[11px] leading-4">
            System Prompt: {systemPromptPreview.length} chars
          </span>
        </div>
        <textarea
          value={customCode}
          onChange={(e) => {
            setStreamLen(null);
            setStreaming(false);
            onCodeChange(e.target.value);
          }}
          rows={7}
          spellCheck={false}
          className="w-full rounded-xl border bg-background p-3 font-mono text-base sm:text-xs leading-relaxed text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>

      {/* Complete OpenUI + Lilyco Exported Component Catalog */}
      <div className="space-y-3 rounded-2xl border bg-background/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Layers className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>
              已全量导入并导出的 OpenUI + Lilyco 组件目录（{totalComponents} 个）
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(importSnippet);
              setCopiedImport(true);
              window.setTimeout(() => setCopiedImport(false), 1600);
            }}
            className="inline-flex min-h-12 sm:min-h-8 cursor-pointer items-center gap-1.5 rounded-full sm:rounded-lg border px-3.5 sm:px-2.5 text-xs font-medium hover:bg-muted"
          >
            {copiedImport ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                已复制引入代码
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                复制 @lyco-team/lilyco-ui/openui 引入
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {LILYCO_OPENUI_CATALOG.map((group) => (
            <div
              key={group.name}
              className="rounded-xl border bg-background/80 p-3"
            >
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-foreground">
                <span>{group.name}</span>
                <span className="font-mono text-[11px] leading-4 text-muted-foreground">
                  {group.components.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.components.map((name) => (
                  <span
                    key={name}
                    className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] leading-4 text-muted-foreground"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
