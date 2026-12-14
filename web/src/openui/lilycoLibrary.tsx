"use client";

import {
  createLibrary,
  defineComponent,
  type ComponentGroup,
} from "@openuidev/react-lang";
import {
  openuiChatLibrary,
  openuiComponentGroups,
  openuiLibrary,
} from "@openuidev/react-ui";
import { z } from "zod/v4";
import {
  EntitlementMatrix,
  IrisScene,
  MetallicPassCard,
  RadialFillButton,
  ViewfinderReveal,
  type IrisTone,
  type PassCardTier,
} from "../index";

export const PassCardDef = defineComponent({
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

export const IrisHeroDef = defineComponent({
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

export const ViewfinderDef = defineComponent({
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

export const ActionButtonDef = defineComponent({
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

export const MatrixDef = defineComponent({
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

export const lilycoGenUIComponents = [
  PassCardDef,
  IrisHeroDef,
  ViewfinderDef,
  ActionButtonDef,
  MatrixDef,
];

export const lilycoComponentGroup: ComponentGroup = {
  name: "Lilyco Luxury & Motion",
  components: ["PassCard", "IrisHero", "Viewfinder", "ActionButton", "Matrix"],
  notes: [
    "- Combine Lilyco luxury/motion components with standard OpenUI Charts, Tables, CardBlocks, Forms, Tabs, Steps, and Callouts inside Stack.",
  ],
};

/**
 * Full OpenUI standard library (all 70+ components: Charts, EditableTable,
 * CardBlocks, Forms, Layout, Data Display, Modal) extended with Lilyco's
 * luxury metallic cards, Iris sky scenes, and motion primitives.
 */
export const lilycoOpenUILibrary = openuiLibrary.extend({
  components: { add: lilycoGenUIComponents },
});

/**
 * Full OpenUI Chat library (adds SectionBlock, FollowUpBlock, etc.)
 * extended with Lilyco components.
 */
export const lilycoOpenUIChatLibrary = openuiChatLibrary.extend({
  components: { add: lilycoGenUIComponents },
});

/**
 * Lightweight standalone Lilyco-only OpenUI library when full OpenUI widgets
 * are not needed.
 */
export const lilycoOnlyOpenUILibrary = createLibrary({
  root: "PassCard",
  components: lilycoGenUIComponents,
  componentGroups: [lilycoComponentGroup],
});

export interface OpenUICatalogGroup {
  name: string;
  components: string[];
}

export const LILYCO_OPENUI_CATALOG: OpenUICatalogGroup[] = [
  ...openuiComponentGroups.map((g) => ({
    name: g.name,
    components: [...g.components],
  })),
  {
    name: lilycoComponentGroup.name,
    components: [...lilycoComponentGroup.components],
  },
];
