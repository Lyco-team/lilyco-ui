import type { ReactNode } from "react";

export interface HangingOrnamentItem {
  id: string;
  /** Horizontal offset as percentage string (e.g. "16%") */
  left: string;
  /** Thread length in px */
  length: number;
  /** Shape or custom node */
  kind?: "star" | "moon" | "dot";
  /** Entry animation delay in ms */
  delayMs?: number;
  color?: string;
}

export interface StitchedFrameProps {
  /** Frame border color */
  borderColor?: string;
  /** Optional top bar color (like Cowardly Witch subpages #c45c66) */
  topBarColor?: string;
  /** Optional bottom bar color (like Cowardly Witch subpages #c3ce5f) */
  bottomBarColor?: string;
  /** Optional hanging thread ornaments */
  ornaments?: HangingOrnamentItem[];
  /** Rounded corners on the stitched frame */
  rounded?: boolean;
  children?: ReactNode;
  className?: string;
}

function OrnamentGlyph({ kind = "star", color = "#faf7d9" }: { kind?: HangingOrnamentItem["kind"]; color?: string }) {
  if (kind === "moon") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill={color} aria-hidden="true">
        <path d="M14.5 2.5a9.5 9.5 0 1 0 7 15.9 7.8 7.8 0 0 1-7-15.9Z" />
      </svg>
    );
  }
  if (kind === "dot") {
    return <span className="block h-3 w-3 rounded-full" style={{ backgroundColor: color }} />;
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill={color} aria-hidden="true">
      <path d="M12 2.2 14.9 8.2l6.6.9-4.8 4.6 1.2 6.5L12 17.1 6.1 20.2l1.2-6.5-4.8-4.6 6.6-.9L12 2.2Z" />
    </svg>
  );
}

/**
 * Stitched dashed border frame with optional top/bottom accent bars and hanging thread ornaments
 * (extracted from Cowardly Witch `.last-chapter__frame` & `.page__frame`).
 */
export function StitchedFrame({
  borderColor = "#faf7d9",
  topBarColor,
  bottomBarColor,
  ornaments = [],
  rounded = false,
  children,
  className = "",
}: StitchedFrameProps) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {topBarColor && (
        <div
          data-lilyco-motion
          className="pointer-events-none absolute top-0 right-0 left-0 z-0 h-8"
          style={{
            backgroundColor: topBarColor,
            animation: "lilyco-slide-bottom 0.45s var(--lilyco-ease-snap) forwards",
          }}
        />
      )}

      {bottomBarColor && (
        <div
          data-lilyco-motion
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 h-8"
          style={{
            backgroundColor: bottomBarColor,
            animation: "lilyco-slide-top 0.45s var(--lilyco-ease-snap) forwards",
          }}
        />
      )}

      {/* Stitched dashed inner border */}
      <div
        data-lilyco-motion
        className={`pointer-events-none absolute inset-3 z-20 border-[3px] border-dashed ${
          rounded ? "rounded-2xl" : "rounded-sm"
        }`}
        style={{
          borderColor,
          opacity: 0,
          animation: "lilyco-fade-in 0.55s var(--lilyco-ease-decel) 0.15s forwards",
        }}
      />

      {/* Hanging thread ornaments */}
      {ornaments.map((item) => (
        <div
          key={item.id}
          data-lilyco-motion
          className="pointer-events-none absolute top-0 z-10 flex flex-col items-center"
          style={{
            left: item.left,
            transformOrigin: "top center",
            animation: `lilyco-thread-drop 0.7s var(--lilyco-ease-overshoot) ${item.delayMs ?? 200}ms both`,
          }}
        >
          <div
            data-lilyco-motion
            className="flex flex-col items-center"
            style={{
              transformOrigin: "top center",
              animation: `lilyco-pendulum ${3.2 + (item.length % 15) * 0.12}s ease-in-out infinite`,
            }}
          >
            <span
              className="block w-px opacity-75"
              style={{
                height: `${item.length}px`,
                backgroundColor: item.color ?? borderColor,
              }}
            />
            <div className="-mt-1">
              <OrnamentGlyph kind={item.kind} color={item.color ?? borderColor} />
            </div>
          </div>
        </div>
      ))}

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
