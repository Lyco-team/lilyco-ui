import type { ReactNode } from "react";
import { Sparkles, Star, Wand2 } from "lucide-react";
import { KineticCurtain } from "./KineticCurtain";
import { RadialSparkBurst } from "./RadialSparkBurst";
import { RingRippleBurst } from "./RingRippleBurst";

export interface MagicBoxStageProps {
  title?: string;
  subtitle?: string;
  boxColor?: string;
  orbColor?: string;
  backgroundColor?: string;
  children?: ReactNode;
  onComplete?: () => void;
  className?: string;
}

/**
 * Version 3 Full Two-Stage Choreography (extracted from Cowardly Witch `version-3`):
 * - Stage 1: 4 small orbital balls + 4-edge frame + lid-opening magic box + full-screen orb shockwave blast
 * - Stage 2: 5 staggered RingRippleBurst (`eff-0..4`, #faf7d9 + #e58840) + 3 rotating emblem cards (`char-1..3`) + 4 corner RadialSparkBurst (`eff-0..3`)
 */
export function MagicBoxStage({
  title = "MAGIC BOX",
  subtitle = "VERSION 03 · 5× RING BURST & 4× SPARKS",
  boxColor = "#c45c66",
  orbColor = "#faf7d9",
  backgroundColor = "#4a3f55",
  children,
  onComplete,
  className = "",
}: MagicBoxStageProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
      style={{ backgroundColor }}
    >
      {/* ===================== STAGE 1: ORBITAL BALLS + MAGIC BOX + BLAST ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: "lilyco-stage-exit 0.4s var(--lilyco-ease-whip) 1.95s forwards",
        }}
      >
        {/* 4 small orbital balls */}
        {[
          { top: "18%", left: "18%", delay: "0.1s" },
          { top: "18%", right: "18%", delay: "0.18s" },
          { bottom: "18%", left: "18%", delay: "0.26s" },
          { bottom: "18%", right: "18%", delay: "0.34s" },
        ].map((pos, i) => (
          <span
            key={i}
            data-lilyco-motion
            className="pointer-events-none absolute h-5 w-5 rounded-full bg-[#ebcb8b]"
            style={{
              ...pos,
              animation: `lilyco-scale-in 0.45s var(--lilyco-ease-pop) ${pos.delay} both`,
            }}
          />
        ))}

        {/* Rotating diamond frame */}
        <div
          data-lilyco-motion
          className="pointer-events-none absolute h-72 w-72 border-2 border-[#faf7d9]/25"
          style={{ animation: "lilyco-turn 16s linear infinite" }}
        />

        {/* Expanding shockwave orb blast */}
        <span
          data-lilyco-motion
          className="pointer-events-none absolute z-10 h-16 w-16 rounded-full"
          style={{
            backgroundColor: orbColor,
            animation: "lilyco-orb-blast 1.25s var(--lilyco-ease-whip) 0.8s both",
          }}
        />

        {/* Magic Box with animated top & bottom lids */}
        <div className="relative z-20 flex flex-col items-center justify-center">
          <div
            data-lilyco-motion
            className="h-12 w-44 rounded-t-md border-2 border-[#faf7d9] shadow-lg"
            style={{
              backgroundColor: boxColor,
              animation: "lilyco-lid-top 1.3s var(--lilyco-ease-whip) 0.2s both",
            }}
          />

          <div
            data-lilyco-motion
            className="my-2 flex flex-col items-center gap-1.5 text-center"
            style={{ animation: "lilyco-pop-in 0.5s var(--lilyco-ease-overshoot) 0.65s both" }}
          >
            {children ?? (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#faf7d9] text-[#4a3f55] shadow-md">
                  <Sparkles className="h-6 w-6 text-[#c45c66]" />
                </div>
                <h3 className="text-2xl font-black tracking-[0.22em] text-[#faf7d9] sm:text-3xl">
                  {title}
                </h3>
                <p className="font-mono text-[10px] font-semibold tracking-[0.25em] text-[#ebcb8b]">
                  STAGE 01 · BOX OPEN & BLAST
                </p>
              </>
            )}
          </div>

          <div
            data-lilyco-motion
            className="h-12 w-44 rounded-b-md border-2 border-[#faf7d9] shadow-lg"
            style={{
              backgroundColor: boxColor,
              animation: "lilyco-lid-bottom 1.3s var(--lilyco-ease-whip) 0.2s both",
            }}
          />
        </div>
      </div>

      {/* ===================== STAGE 2: 5× RING BURST CASCADE + 3 CARDS + 4× CORNER SPARKS ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center bg-[#e58840]"
        style={{
          opacity: 0,
          animation: "lilyco-stage-enter 0.45s var(--lilyco-ease-whip) 2.05s forwards",
        }}
      >
        {/* 5 staggered RingRippleBurst (eff-0..4 from original version-3) */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-around px-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <RingRippleBurst
              key={i}
              color1="#faf7d9"
              color2="#e58840"
              size={110}
              delayMs={2150 + i * 90}
            />
          ))}
        </div>

        {/* 4 corner RadialSparkBurst (eff-0..3 from original version-3) */}
        <div className="pointer-events-none absolute top-6 left-8">
          <RadialSparkBurst color="#ffffff" size={96} delayMs={2350} />
        </div>
        <div className="pointer-events-none absolute top-6 right-8">
          <RadialSparkBurst color="#ffffff" size={96} delayMs={2430} />
        </div>
        <div className="pointer-events-none absolute bottom-12 left-8">
          <RadialSparkBurst color="#ffffff" size={96} delayMs={2510} />
        </div>
        <div className="pointer-events-none absolute right-8 bottom-12">
          <RadialSparkBurst color="#ffffff" size={96} delayMs={2590} />
        </div>

        {/* 3 rotating/popping emblem cards (char-1, char-2, char-3) */}
        <div className="relative z-10 flex flex-col items-center gap-4 px-4">
          <div className="flex items-center gap-3 sm:gap-5">
            {[
              { id: "char-1", label: "CHAR 01", bg: "#283c5f", icon: <Wand2 className="h-6 w-6" /> },
              { id: "char-2", label: "CHAR 02", bg: "#c45c66", icon: <Sparkles className="h-6 w-6" /> },
              { id: "char-3", label: "CHAR 03", bg: "#4aa9a4", icon: <Star className="h-6 w-6" /> },
            ].map((c, idx) => (
              <div
                key={c.id}
                data-lilyco-motion
                className="flex h-28 w-24 flex-col items-center justify-center gap-2 rounded-xl border-2 border-[#faf7d9] text-[#faf7d9] shadow-xl sm:h-32 sm:w-28"
                style={{
                  backgroundColor: c.bg,
                  animation: `lilyco-pop-in 0.5s var(--lilyco-ease-overshoot) ${2.35 + idx * 0.12}s both`,
                }}
              >
                {c.icon}
                <span className="font-mono text-[10px] font-bold tracking-[0.2em]">
                  {c.label}
                </span>
              </div>
            ))}
          </div>
          <p className="font-mono text-xs font-bold tracking-[0.24em] text-[#faf7d9]">
            {subtitle}
          </p>
        </div>
      </div>

      {/* 3-strip end curtain */}
      <KineticCurtain
        strips={3}
        colors={["#283c5f", "#faf7d9", "#c45c66"]}
        delayMs={3600}
        onComplete={onComplete}
      />
    </div>
  );
}
