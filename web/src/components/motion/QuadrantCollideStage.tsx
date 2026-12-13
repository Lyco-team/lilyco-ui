import { CrossFlashBurst } from "./CrossFlashBurst";
import { KineticCurtain } from "./KineticCurtain";
import { RadialSparkBurst } from "./RadialSparkBurst";

export interface QuadrantCollideStageProps {
  title?: string;
  stage2Title?: string;
  subtitle?: string;
  colors?: [string, string, string, string];
  onComplete?: () => void;
  className?: string;
}

const DEFAULT_QUADRANTS: [string, string, string, string] = [
  "#283c5f",
  "#4aa9a4",
  "#c45c66",
  "#c3ce5f",
];

/**
 * Version 4 Full Two-Stage Choreography (extracted from Cowardly Witch `version-4`):
 * - Stage 1: 4 colliding quadrant blocks + counter-rotating rings + twinkling stars + CrossFlashBurst (effect-3)
 * - Stage 2: Turning bars + framed rect + kinetic words + RadialSparkBurst + 4-strip end curtain
 */
export function QuadrantCollideStage({
  title = "QUADRANT COLLIDE",
  stage2Title = "STARLIGHT",
  subtitle = "VERSION 04 · EFFECT-3 + TURN BAR",
  colors = DEFAULT_QUADRANTS,
  onComplete,
  className = "",
}: QuadrantCollideStageProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#faf7d9] select-none ${className}`}
    >
      {/* ===================== STAGE 1: 4-QUADRANT COLLIDE + CROSS FLASH + STARS ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: "lilyco-stage-exit 0.4s var(--lilyco-ease-whip) 1.95s forwards",
        }}
      >
        <div className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-2">
          <div
            data-lilyco-motion
            style={{
              backgroundColor: colors[0],
              animation: "lilyco-quad-tl 0.7s var(--lilyco-ease-whip) 0.05s both",
            }}
          />
          <div
            data-lilyco-motion
            style={{
              backgroundColor: colors[1],
              animation: "lilyco-quad-tr 0.7s var(--lilyco-ease-whip) 0.13s both",
            }}
          />
          <div
            data-lilyco-motion
            style={{
              backgroundColor: colors[2],
              animation: "lilyco-quad-bl 0.7s var(--lilyco-ease-whip) 0.21s both",
            }}
          />
          <div
            data-lilyco-motion
            style={{
              backgroundColor: colors[3],
              animation: "lilyco-quad-br 0.7s var(--lilyco-ease-whip) 0.29s both",
            }}
          />
        </div>

        {/* Counter-rotating concentric rings */}
        <div
          data-lilyco-motion
          className="pointer-events-none absolute z-10 h-64 w-64 rounded-full border-2 border-dashed border-[#faf7d9]/75"
          style={{ animation: "lilyco-turn 14s linear infinite" }}
        />
        <div
          data-lilyco-motion
          className="pointer-events-none absolute z-10 h-48 w-48 rounded-full border border-[#faf7d9]/55"
          style={{ animation: "lilyco-turn-reverse 10s linear infinite" }}
        />

        {/* Global Effect 3 laser cross-flash */}
        <CrossFlashBurst color="#faf7d9" delayMs={520} />

        {/* 4 twinkling stars */}
        {[
          { top: "16%", left: "20%", delay: "0.45s" },
          { top: "20%", left: "78%", delay: "0.58s" },
          { top: "76%", left: "22%", delay: "0.71s" },
          { top: "74%", left: "76%", delay: "0.84s" },
        ].map((s, i) => (
          <svg
            key={i}
            data-lilyco-motion
            viewBox="0 0 24 24"
            className="pointer-events-none absolute z-20 h-7 w-7 text-[#faf7d9]"
            style={{
              top: s.top,
              left: s.left,
              animation: `lilyco-star-twinkle 1s var(--lilyco-ease-pop) ${s.delay} both`,
            }}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 1 14.5 9.5 23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5L12 1Z" />
          </svg>
        ))}

        {/* Stage 1 center banner */}
        <div
          data-lilyco-motion
          className="relative z-20 border-y-4 border-[#283c5f] bg-[#faf7d9] px-8 py-4 text-center shadow-xl"
          style={{ animation: "lilyco-pop-in 0.5s var(--lilyco-ease-overshoot) 0.55s both" }}
        >
          <h3 className="text-2xl font-black tracking-[0.2em] text-[#283c5f] sm:text-3xl">
            {title}
          </h3>
          <p className="mt-1 font-mono text-xs font-bold tracking-[0.24em] text-[#c45c66]">
            {subtitle}
          </p>
        </div>
      </div>

      {/* ===================== STAGE 2: TURNING BARS + FRAMED RECT + KINETIC WORDS ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center bg-[#43445b]"
        style={{
          opacity: 0,
          animation: "lilyco-stage-enter 0.45s var(--lilyco-ease-whip) 2.05s forwards",
        }}
      >
        {/* Top & bottom turning accent bars */}
        <span
          data-lilyco-motion
          className="pointer-events-none absolute top-10 right-0 left-0 h-3 bg-[#c3ce5f]"
          style={{ animation: "lilyco-slide-right 0.5s var(--lilyco-ease-whip) 2.15s both" }}
        />
        <span
          data-lilyco-motion
          className="pointer-events-none absolute right-0 bottom-14 left-0 h-3 bg-[#4aa9a4]"
          style={{ animation: "lilyco-slide-left 0.5s var(--lilyco-ease-whip) 2.15s both" }}
        />

        <div className="pointer-events-none absolute top-14 right-14">
          <RadialSparkBurst color="#faf7d9" size={110} delayMs={2350} />
        </div>

        {/* Framed rect with staggered kinetic word */}
        <div className="relative z-10 flex flex-col items-center border-2 border-[#faf7d9] bg-[#283c5f]/90 px-8 py-6 shadow-2xl">
          <span className="mb-2 font-mono text-[10px] font-bold tracking-[0.3em] text-[#c3ce5f]">
            STAGE 02 · RECT & WORDS
          </span>
          <div className="flex items-center gap-1.5">
            {stage2Title.split("").map((ch, i) => (
              <span
                key={`${ch}-${i}`}
                data-lilyco-motion
                className="font-mono text-2xl font-black text-[#faf7d9] sm:text-3xl"
                style={{
                  opacity: 0,
                  animation: `lilyco-char-drop 0.4s var(--lilyco-ease-overshoot) ${2.3 + i * 0.055}s forwards`,
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>

      <KineticCurtain
        strips={4}
        colors={["#c45c66", "#4aa9a4", "#c3ce5f", "#faf7d9"]}
        delayMs={3550}
        onComplete={onComplete}
      />
    </div>
  );
}
