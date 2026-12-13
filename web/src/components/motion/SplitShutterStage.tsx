import { KineticCurtain } from "./KineticCurtain";
import { RadialSparkBurst } from "./RadialSparkBurst";

export interface SplitShutterPanel {
  id: string;
  label: string;
  tag: string;
  color: string;
}

export interface SplitShutterStageProps {
  /** 4 split panels sliding in from alternating directions */
  panels?: SplitShutterPanel[];
  /** Enable dual-layer closing shutters + 6-strip end curtain */
  closeShutter?: boolean;
  onComplete?: () => void;
  className?: string;
}

const DEFAULT_PANELS: SplitShutterPanel[] = [
  { id: "p1", label: "01", tag: "PROLOGUE", color: "#c45c66" },
  { id: "p2", label: "02", tag: "ORBITAL", color: "#4aa9a4" },
  { id: "p3", label: "03", tag: "PHYSICS", color: "#c3ce5f" },
  { id: "p4", label: "04", tag: "FINALE", color: "#283c5f" },
];

/**
 * Version 6 Full Choreography (extracted from Cowardly Witch `version-6`):
 * - 4 staggered vertical columns (`area-1..4`), EACH with its own 4-edge inner frame + RadialSparkBurst (`effect-2`) + layered typography
 * - Dual-layer high-speed closing shutters (`stage-1__shutter` + `stage-1__shutter-2`) + 6-strip end curtain
 */
export function SplitShutterStage({
  panels = DEFAULT_PANELS,
  closeShutter = true,
  onComplete,
  className = "",
}: SplitShutterStageProps) {
  return (
    <div
      className={`relative flex h-full w-full overflow-hidden bg-[#141416] select-none ${className}`}
    >
      {/* 4 staggered vertical showcase columns, each with inner frame + Effect-2 spark burst */}
      <div className="flex h-full w-full">
        {panels.map((p, i) => {
          const anim = i % 2 === 0 ? "lilyco-slide-top" : "lilyco-slide-bottom";
          const baseDelay = i * 160;
          return (
            <div
              key={p.id}
              data-lilyco-motion
              className="relative flex flex-1 flex-col items-center justify-center overflow-hidden border-r border-white/15 px-2 text-center last:border-r-0"
              style={{
                backgroundColor: p.color,
                animation: `${anim} 0.65s var(--lilyco-ease-whip) ${baseDelay}ms both`,
              }}
            >
              {/* Per-column 4-edge animated inner frame */}
              <div
                data-lilyco-motion
                className="pointer-events-none absolute inset-3 border border-white/45"
                style={{
                  opacity: 0,
                  animation: `lilyco-fade-in 0.45s var(--lilyco-ease-snap) ${baseDelay + 260}ms forwards`,
                }}
              />

              {/* Per-column Effect-2 8-spoke RadialSparkBurst (matches original version-6 Ke {color:"#fff"}) */}
              <div className="pointer-events-none absolute">
                <RadialSparkBurst
                  color="#ffffff"
                  size={120}
                  delayMs={baseDelay + 360}
                />
              </div>

              <span
                data-lilyco-motion
                className="relative z-10 font-mono text-4xl font-black text-white/95 sm:text-5xl"
                style={{
                  opacity: 0,
                  animation: `lilyco-char-drop 0.45s var(--lilyco-ease-overshoot) ${baseDelay + 220}ms forwards`,
                }}
              >
                {p.label}
              </span>
              <span
                data-lilyco-motion
                className="relative z-10 mt-2 rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.25em] text-white"
                style={{
                  opacity: 0,
                  animation: `lilyco-fade-in 0.4s ease ${baseDelay + 340}ms forwards`,
                }}
              >
                {p.tag}
              </span>
            </div>
          );
        })}
      </div>

      {/* Dual-layer high-speed closing shutters */}
      {closeShutter && (
        <>
          <div
            data-lilyco-motion
            className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-1/2 bg-[#faf7d9]"
            style={{
              transform: "translateY(-100%)",
              animation: "lilyco-close-shutter-top 0.48s var(--lilyco-ease-whip) 1.75s forwards",
            }}
          />
          <div
            data-lilyco-motion
            className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-1/2 bg-[#faf7d9]"
            style={{
              transform: "translateY(100%)",
              animation: "lilyco-close-shutter-bottom 0.48s var(--lilyco-ease-whip) 1.75s forwards",
            }}
          />
          <KineticCurtain
            strips={6}
            colors={["#283c5f", "#c45c66", "#4aa9a4", "#c3ce5f", "#283c5f", "#4a3f55"]}
            delayMs={2220}
            staggerMs={55}
            onComplete={onComplete}
          />
        </>
      )}

      {!closeShutter && (
        <span
          data-lilyco-motion
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          style={{ animation: "lilyco-fade-in 0.3s linear 2.2s forwards" }}
          onAnimationEnd={onComplete}
        />
      )}
    </div>
  );
}
