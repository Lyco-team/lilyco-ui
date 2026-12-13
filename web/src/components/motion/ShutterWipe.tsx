import type { ReactNode } from "react";

export interface ShutterWipeProps {
  /** Number of parallel shutter strips (default: 4) */
  strips?: number;
  /** Direction of shutter motion */
  direction?: "vertical" | "horizontal";
  /** Palette cycled across strips */
  colors?: string[];
  /** Stagger delay between adjacent strips in ms */
  staggerMs?: number;
  /** Duration of each strip animation in ms */
  durationMs?: number;
  /** Optional content displayed beneath / revealed between shutters */
  children?: ReactNode;
  /** Fires when the final strip finishes */
  onComplete?: () => void;
  className?: string;
}

const DEFAULT_COLORS = ["#283c5f", "#c45c66", "#4aa9a4", "#c3ce5f"];

/**
 * Multi-strip kinetic shutter transition (extracted from Cowardly Witch `version-6` & `version-2`).
 * Uses `--lilyco-ease-whip` for high-energy anime MG scene cuts.
 */
export function ShutterWipe({
  strips = 4,
  direction = "vertical",
  colors = DEFAULT_COLORS,
  staggerMs = 95,
  durationMs = 1100,
  children,
  onComplete,
  className = "",
}: ShutterWipeProps) {
  const isVertical = direction === "vertical";
  const keyframe = isVertical ? "lilyco-shutter-v" : "lilyco-shutter-h";

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {children && (
        <div className="relative z-0 flex h-full w-full items-center justify-center">
          {children}
        </div>
      )}

      <div
        className={`pointer-events-none absolute inset-0 z-20 flex ${
          isVertical ? "flex-row" : "flex-col"
        }`}
      >
        {Array.from({ length: strips }).map((_, i) => {
          const isLast = i === strips - 1;
          const color = colors[i % colors.length];
          return (
            <div
              key={i}
              data-lilyco-motion
              className="flex-1"
              style={{
                backgroundColor: color,
                transform: isVertical ? "translateY(100%)" : "translateX(-100%)",
                animation: `${keyframe} ${durationMs}ms var(--lilyco-ease-whip) ${i * staggerMs}ms forwards`,
              }}
              onAnimationEnd={isLast ? onComplete : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}
