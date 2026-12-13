import type { ReactNode } from "react";
import { KineticCurtain } from "./KineticCurtain";
import { RadialSparkBurst } from "./RadialSparkBurst";
import { RingRippleBurst } from "./RingRippleBurst";

export interface RadialOrbStageProps {
  /** Center frame content for Stage 1 (silhouette, avatar, emblem, or product card) */
  children?: ReactNode;
  /** Main rotating orb color (default: Cowardly Witch warm tangerine #e48238) */
  orbColor?: string;
  /** Outer canvas color (default: cream #faf7d9) */
  canvasColor?: string;
  /** 8-character kinetic word revealed in Stage 2 */
  kineticWord?: string;
  /** Fires when Stage 1 + Stage 2 + end curtain completes */
  onComplete?: () => void;
  className?: string;
}

/**
 * Version 1 Full Two-Stage Choreography (extracted from Cowardly Witch `version-1`):
 * - Stage 1 (`fantasy`): Rotating segmented arc ring + 4 corner blocks + orbital rings + tick dial + silhouette frame + spark burst
 * - Stage 2 (`toiro`): Left/right sliding wall gates + 3 bullet streak lines + dual labels + 8-char kinetic word drop + ring burst + 3-strip curtain
 */
export function RadialOrbStage({
  children,
  orbColor = "#e48238",
  canvasColor = "#faf7d9",
  kineticWord = "LILYCOUI",
  onComplete,
  className = "",
}: RadialOrbStageProps) {
  const chars = kineticWord.slice(0, 8).split("");

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
      style={{ backgroundColor: canvasColor }}
    >
      {/* ===================== STAGE 1: FANTASY ORB & SILHOUETTE ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: "lilyco-stage-exit 0.4s var(--lilyco-ease-whip) 1.9s forwards",
        }}
      >
        {/* 4 corner geometric color blocks */}
        <span
          data-lilyco-motion
          className="pointer-events-none absolute top-4 left-4 z-10 h-7 w-7 bg-[#43445b]"
          style={{ animation: "lilyco-scale-in 0.4s var(--lilyco-ease-pop) 0.1s both" }}
        />
        <span
          data-lilyco-motion
          className="pointer-events-none absolute top-4 right-4 z-10 h-7 w-7 bg-[#4aa9a4]"
          style={{ animation: "lilyco-scale-in 0.4s var(--lilyco-ease-pop) 0.16s both" }}
        />
        <span
          data-lilyco-motion
          className="pointer-events-none absolute bottom-4 left-4 z-10 h-7 w-7 bg-[#4aa9a4]"
          style={{ animation: "lilyco-scale-in 0.4s var(--lilyco-ease-pop) 0.22s both" }}
        />
        <span
          data-lilyco-motion
          className="pointer-events-none absolute right-4 bottom-4 z-10 h-7 w-7 bg-[#43445b]"
          style={{ animation: "lilyco-scale-in 0.4s var(--lilyco-ease-pop) 0.28s both" }}
        />

        {/* Giant central tangerine orb + rotating dual cream arcs */}
        <div
          data-lilyco-motion
          className="relative flex h-[520px] w-[520px] items-center justify-center rounded-full sm:h-[660px] sm:w-[660px]"
          style={{
            backgroundColor: orbColor,
            animation: "lilyco-scale-in 0.65s var(--lilyco-ease-whip) forwards",
          }}
        >
          <svg
            data-lilyco-motion
            viewBox="0 0 200 200"
            className="pointer-events-none absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)]"
            style={{ animation: "lilyco-turn 14s linear infinite" }}
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke={canvasColor}
              strokeWidth="4.5"
              strokeDasharray="130 160"
            />
          </svg>

          {/* 3 orbital rings + 1 radial tick clock dial */}
          <span className="pointer-events-none absolute top-[18%] left-[20%] h-20 w-20 rounded-full border border-white/35" />
          <span className="pointer-events-none absolute top-[18%] right-[20%] h-20 w-20 rounded-full border border-white/35" />
          <span className="pointer-events-none absolute bottom-[18%] left-[20%] h-20 w-20 rounded-full border border-white/35" />

          <div
            data-lilyco-motion
            className="pointer-events-none absolute right-[19%] bottom-[17%] z-20 flex h-24 w-24 items-center justify-center rounded-full border border-white/45"
            style={{ animation: "lilyco-turn-reverse 10s linear infinite" }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-2 w-0.5 bg-white"
                style={{ transform: `rotate(${i * 45}deg) translateY(-38px)` }}
              />
            ))}
          </div>

          {/* Spark burst accent on silhouette reveal */}
          <div className="pointer-events-none absolute top-[20%] right-[24%] z-20">
            <RadialSparkBurst color="#faf7d9" size={110} delayMs={650} />
          </div>

          {/* Center cream framed viewport */}
          <div
            data-lilyco-motion
            className="relative z-10 flex h-52 w-52 items-center justify-center overflow-hidden border-b-[3px] border-[#a81e5b] shadow-lg sm:h-60 sm:w-60"
            style={{
              backgroundColor: canvasColor,
              animation: "lilyco-pop-in 0.6s var(--lilyco-ease-overshoot) 0.3s both",
            }}
          >
            {children ?? (
              <div className="flex flex-col items-center gap-2 text-[#a81e5b]">
                <svg viewBox="0 0 64 64" className="h-24 w-24" fill="currentColor" aria-hidden="true">
                  <circle cx="32" cy="22" r="13" />
                  <path d="M18 54c1-12 6-18 14-18s13 6 14 18H18Z" />
                  <circle cx="21" cy="14" r="5" />
                </svg>
                <span className="font-mono text-[11px] font-bold tracking-[0.25em] uppercase">
                  STAGE 01 · SILHOUETTE
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===================== STAGE 2: TOIRO WALLS, BULLET LINES & KINETIC WORD ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center bg-[#283c5f]"
        style={{
          opacity: 0,
          animation: "lilyco-stage-enter 0.45s var(--lilyco-ease-whip) 2.0s forwards",
        }}
      >
        {/* Left & right sliding wall gates */}
        <div
          data-lilyco-motion
          className="pointer-events-none absolute inset-y-0 left-0 flex w-14 flex-col justify-between bg-[#c45c66] p-2 sm:w-20"
          style={{ animation: "lilyco-slide-right 0.55s var(--lilyco-ease-whip) 2.1s both" }}
        >
          <span className="h-2 w-full bg-[#faf7d9]/70" />
          <span className="h-2 w-full bg-[#faf7d9]/70" />
          <span className="h-2 w-full bg-[#faf7d9]/70" />
        </div>
        <div
          data-lilyco-motion
          className="pointer-events-none absolute inset-y-0 right-0 flex w-14 flex-col justify-between bg-[#4aa9a4] p-2 sm:w-20"
          style={{ animation: "lilyco-slide-left 0.55s var(--lilyco-ease-whip) 2.1s both" }}
        >
          <span className="h-2 w-full bg-[#faf7d9]/70" />
          <span className="h-2 w-full bg-[#faf7d9]/70" />
          <span className="h-2 w-full bg-[#faf7d9]/70" />
        </div>

        {/* 3 horizontal bullet streak lines */}
        {[28, 50, 72].map((top, i) => (
          <span
            key={top}
            data-lilyco-motion
            className="pointer-events-none absolute right-0 left-0 h-[2px] bg-[#faf7d9]/25"
            style={{
              top: `${top}%`,
              transformOrigin: i % 2 === 0 ? "left center" : "right center",
              animation: `lilyco-draw-x 0.5s var(--lilyco-ease-snap) ${2.2 + i * 0.08}s both`,
            }}
          />
        ))}

        {/* RingRippleBurst behind kinetic word */}
        <div className="pointer-events-none absolute">
          <RingRippleBurst color1="#faf7d9" color2="#283c5f" size={260} delayMs={2350} />
        </div>

        {/* Dual labels + 8-character staggered kinetic word */}
        <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
          <div className="flex items-center gap-2">
            <span
              data-lilyco-motion
              className="bg-[#c45c66] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.25em] text-white"
              style={{ animation: "lilyco-pop-in 0.4s var(--lilyco-ease-pop) 2.25s both" }}
            >
              STAGE 02
            </span>
            <span
              data-lilyco-motion
              className="bg-[#c3ce5f] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.25em] text-[#283c5f]"
              style={{ animation: "lilyco-pop-in 0.4s var(--lilyco-ease-pop) 2.35s both" }}
            >
              KINETIC WALL
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {chars.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                data-lilyco-motion
                className="flex h-10 w-8 items-center justify-center border border-[#faf7d9]/50 bg-[#faf7d9]/10 font-mono text-xl font-black text-[#faf7d9] sm:h-12 sm:w-10 sm:text-2xl"
                style={{
                  opacity: 0,
                  animation: `lilyco-char-drop 0.45s var(--lilyco-ease-overshoot) ${2.4 + idx * 0.06}s forwards`,
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3-strip chapter end curtain */}
      <KineticCurtain
        strips={3}
        colors={["#c45c66", "#faf7d9", "#4aa9a4"]}
        delayMs={3550}
        onComplete={onComplete}
      />
    </div>
  );
}
