export interface RingRippleBurstProps {
  /** Outer ring color (fills first) */
  color1?: string;
  /** Inner punch-out color (fills 55ms later, creating hollow ring illusion) */
  color2?: string;
  /** Diameter in px */
  size?: number;
  /** Animation delay in ms */
  delayMs?: number;
  /** Animation duration in ms */
  durationMs?: number;
  /** Loop infinitely for standalone preview */
  loop?: boolean;
  className?: string;
}

/**
 * Global Effect 1 (`effect-1` in Cowardly Witch):
 * Dual concentric circles scaling 0 -> 1 with a 55ms stagger so `color2` punches out `color1`,
 * creating a crisp anime shockwave ring burst with zero SVG/canvas overhead.
 */
export function RingRippleBurst({
  color1 = "#faf7d9",
  color2 = "#283c5f",
  size = 180,
  delayMs = 0,
  durationMs = 620,
  loop = false,
  className = "",
}: RingRippleBurstProps) {
  const iter = loop ? "infinite" : "1";
  const fill = loop ? "both" : "forwards";

  return (
    <div
      className={`pointer-events-none relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        data-lilyco-motion
        className="absolute inset-0 rounded-full"
        style={{
          backgroundColor: color1,
          transform: "scale(0)",
          animation: `lilyco-effect-1-scale ${durationMs}ms var(--lilyco-ease-overshoot) ${delayMs}ms ${iter} ${fill}`,
        }}
      />
      <span
        data-lilyco-motion
        className="absolute inset-0 rounded-full"
        style={{
          backgroundColor: color2,
          transform: "scale(0)",
          animation: `lilyco-effect-1-scale ${durationMs}ms var(--lilyco-ease-overshoot) ${delayMs + 65}ms ${iter} ${fill}`,
        }}
      />
    </div>
  );
}
