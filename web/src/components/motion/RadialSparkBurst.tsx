export interface RadialSparkBurstProps {
  /** Spark spoke color */
  color?: string;
  /** Number of radial spokes (default: 8, matching Cowardly Witch `effect-2`) */
  spokes?: number;
  /** Diameter in px */
  size?: number;
  /** Delay before burst fires in ms */
  delayMs?: number;
  /** Duration of shoot-out in ms */
  durationMs?: number;
  /** Loop infinitely for standalone preview */
  loop?: boolean;
  className?: string;
}

/**
 * Global Effect 2 (`effect-2` in Cowardly Witch):
 * 8-spoke radial firework burst where each spoke shoots outward through an overflow-hidden track.
 * Reused across Version 3 (around Stage 2 cards) and Version 6 (inside every split area).
 */
export function RadialSparkBurst({
  color = "#ffffff",
  spokes = 8,
  size = 160,
  delayMs = 0,
  durationMs = 520,
  loop = false,
  className = "",
}: RadialSparkBurstProps) {
  const iter = loop ? "infinite" : "1";
  const fill = loop ? "both" : "forwards";

  return (
    <div
      className={`pointer-events-none relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {Array.from({ length: spokes }).map((_, i) => {
        const deg = (360 / spokes) * i;
        return (
          <div
            key={i}
            className="absolute top-0 left-1/2 h-full w-1 -translate-x-1/2"
            style={{ transform: `rotate(${deg}deg)` }}
          >
            <div className="h-[24%] w-full overflow-hidden">
              <span
                data-lilyco-motion
                className="block h-full w-full rounded-full"
                style={{
                  backgroundColor: color,
                  transform: "translateY(100%)",
                  animation: `lilyco-effect-2-shoot ${durationMs}ms var(--lilyco-ease-snap) ${delayMs}ms ${iter} ${fill}`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
