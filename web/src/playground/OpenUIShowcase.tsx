import { useEffect, useMemo, useRef, useState } from "react";
import { createLibrary, defineComponent, Renderer } from "@openuidev/react-lang";
import { z } from "zod/v4";
import { Play, Sparkles } from "lucide-react";
import {
  EntitlementMatrix,
  IrisScene,
  MetallicPassCard,
  RadialFillButton,
  ViewfinderReveal,
  type IrisTone,
  type PassCardTier,
} from "../index";
import "../iris/iris.css";

const PassCardDef = defineComponent({
  name: "PassCard",
  description: "3D metallic luxury membership card from @lyco-team/lilyco-ui",
  props: z.object({
    tier: z.enum(["black", "gold", "silver", "white"]).describe("Metallic finish"),
    title: z.string().describe("Plan title"),
    holder: z.string().describe("Subtitle / badge"),
    cardNo: z.string().describe("Card serial number"),
    expiresText: z.string().describe("Pricing or validity"),
    quotaText: z.string().describe("Data allowance or quota"),
    actionLabel: z.string().optional().describe("CTA button label"),
  }),
  component: ({ props }) => (
    <div className="mx-auto w-full max-w-[360px]">
      <MetallicPassCard
        tier={(props.tier ?? "black") as PassCardTier}
        title={props.title ?? "Ultra 高级会员"}
        holder={props.holder ?? "LILYCO PASS"}
        cardNo={props.cardNo ?? "L42-2026-OPEN-UI"}
        expiresText={props.expiresText ?? "¥120 / 月起"}
        quotaText={props.quotaText ?? "1000 GB"}
        actionLabel={props.actionLabel ?? "立即开通"}
      />
    </div>
  ),
});

const IrisHeroDef = defineComponent({
  name: "IrisHero",
  description: "Starry night sky hero illustration with selectable Iris tone",
  props: z.object({
    tone: z
      .enum(["dusk", "tide", "rose", "aurora", "violet", "amber"])
      .describe("Sky palette"),
    caption: z.string().optional().describe("Caption below illustration"),
  }),
  component: ({ props }) => (
    <div className="overflow-hidden rounded-2xl bg-[#1b274c] p-4 text-center text-[#fff6df]">
      <div className="mx-auto max-w-[320px]">
        <IrisScene tone={(props.tone ?? "dusk") as IrisTone} />
      </div>
      {props.caption && (
        <p className="mt-2 text-xs font-medium tracking-wider text-[#ffdf9e]">
          {props.caption}
        </p>
      )}
    </div>
  ),
});

const ViewfinderDef = defineComponent({
  name: "Viewfinder",
  description: "Cowardly Witch blueprint viewfinder reveal animation stage",
  props: z.object({
    title: z.string().describe("Main reveal title"),
    subtitle: z.string().optional().describe("Secondary caption"),
  }),
  component: ({ props }) => (
    <div className="h-[240px] w-full overflow-hidden rounded-2xl border">
      <ViewfinderReveal
        title={props.title ?? "LILYCO UI"}
        subtitle={props.subtitle ?? "OPENUI GENERATIVE STAGE"}
      />
    </div>
  ),
});

const ActionButtonDef = defineComponent({
  name: "ActionButton",
  description: "Center-expanding radial hover fill button from Lilyco motion primitives",
  props: z.object({
    label: z.string().describe("Button text"),
    fillColor: z.string().optional().describe("Hex hover fill color"),
  }),
  component: ({ props }) => (
    <div className="flex justify-center">
      <RadialFillButton variant="pill" fillColor={props.fillColor ?? "#4aa9a4"}>
        {props.label ?? "开始体验"}
      </RadialFillButton>
    </div>
  ),
});

const MatrixDef = defineComponent({
  name: "Matrix",
  description: "Responsive entitlement comparison matrix for Plus / Pro / Ultra plans",
  props: z.object({
    heading: z.string().optional().describe("Feature column header"),
  }),
  component: ({ props }) => (
    <EntitlementMatrix
      featureHeader={props.heading ?? "权益项目"}
      columns={[
        { id: "plus", label: "Plus" },
        { id: "pro", label: "Pro", accentClass: "text-emerald-500" },
        { id: "ultra", label: "Ultra", accentClass: "text-amber-500" },
      ]}
      rows={[
        { label: "月度流量", values: ["100 GB", "220 GB", "1000 GB"] },
        { label: "设备上限", values: ["3 台", "5 台", "10 台"] },
        { label: "生态权益", values: ["墨页+音乐", "墨页+音乐", "全部+独享IP"] },
      ]}
    />
  ),
});

const StackDef = defineComponent({
  name: "Stack",
  description: "Vertical layout container for composing Lilyco UI components",
  props: z.object({
    children: z.array(
      z.union([
        PassCardDef.ref,
        IrisHeroDef.ref,
        ViewfinderDef.ref,
        ActionButtonDef.ref,
        MatrixDef.ref,
      ]),
    ),
  }),
  component: ({ props, renderNode }) => (
    <div className="flex w-full flex-col gap-4">
      {Array.isArray(props.children) &&
        props.children.map((child, idx) => <div key={idx}>{renderNode(child)}</div>)}
    </div>
  ),
});

export const lilycoOpenUILibrary = createLibrary({
  components: [
    StackDef,
    PassCardDef,
    IrisHeroDef,
    ViewfinderDef,
    ActionButtonDef,
    MatrixDef,
  ],
  root: "Stack",
});

export const OPENUI_PRESETS: { id: string; label: string; lang: string }[] = [
  {
    id: "membership",
    label: "会员卡 + 权益矩阵",
    lang: `root = Stack([card, matrix, btn])
card = PassCard("black", "Ultra 独享会员 · OpenUI 实时生成", "GENERATIVE UI PASS", "OPEN-UI-2026-L42", "¥120 / 月起", "1000 GB", "立即开通")
matrix = Matrix("套餐权益对比")
btn = ActionButton("确认开通 Ultra 会员", "#4aa9a4")`,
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
    label: "魔女取景器 + 扩散按钮",
    lang: `root = Stack([vf, btn])
vf = Viewfinder("OPENUI × LILYCO", "STREAMING GENERATIVE MOTION")
btn = ActionButton("中心圆形扩散交互", "#4aa9a4")`,
  },
];

export interface OpenUIShowcaseProps {
  presetId: string;
  customCode: string;
  onCodeChange: (code: string) => void;
}

export function OpenUIShowcase({
  presetId,
  customCode,
  onCodeChange,
}: OpenUIShowcaseProps) {
  const [streaming, setStreaming] = useState(false);
  const [streamLen, setStreamLen] = useState<number | null>(null);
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
    setStreamLen(12);
    let pos = 12;
    timerRef.current = window.setInterval(() => {
      pos += 14;
      if (pos >= customCode.length) {
        setStreamLen(null);
        setStreaming(false);
        if (timerRef.current) window.clearInterval(timerRef.current);
      } else {
        setStreamLen(pos);
      }
    }, 30);
  }

  const responseText =
    streamLen !== null ? customCode.slice(0, streamLen) : customCode;

  const systemPromptPreview = useMemo(
    () =>
      lilycoOpenUILibrary.prompt({
        preamble: "You are a Lilyco UI assistant emitting OpenUI Lang.",
        examples: [OPENUI_PRESETS[0].lang],
      }),
    [],
  );

  return (
    <div className="w-full space-y-4 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background/80 px-3 py-2 text-xs">
        <div className="flex items-center gap-2 font-mono text-emerald-500">
          <Sparkles className="h-3.5 w-3.5" />
          <span>@openuidev/react-lang v1.3 · 实时渲染</span>
        </div>
        <button
          type="button"
          onClick={simulateStream}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          <Play className="h-3 w-3" />
          {streaming ? "流式渲染中…" : "模拟 LLM 流式生成"}
        </button>
      </div>

      {/* Live OpenUI Renderer */}
      <div className="rounded-2xl border bg-background/60 p-4 sm:p-5">
        <Renderer
          library={lilycoOpenUILibrary}
          response={responseText}
          isStreaming={streaming}
        />
      </div>

      {/* Editable OpenUI Lang source */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono">OpenUI Lang（直接编辑即时生效）</span>
          <span className="font-mono text-[10px]">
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
          rows={5}
          spellCheck={false}
          className="w-full rounded-xl border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>
    </div>
  );
}
