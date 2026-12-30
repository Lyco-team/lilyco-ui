import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

export type RadialFillVariant = "circle" | "pill" | "square";

export interface RadialFillButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RadialFillVariant;
  /** Fill color of the expanding ::before circle */
  fillColor?: string;
  /** Resting surface color */
  surfaceColor?: string;
  /** Resting text/icon color */
  inkColor?: string;
  /** Hover text/icon color */
  hoverInkColor?: string;
  icon?: ReactNode;
  children?: ReactNode;
}

/**
 * Center-expanding radial hover button (extracted from Cowardly Witch `.last-chapter__sns-nav` & `.last-chapter__menu-btn`).
 * Pure CSS `::before` scale(0 -> 1.25) with `--lilyco-ease-ripple`.
 */
export function RadialFillButton({
  variant = "circle",
  fillColor = "#4aa9a4",
  surfaceColor = "#faf7d9",
  inkColor = "#283c5f",
  hoverInkColor = "#ffffff",
  icon,
  children,
  className = "",
  style,
  ...rest
}: RadialFillButtonProps) {
  const shapeClass =
    variant === "circle"
      ? "h-12 w-12 rounded-full p-0"
      : variant === "square"
        ? "h-12 w-12 rounded-md border border-dashed border-[#283c5f]/50 p-0"
        : "min-h-12 rounded-full px-5 py-2.5";

  return (
    <button
      type="button"
      data-lilyco-motion
      className={`lilyco-radial-btn group inline-flex cursor-pointer items-center justify-center gap-2 font-semibold transition-colors duration-300 ${shapeClass} ${className}`}
      style={
        {
          "--lilyco-fill": fillColor,
          backgroundColor: surfaceColor,
          color: inkColor,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      <span
        className="inline-flex items-center justify-center gap-2 transition-colors duration-300 group-hover:text-[var(--lilyco-hover-ink)]"
        style={{ "--lilyco-hover-ink": hoverInkColor } as CSSProperties}
      >
        {icon}
        {children}
      </span>
    </button>
  );
}
