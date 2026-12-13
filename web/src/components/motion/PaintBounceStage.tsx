import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { KineticCurtain } from "./KineticCurtain";
import { RingRippleBurst } from "./RingRippleBurst";

export interface PaintBounceStageProps {
  title?: string;
  subtitle?: string;
  palette?: [string, string, string, string];
  children?: ReactNode;
  onComplete?: () => void;
  className?: string;
}

const DEFAULT_PALETTE: [string, string, string, string] = [
  "#df7d81",
  "#f2c047",
  "#8fcdda",
  "#c7d35e",
];

/**
 * Version 5 Full Two-Stage Choreography (extracted from Cowardly Witch `version-5`):
 * - Stage 1: Top dripping 4-color paint curtain + gravity-eased bouncing orb + jumping card
 * - Stage 2: 3-column areas (`#C7D35E`, `#F2C047`, `#8FCDDA`) each firing its own RingRippleBurst (`effect-1`) + jumping emblems + 4-panel closing curtain
 */
export function PaintBounceStage({
  title = "PAINT BOUNCE",
  subtitle = "VERSION 05 · GRAVITY + 3× AREA BURST",
  palette = DEFAULT_PALETTE,
  children,
  onComplete,
  className = "",
}: PaintBounceStageProps) {
  const stage2Areas = [
    { id: "area-1", label: "AREA 01", color: "#C7D35E", delay: 2150 },
    { id: "area-2", label: "AREA 02", color: "#F2C047", delay: 2300 },
    { id: "area-3", label: "AREA 03", color: "#8FCDDA", delay: 2450 },
  ];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#faf7d9] select-none ${className}`}
    >
      {/* ===================== STAGE 1: DRIPPING PAINT + BOUNCE BALL ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: "lilyco-stage-exit 0.4s var(--lilyco-ease-whip) 1.95s forwards",
        }}
      >
        <div className="pointer-events-none absolute inset-0 flex">
          {palette.map((color, i) => (
            <div
              key={color}
              data-lilyco-motion
              className="relative flex-1"
              style={{
                backgroundColor: color,
                animation: `lilyco-paint-drip 0.6s var(--lilyco-ease-gravity) ${i * 100}ms both`,
              }}
            >
              <span
                className="absolute right-0 -bottom-6 left-0 h-12 rounded-b-full"
                style={{ backgroundColor: color }}
              />
            </div>
          ))}
        </div>

        {/* Gravity-eased bouncing orb */}
        <span
          data-lilyco-motion
          className="pointer-events-none absolute z-20 h-9 w-9 rounded-full border-2 border-[#283c5f] bg-[#faf7d9] shadow-lg"
          style={{ animation: "lilyco-bounce-arc 1.4s linear 0.3s both" }}
        />

        <div
          data-lilyco-motion
          className="relative z-20 rounded-2xl border-[3px] border-[#283c5f] bg-[#faf7d9] px-8 py-6 text-center shadow-2xl"
          style={{
            animation:
              "lilyco-pop-in 0.5s var(--lilyco-ease-overshoot) 0.9s both, lilyco-jump 1.5s var(--lilyco-ease-overshoot) 1.4s infinite",
          }}
        >
          {children ?? (
            <>
              <h3 className="text-2xl font-black tracking-[0.2em] text-[#283c5f] sm:text-3xl">
                {title}
              </h3>
              <p className="mt-1.5 font-mono text-xs font-bold tracking-[0.22em] text-[#4aa9a4]">
                {subtitle}
              </p>
            </>
          )}
        </div>
      </div>

      {/* ===================== STAGE 2: 3-AREA TRIPLE RING BURST + JUMPING EMBLEMS ===================== */}
      <div
        data-lilyco-motion
        className="absolute inset-0 flex"
        style={{
          opacity: 0,
          animation: "lilyco-stage-enter 0.45s var(--lilyco-ease-whip) 2.05s forwards",
        }}
      >
        {stage2Areas.map((area, idx) => (
          <div
            key={area.id}
            data-lilyco-motion
            className="relative flex flex-1 flex-col items-center justify-center overflow-hidden border-r border-white/30 last:border-r-0"
            style={{
              backgroundColor: area.color,
              animation: `lilyco-slide-top 0.55s var(--lilyco-ease-whip) ${2.05 + idx * 0.12}s both`,
            }}
          >
            {/* Original Version 5 effect-1 per area (white -> area color punch-out!) */}
            <div className="pointer-events-none absolute">
              <RingRippleBurst
                color1="#ffffff"
                color2={area.color}
                size={150}
                delayMs={area.delay + 120}
              />
            </div>

            <div
              data-lilyco-motion
              className="relative z-10 flex flex-col items-center gap-2"
              style={{
                animation: `lilyco-jump 1.4s var(--lilyco-ease-overshoot) ${2.35 + idx * 0.14}s infinite`,
              }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#283c5f] bg-[#faf7d9] text-[#283c5f] shadow-md">
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-[#283c5f] px-3 py-0.5 font-mono text-[10px] font-bold tracking-[0.22em] text-[#faf7d9]">
                {area.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <KineticCurtain
        strips={4}
        colors={["#283c5f", "#c45c66", "#4aa9a4", "#faf7d9"]}
        delayMs={3600}
        onComplete={onComplete}
      />
    </div>
  );
}
