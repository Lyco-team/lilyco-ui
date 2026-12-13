import type { ReactNode } from "react";
import { CrossFlashBurst } from "./CrossFlashBurst";
import { KineticCurtain } from "./KineticCurtain";
import { RadialSparkBurst } from "./RadialSparkBurst";

export interface LightBeamStageProps {
  /** Center headline revealed in Stage 1 poster */
  title?: string;
  /** Stage 2 headline */
  stage2Title?: string;
  /** Subtitle / version label */
  subtitle?: string;
  backgroundColor?: string;
  beamColor?: string;
  accentColor?: string;
  children?: ReactNode;
  onComplete?: () => void;
  className?: string;
}

/**
 * Version 2 Full Two-Stage Choreography (extracted from Cowardly Witch `version-2`):
 * - Stage 1: Falling orb + 5-bar rotating fan + 4-ring pulse + 10-strip shutter + 12-ray vertical light prism + 3-layer offset posters
 * - Stage 2 (`satella`): CrossFlashBurst (effect-3) + dual RadialSparkBurst (effect-2) + Satella typography + 6-strip curtain
 */
export function LightBeamStage({
  title = "LIGHT PRISM",
  stage2Title = "SATELLA STAGE",
  subtitle = "VERSION 02 · 12-RAY BEAM & SHUTTER",
  backgroundColor = "#283c5f",
  beamColor = "#4aa9a4",
  accentColor = "#f2c047",
  children,
  onComplete,
  className = "",
}: LightBeamStageProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
      style={{ backgroundColor }}
    >
      {/* ===================== STAGE 1: BARS, 10-STRIP SHUTTER, 12-RAY BEAMS & 3 POSTERS ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: "lilyco-stage-exit 0.4s var(--lilyco-ease-whip) 2.0s forwards",
        }}
      >
        {/* 10-strip micro shutter backdrop */}
        <div className="pointer-events-none absolute inset-0 flex">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              data-lilyco-motion
              className="flex-1"
              style={{
                backgroundColor: i % 2 === 0 ? "#20314f" : "#2f456d",
                animation: `lilyco-slide-top 0.5s var(--lilyco-ease-whip) ${i * 35}ms both`,
              }}
            />
          ))}
        </div>

        {/* 12-ray vertical kinetic light prism */}
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            data-lilyco-motion
            className="pointer-events-none absolute inset-y-0 w-2 origin-bottom"
            style={{
              left: `${6 + i * 8}%`,
              background: `linear-gradient(to top, ${i % 3 === 0 ? accentColor : beamColor}, transparent)`,
              animation: `lilyco-beam-flash 0.85s var(--lilyco-ease-snap) ${0.25 + i * 0.05}s both`,
            }}
          />
        ))}

        {/* Falling energy orb */}
        <span
          data-lilyco-motion
          className="pointer-events-none absolute z-20 h-10 w-10 rounded-full shadow-lg"
          style={{
            backgroundColor: accentColor,
            animation: "lilyco-fall-orb 0.8s var(--lilyco-ease-gravity) 0.05s both",
          }}
        />

        {/* 5-bar rotating fan behind posters */}
        <div className="pointer-events-none absolute z-10 flex items-center justify-center">
          {[-24, -12, 0, 12, 24].map((deg, i) => (
            <span
              key={deg}
              data-lilyco-motion
              className="absolute h-1.5 w-[560px] opacity-65"
              style={{
                backgroundColor: i % 2 === 0 ? beamColor : "#faf7d9",
                transform: `rotate(${deg}deg)`,
                animation: `lilyco-draw-x 0.55s var(--lilyco-ease-whip) ${0.28 + i * 0.05}s both`,
              }}
            />
          ))}
        </div>

        {/* 3-layer offset poster stack (poster-1 / poster-2 / poster-3) */}
        <div className="relative z-20 flex items-center justify-center">
          <div
            data-lilyco-motion
            className="pointer-events-none absolute -top-3 -left-3 h-full w-full border border-[#4aa9a4]/80 bg-[#c45c66]/45"
            style={{ animation: "lilyco-pop-in 0.5s var(--lilyco-ease-overshoot) 0.35s both" }}
          />
          <div
            data-lilyco-motion
            className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full border border-[#f2c047]/80 bg-[#4aa9a4]/35"
            style={{ animation: "lilyco-pop-in 0.5s var(--lilyco-ease-overshoot) 0.42s both" }}
          />
          <div
            data-lilyco-motion
            className="relative flex flex-col items-center border-2 border-[#faf7d9] bg-[#283c5f]/95 px-8 py-6 text-center shadow-2xl"
            style={{ animation: "lilyco-pop-in 0.55s var(--lilyco-ease-overshoot) 0.48s both" }}
          >
            {children ?? (
              <>
                <span
                  className="mb-2 inline-block h-1.5 w-14"
                  style={{ backgroundColor: accentColor }}
                />
                <h3 className="text-3xl font-black tracking-[0.22em] text-[#faf7d9] sm:text-4xl">
                  {title}
                </h3>
                <p className="mt-2 font-mono text-xs font-semibold tracking-[0.24em] text-[#8fcdda]">
                  {subtitle}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ===================== STAGE 2: SATELLA + EFFECT-3 CROSS FLASH + EFFECT-2 SPARKS ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center bg-[#1c2a44]"
        style={{
          opacity: 0,
          animation: "lilyco-stage-enter 0.45s var(--lilyco-ease-whip) 2.1s forwards",
        }}
      >
        <CrossFlashBurst color="#faf7d9" delayMs={2220} />

        <div className="pointer-events-none absolute top-10 left-12">
          <RadialSparkBurst color={accentColor} size={120} delayMs={2320} />
        </div>
        <div className="pointer-events-none absolute right-12 bottom-10">
          <RadialSparkBurst color={beamColor} size={120} delayMs={2420} />
        </div>

        <div
          data-lilyco-motion
          className="relative z-10 flex flex-col items-center text-center"
          style={{ animation: "lilyco-pop-in 0.55s var(--lilyco-ease-overshoot) 2.3s both" }}
        >
          <span className="mb-2 rounded-full border border-[#4aa9a4] px-3 py-0.5 font-mono text-[10px] font-bold tracking-[0.3em] text-[#8fcdda]">
            STAGE 02 · EFFECT-2 + EFFECT-3
          </span>
          <h3 className="text-3xl font-black tracking-[0.26em] text-white sm:text-4xl">
            {stage2Title}
          </h3>
        </div>
      </div>

      {/* 6-strip end curtain */}
      <KineticCurtain
        strips={6}
        colors={["#4aa9a4", "#283c5f", "#f2c047", "#c45c66", "#faf7d9", "#4a3f55"]}
        delayMs={3550}
        onComplete={onComplete}
      />
    </div>
  );
}
