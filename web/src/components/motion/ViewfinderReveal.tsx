import type { CSSProperties } from "react";

export interface ViewfinderRevealProps {
  /** Main title revealed behind wipe blocks */
  title: string;
  /** Secondary uppercase caption / version badge */
  subtitle?: string;
  /** Background surface color (default: Cowardly Witch blueprint slate #43445b) */
  backgroundColor?: string;
  /** Accent color for wipe blocks & highlights */
  accentColor?: string;
  /** Total duration before firing onComplete (ms), defaults to 2200 */
  durationMs?: number;
  /** Triggered when the final CSS animation completes */
  onComplete?: () => void;
  className?: string;
}

/**
 * Blueprint grid + 4 animated L-shaped corner brackets + 4-edge sequential border draw
 * + dual wipe-block text reveal (extracted from Cowardly Witch `version-view`).
 */
export function ViewfinderReveal({
  title,
  subtitle = "LILYCO MOTION STAGE",
  backgroundColor = "#43445b",
  accentColor = "#faf7d9",
  durationMs = 2200,
  onComplete,
  className = "",
}: ViewfinderRevealProps) {
  const whip = "var(--lilyco-ease-whip)";
  const snap = "var(--lilyco-ease-snap)";
  const endDelay = `${Math.max(1.2, (durationMs - 350) / 1000).toFixed(2)}s`;

  const lineStyle = (delay: string, axis: "x" | "y", origin: string): CSSProperties => ({
    transformOrigin: origin,
    transform: axis === "x" ? "scaleX(0)" : "scaleY(0)",
    animation: `${axis === "x" ? "lilyco-draw-x" : "lilyco-draw-y"} 0.55s ${snap} ${delay} forwards`,
  });

  return (
    <div
      data-lilyco-motion
      className={`lilyco-blueprint-grid relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
      style={{
        backgroundColor,
        animation: `lilyco-slide-top 0.5s ${whip} forwards`,
      }}
    >
      {/* 4 L-shaped viewfinder corner brackets */}
      <span
        data-lilyco-motion
        className="pointer-events-none absolute top-5 left-5 h-9 w-9 border-t-[3px] border-l-[3px] border-white"
        style={{
          opacity: 0,
          animation: `lilyco-pop-in 0.45s ${whip} 0.2s forwards`,
        }}
      />
      <span
        data-lilyco-motion
        className="pointer-events-none absolute top-5 right-5 h-9 w-9 border-t-[3px] border-r-[3px] border-white"
        style={{
          opacity: 0,
          animation: `lilyco-pop-in 0.45s ${whip} 0.25s forwards`,
        }}
      />
      <span
        data-lilyco-motion
        className="pointer-events-none absolute bottom-5 left-5 h-9 w-9 border-b-[3px] border-l-[3px] border-white"
        style={{
          opacity: 0,
          animation: `lilyco-pop-in 0.45s ${whip} 0.3s forwards`,
        }}
      />
      <span
        data-lilyco-motion
        className="pointer-events-none absolute right-5 bottom-5 h-9 w-9 border-r-[3px] border-b-[3px] border-white"
        style={{
          opacity: 0,
          animation: `lilyco-pop-in 0.45s ${whip} 0.35s forwards`,
        }}
      />

      {/* Sequential 4-edge hairline inner frame */}
      <div className="pointer-events-none absolute inset-8">
        <span
          data-lilyco-motion
          className="absolute top-0 right-0 left-0 h-px bg-white/75"
          style={lineStyle("0.32s", "x", "left center")}
        />
        <span
          data-lilyco-motion
          className="absolute top-0 right-0 bottom-0 w-px bg-white/75"
          style={lineStyle("0.42s", "y", "center top")}
        />
        <span
          data-lilyco-motion
          className="absolute right-0 bottom-0 left-0 h-px bg-white/75"
          style={lineStyle("0.52s", "x", "right center")}
        />
        <span
          data-lilyco-motion
          className="absolute top-0 bottom-0 left-0 w-px bg-white/75"
          style={lineStyle("0.62s", "y", "center bottom")}
        />
      </div>

      {/* Center dual-block wipe reveal */}
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <div className="relative overflow-hidden px-4 py-1.5">
          <div
            data-lilyco-motion
            className="text-3xl font-black tracking-[0.22em] text-white uppercase sm:text-5xl"
            style={{
              opacity: 0,
              animation: `lilyco-fade-in 0.01s linear 0.78s forwards`,
            }}
          >
            {title}
          </div>
          <span
            data-lilyco-motion
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundColor: accentColor,
              transform: "scaleX(0)",
              animation: `lilyco-wipe-block 0.75s ${whip} 0.45s forwards`,
            }}
          />
        </div>

        {subtitle && (
          <div className="relative overflow-hidden px-3 py-1">
            <div
              data-lilyco-motion
              className="font-mono text-xs font-semibold tracking-[0.35em] text-white/85 uppercase sm:text-sm"
              style={{
                opacity: 0,
                animation: `lilyco-fade-in 0.01s linear 0.96s forwards`,
              }}
            >
              {subtitle}
            </div>
            <span
              data-lilyco-motion
              className="pointer-events-none absolute inset-0 bg-[#4aa9a4]"
              style={{
                transform: "scaleX(0)",
                animation: `lilyco-wipe-block 0.7s ${whip} 0.65s forwards`,
              }}
            />
          </div>
        )}
      </div>

      {/* Terminal sentinel that fires onComplete via pure CSS onAnimationEnd */}
      <span
        data-lilyco-motion
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        style={{
          animation: `lilyco-fade-in 0.35s linear ${endDelay} forwards`,
        }}
        onAnimationEnd={onComplete}
      />
    </div>
  );
}
