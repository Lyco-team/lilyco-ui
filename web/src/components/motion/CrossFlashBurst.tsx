export interface CrossFlashBurstProps {
  /** Stroke ring & laser line color */
  color?: string;
  /** Delay before flash fires in ms */
  delayMs?: number;
  /** Loop infinitely for standalone preview */
  loop?: boolean;
  className?: string;
}

/**
 * Global Effect 3 (`effect-3` in Cowardly Witch):
 * Dual concentric stroke rings (`60vmin` + `40vmin` scaled) + 4 razor-sharp ±10° angled laser cross-lines
 * shooting outward from the center.
 */
export function CrossFlashBurst({
  color = "#ffffff",
  delayMs = 0,
  loop = false,
  className = "",
}: CrossFlashBurstProps) {
  const iter = loop ? "infinite" : "1";
  const fill = loop ? "both" : "forwards";

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Dual concentric stroke rings */}
      <span
        data-lilyco-motion
        className="absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
        style={{
          borderColor: color,
          opacity: 0,
          animation: `lilyco-effect-3-circle 780ms var(--lilyco-ease-overshoot) ${delayMs}ms ${iter} ${fill}`,
        }}
      />
      <span
        data-lilyco-motion
        className="absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
        style={{
          borderColor: color,
          opacity: 0,
          animation: `lilyco-effect-3-circle 780ms var(--lilyco-ease-overshoot) ${delayMs + 90}ms ${iter} ${fill}`,
        }}
      />

      {/* 4 ±10° angled laser cross-lines shooting left & right from center */}
      {[
        { side: "left", deg: 10, anim: "lilyco-effect-3-line-l" },
        { side: "left", deg: -10, anim: "lilyco-effect-3-line-l" },
        { side: "right", deg: 10, anim: "lilyco-effect-3-line-r" },
        { side: "right", deg: -10, anim: "lilyco-effect-3-line-r" },
      ].map((l, i) => (
        <div
          key={i}
          className={`absolute top-1/2 h-[2px] w-[55%] overflow-hidden ${
            l.side === "left" ? "right-1/2 origin-right" : "left-1/2 origin-left"
          }`}
          style={{ transform: `translateY(-50%) rotate(${l.deg}deg)` }}
        >
          <span
            data-lilyco-motion
            className="block h-full w-full"
            style={{
              backgroundColor: color,
              transform: l.side === "left" ? "translateX(100%)" : "translateX(-100%)",
              animation: `${l.anim} 620ms var(--lilyco-ease-whip) ${delayMs + 60}ms ${iter} ${fill}`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
