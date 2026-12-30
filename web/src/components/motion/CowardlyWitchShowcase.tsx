import { useState } from "react";
import {
  Compass,
  Github,
  Globe,
  Layers,
  Menu,
  Moon,
  RotateCcw,
  Sparkles,
  Star,
  User,
  X,
} from "lucide-react";
import { ChapterStage, type ChapterDefinition } from "./ChapterStage";
import { LightBeamStage } from "./LightBeamStage";
import { MagicBoxStage } from "./MagicBoxStage";
import { PaintBounceStage } from "./PaintBounceStage";
import { PolkaDrawer } from "./PolkaDrawer";
import { PrologueSearchHero } from "./PrologueSearchHero";
import { QuadrantCollideStage } from "./QuadrantCollideStage";
import { RadialFillButton } from "./RadialFillButton";
import { RadialOrbStage } from "./RadialOrbStage";
import { SplitShutterStage } from "./SplitShutterStage";
import { StitchedFrame, type HangingOrnamentItem } from "./StitchedFrame";
import { ViewfinderReveal } from "./ViewfinderReveal";

export type ShowcaseChapterId =
  | "prologue"
  | "viewfinder"
  | "v1-orb"
  | "v2-beam"
  | "v3-box"
  | "v4-quad"
  | "v5-paint"
  | "v6-split"
  | "last-chapter";

type SubPageId = null | "profile" | "site" | "components" | "memories";

export interface CowardlyWitchShowcaseProps {
  /** Initial chapter to play (default: "prologue") */
  initialChapter?: ShowcaseChapterId;
  /** Auto-advance chapters via CSS onAnimationEnd (default: true) */
  autoAdvance?: boolean;
  /** Show bottom chapter scrubber & replay controls (default: true) */
  showControls?: boolean;
  /** Brand title displayed on LastChapter hero */
  brandTitle?: string;
  /** Brand tagline displayed beneath title */
  brandTagline?: string;
  className?: string;
}

const HANGING_ORNAMENTS: HangingOrnamentItem[] = [
  { id: "o1", left: "14%", length: 120, kind: "star", delayMs: 120 },
  { id: "o2", left: "26%", length: 82, kind: "star", delayMs: 220 },
  { id: "o3", left: "54%", length: 68, kind: "star", delayMs: 320 },
  { id: "o4", left: "73%", length: 220, kind: "moon", delayMs: 420 },
  { id: "o5", left: "84%", length: 128, kind: "star", delayMs: 500 },
];

const SUBPAGE_META: Record<
  Exclude<SubPageId, null>,
  { title: string; subtitle: string; body: string; chips: string[] }
> = {
  profile: {
    title: "わたしについて",
    subtitle: "Lilyco Motion Architecture",
    body: "面向 Lilyco 框架拆解的纯 CSS 编排动效体系：零 requestAnimationFrame 帧循环，所有原子组件均可按需单独引入并复用于登录页、会员中心、引导流与营销着陆页。",
    chips: ["React 19", "Tailwind v4", "Zero rAF", "onAnimationEnd"],
  },
  site: {
    title: "サイトについて",
    subtitle: "Pure CSS Keyframe Choreography",
    body: "复刻自 yui540 的「臆病な魔女」动效语言，提炼出 9 条高频贝塞尔缓动曲线（--lilyco-ease-whip / snap / ripple 等）与 8 个独立可组合原子组件。",
    chips: ["cubic-bezier(0.99,0.01,0,1.01)", "StitchedFrame", "ViewfinderReveal"],
  },
  components: {
    title: "作ったもの",
    subtitle: "13 Composable Atomic Primitives",
    body: "覆盖 Prologue + Version 1~6 + LastChapter + Menu 全部 13 个原子组件：ChapterStage、PrologueSearchHero、ViewfinderReveal、RadialOrbStage、LightBeamStage、MagicBoxStage、QuadrantCollideStage、PaintBounceStage、SplitShutterStage、ShutterWipe、StitchedFrame、RadialFillButton、PolkaDrawer。",
    chips: ["V1~V6 Full", "13 Primitives", "Zero rAF", "Tailwind v4"],
  },
  memories: {
    title: "思い出",
    subtitle: "Scene Timeline Archive",
    body: "每个章节均可通过底部控制器单步回放，也可直接点击 SKIP 跳过序幕进入交互式终章；完整 114 个原始 @keyframes 参考已同步归档至 docs/references/cowardly-witch/。",
    chips: ["114 Keyframes", "565 Bindings", "11 Transitions"],
  },
};

/**
 * Full local Cowardly Witch replica composed exclusively from reusable `@lyco-team/lilyco-ui`
 * atomic motion components.
 */
export function CowardlyWitchShowcase({
  initialChapter = "prologue",
  autoAdvance = true,
  showControls = true,
  brandTitle = "臆病な魔女 × lilyco",
  brandTagline = "纯 CSS 编排动效 · 模块化可复用组件复刻",
  className = "",
}: CowardlyWitchShowcaseProps) {
  const [chapter, setChapter] = useState<ShowcaseChapterId>(initialChapter);
  const [replayKey, setReplayKey] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [subPage, setSubPage] = useState<SubPageId>(null);

  const handleGoTo = (id: ShowcaseChapterId) => {
    setSubPage(null);
    setDrawerOpen(false);
    setChapter(id);
    setReplayKey((k) => k + 1);
  };

  const chapters: ChapterDefinition<ShowcaseChapterId>[] = [
    {
      id: "prologue",
      label: "Prologue",
      render: ({ next, skip }) => (
        <PrologueSearchHero
          queryText="cowardly-witch.lilyco.ui"
          onSkip={skip}
          onComplete={autoAdvance ? next : undefined}
        />
      ),
    },
    {
      id: "viewfinder",
      label: "View",
      render: ({ next }) => (
        <ViewfinderReveal
          title="VERSION 01"
          subtitle="SILHOUETTE & ORBITAL STAGE"
          onComplete={autoAdvance ? next : undefined}
        />
      ),
    },
    {
      id: "v1-orb",
      label: "V1",
      render: ({ next }) => (
        <RadialOrbStage onComplete={autoAdvance ? next : undefined} />
      ),
    },
    {
      id: "v2-beam",
      label: "V2",
      render: ({ next }) => (
        <LightBeamStage onComplete={autoAdvance ? next : undefined} />
      ),
    },
    {
      id: "v3-box",
      label: "V3",
      render: ({ next }) => (
        <MagicBoxStage onComplete={autoAdvance ? next : undefined} />
      ),
    },
    {
      id: "v4-quad",
      label: "V4",
      render: ({ next }) => (
        <QuadrantCollideStage onComplete={autoAdvance ? next : undefined} />
      ),
    },
    {
      id: "v5-paint",
      label: "V5",
      render: ({ next }) => (
        <PaintBounceStage onComplete={autoAdvance ? next : undefined} />
      ),
    },
    {
      id: "v6-split",
      label: "V6",
      render: ({ next }) => (
        <SplitShutterStage onComplete={autoAdvance ? next : undefined} />
      ),
    },
    {
      id: "last-chapter",
      label: "Finale",
      render: () => (
        <div className="relative h-full w-full overflow-hidden bg-[#283c5f]">
          {/* Left coral & right lime split flanks behind central navy disc */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#c45c66]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#c3ce5f]" />
          <div
            data-lilyco-motion
            className="pointer-events-none absolute top-1/2 left-1/2 h-[145%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#4aa9a4]/70 bg-[#283c5f] shadow-2xl"
            style={{
              animation: "lilyco-fade-in 0.55s var(--lilyco-ease-decel) forwards",
            }}
          />

          <StitchedFrame borderColor="#faf7d9" ornaments={HANGING_ORNAMENTS}>
            {/* Top-right menu trigger */}
            <div className="absolute top-6 right-6 z-30">
              <RadialFillButton
                variant="square"
                surfaceColor="#faf7d9"
                fillColor="#4aa9a4"
                inkColor="#283c5f"
                hoverInkColor="#ffffff"
                aria-label="Open navigation menu"
                onClick={() => setDrawerOpen(true)}
                icon={<Menu className="h-5 w-5" />}
              />
            </div>

            {/* Center crescent moon + tilted typography logo */}
            <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <div
                data-lilyco-motion
                className="relative flex flex-col items-center justify-center"
                style={{
                  animation: "lilyco-pop-in 0.7s var(--lilyco-ease-overshoot) 0.15s both",
                }}
              >
                {/* Big golden crescent moon backdrop */}
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute h-56 w-56 text-[#ebcb8b]/70 sm:h-64 sm:w-64"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M72 10a50 50 0 1 0 34 86A42 42 0 0 1 72 10Z" />
                </svg>

                <div className="relative z-10 -rotate-6">
                  <h2 className="border-b-2 border-[#faf7d9] pb-1.5 text-3xl font-black tracking-[0.14em] text-white drop-shadow sm:text-5xl">
                    {brandTitle}
                  </h2>
                  <p className="mt-2.5 text-xs font-bold tracking-[0.18em] text-[#faf7d9]/95 sm:text-sm">
                    {brandTagline}
                  </p>
                </div>
              </div>

              {/* Bottom SNS radial fill icon bar */}
              <div className="absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
                <RadialFillButton
                  variant="circle"
                  aria-label="Profile"
                  onClick={() => setSubPage("profile")}
                  icon={<User className="h-4 w-4" />}
                />
                <RadialFillButton
                  variant="circle"
                  aria-label="Components"
                  onClick={() => setSubPage("components")}
                  icon={<Layers className="h-4 w-4" />}
                />
                <RadialFillButton
                  variant="circle"
                  aria-label="Site info"
                  onClick={() => setSubPage("site")}
                  icon={<Globe className="h-4 w-4" />}
                />
                <RadialFillButton
                  variant="circle"
                  aria-label="GitHub"
                  onClick={() => setSubPage("memories")}
                  icon={<Github className="h-4 w-4" />}
                />
              </div>
            </div>
          </StitchedFrame>

          {/* Split-screen PolkaDrawer */}
          <PolkaDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            watermarkLetter="L"
            watermarkSubLeft="Lilyco"
            watermarkSubRight="UI"
            items={[
              {
                id: "profile",
                label: "わたしについて (架构)",
                icon: <Star className="h-4 w-4" />,
                onSelect: () => setSubPage("profile"),
              },
              {
                id: "site",
                label: "サイトについて (曲线)",
                icon: <Moon className="h-4 w-4" />,
                onSelect: () => setSubPage("site"),
              },
              {
                id: "components",
                label: "作ったもの (8 原子组件)",
                icon: <Sparkles className="h-4 w-4" />,
                onSelect: () => setSubPage("components"),
              },
              {
                id: "memories",
                label: "思い出 (归档索引)",
                icon: <Compass className="h-4 w-4" />,
                onSelect: () => setSubPage("memories"),
              },
            ]}
          />

          {/* Interactive Subpage overlay using StitchedFrame */}
          {subPage && (
            <div
              data-lilyco-motion
              className="absolute inset-0 z-40 bg-white text-[#283c5f]"
              style={{
                animation: "lilyco-fade-in 0.3s var(--lilyco-ease-decel) forwards",
              }}
            >
              <StitchedFrame
                borderColor="#283c5f"
                topBarColor="#c45c66"
                bottomBarColor="#c3ce5f"
                rounded
                ornaments={[
                  { id: "sp1", left: "12%", length: 90, kind: "dot", color: "#283c5f" },
                  { id: "sp2", left: "86%", length: 110, kind: "dot", color: "#283c5f" },
                ]}
              >
                <button
                  type="button"
                  onClick={() => setSubPage(null)}
                  aria-label="Close subpage"
                  className="absolute top-3 right-3 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-dashed border-[#283c5f]/60 bg-white text-[#283c5f] shadow-md transition-transform duration-300 hover:rotate-90"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  {/* Double-bordered offset title banner */}
                  <div className="relative mb-6">
                    <div className="absolute -top-1.5 -right-1.5 h-full w-full bg-[#828fa8]/70" />
                    <div className="relative border-2 border-[#283c5f] bg-[#828fa8] px-7 py-2 text-lg font-black tracking-[0.2em] text-white sm:text-xl">
                      {SUBPAGE_META[subPage].title}
                    </div>
                  </div>

                  {/* Playful jumping emblem */}
                  <div
                    data-lilyco-motion
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#283c5f] bg-[#faf7d9] text-[#283c5f] shadow-sm"
                    style={{
                      animation: "lilyco-jump 2.2s var(--lilyco-ease-overshoot) infinite",
                    }}
                  >
                    <Sparkles className="h-7 w-7 text-[#c45c66]" />
                  </div>

                  <p className="mb-2 font-mono text-xs font-bold tracking-[0.22em] text-[#4aa9a4] uppercase">
                    {SUBPAGE_META[subPage].subtitle}
                  </p>
                  <p className="max-w-lg text-sm leading-relaxed text-[#43445b]">
                    {SUBPAGE_META[subPage].body}
                  </p>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {SUBPAGE_META[subPage].chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-[#faf7d9] px-3 py-1 font-mono text-xs font-semibold text-[#283c5f] ring-1 ring-[#283c5f]/20"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </StitchedFrame>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div
      className={`relative h-[520px] w-full overflow-hidden rounded-2xl border border-border shadow-xl ${className}`}
    >
      <ChapterStage
        chapters={chapters}
        activeId={chapter}
        onChange={handleGoTo}
        skipTargetId="last-chapter"
        replayKey={replayKey}
      />

      {showControls && (
        <div className="absolute bottom-[max(10px,env(safe-area-inset-bottom))] left-1/2 z-30 flex max-w-[calc(100%-16px)] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-full bg-[#141416]/85 px-2.5 py-1.5 text-xs whitespace-nowrap text-white backdrop-blur-md">
          {chapters.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleGoTo(c.id)}
              className={`min-h-9 sm:min-h-7 shrink-0 cursor-pointer rounded-full px-3 sm:px-2.5 py-1 sm:py-0.5 font-mono whitespace-nowrap transition ${
                chapter === c.id
                  ? "bg-[#4aa9a4] font-bold text-white"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {c.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleGoTo("prologue")}
            title="Replay from Prologue"
            className="ml-1 inline-flex min-h-9 sm:min-h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 sm:py-0.5 font-mono whitespace-nowrap text-white hover:bg-white/25"
          >
            <RotateCcw className="h-3 w-3" />
            Replay
          </button>
        </div>
      )}
    </div>
  );
}
