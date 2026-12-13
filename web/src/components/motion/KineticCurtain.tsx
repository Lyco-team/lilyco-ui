export interface KineticCurtainProps {
  /** Number of curtain strips */
  strips?: number;
  /** Strip colors cycled */
  colors?: string[];
  /** Delay before curtain sweeps in (ms) */
  delayMs?: number;
  /** Stagger between strips (ms) */
  staggerMs?: number;
  /** Fires when the final strip finishes */
  onComplete?: () => void;
  className?: string;
}

/**
 * Multi-strip chapter-ending curtain (`version-1__end` / `version-2__end` / `version-6__end`):
 * Sweeps across the viewport and triggers `onComplete` via pure CSS `onAnimationEnd`.
 */
export function KineticCurtain({
  strips = 5,
  colors = ["#283c5f", "#c45c66", "#4aa9a4", "#c3ce5f", "#faf7d9"],
  delayMs = 2600,
  staggerMs = 65,
  onComplete,
  className = "",
}: KineticCurtainProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-30 flex ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: strips }).map((_, i) => {
        const isLast = i === strips - 1;
        return (
          <div
            key={i}
            data-lilyco-motion
            className="flex-1"
            style={{
              backgroundColor: colors[i % colors.length],
              transform: "scaleY(0)",
              transformOrigin: "bottom center",
              animation: `lilyco-curtain-sweep 520ms var(--lilyco-ease-whip) ${delayMs + i * staggerMs}ms forwards`,
            }}
            onAnimationEnd={isLast ? onComplete : undefined}
          />
        );
      })}
    </div>
  );
}
