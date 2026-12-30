import type { ReactNode } from "react";
import { X } from "lucide-react";

export interface PolkaDrawerItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
}

export interface PolkaDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  watermarkLetter?: string;
  watermarkSubLeft?: string;
  watermarkSubRight?: string;
  items: PolkaDrawerItem[];
  swatches?: string[];
  className?: string;
}

const DEFAULT_SWATCHES = ["#c45c66", "#c3ce5f", "#283c5f", "#4aa9a4"];

/**
 * Split-screen polka-dot hero backdrop + stitched slide-in right drawer
 * (extracted from Cowardly Witch `.menu`, `.menu__space`, `.menu__box`).
 */
export function PolkaDrawer({
  open,
  onClose,
  title = "どれにする？",
  watermarkLetter = "W",
  watermarkSubLeft = "Cowardly",
  watermarkSubRight = "itch",
  items,
  swatches = DEFAULT_SWATCHES,
  className = "",
}: PolkaDrawerProps) {
  if (!open) return null;

  return (
    <div
      className={`absolute inset-0 z-50 flex overflow-hidden ${className}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Left polka-dot hero backdrop */}
      <button
        type="button"
        aria-label="Close menu backdrop"
        data-lilyco-motion
        onClick={onClose}
        className="lilyco-polka-bg relative hidden flex-1 cursor-pointer items-center justify-center overflow-hidden sm:flex"
        style={{
          animation: "lilyco-fade-in 0.35s var(--lilyco-ease-decel) forwards",
        }}
      >
        <div
          data-lilyco-motion
          className="relative flex items-center justify-center select-none"
          style={{
            animation: "lilyco-pop-in 0.55s var(--lilyco-ease-overshoot) 0.1s both",
          }}
        >
          <span className="text-[12rem] leading-none font-black tracking-tighter text-[#283c5f] md:text-[16rem]">
            {watermarkLetter}
          </span>
          <span className="pointer-events-none absolute top-8 left-2 rotate-[72deg] font-mono text-lg font-bold tracking-[0.28em] text-[#faf7d9]">
            {watermarkSubLeft}
          </span>
          <span className="pointer-events-none absolute right-0 bottom-8 -rotate-[72deg] font-mono text-2xl font-bold tracking-[0.22em] text-[#283c5f]">
            {watermarkSubRight}
          </span>
        </div>
      </button>

      {/* Right stitched drawer panel */}
      <aside
        data-lilyco-motion
        className="relative flex h-full w-full flex-col justify-between bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] shadow-2xl sm:w-[300px]"
        style={{
          animation: "lilyco-slide-left 0.45s var(--lilyco-ease-whip) forwards",
        }}
      >
        {/* Dashed inner frame */}
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-dashed border-[#283c5f]/40" />

        {/* Header */}
        <div className="relative flex items-center justify-center bg-[#4aa9a4] py-6 text-[#283c5f]">
          <h3 className="text-lg font-black tracking-wider">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="absolute top-2 right-2 sm:-top-3 sm:-right-3 flex h-12 w-12 sm:h-14 sm:w-14 cursor-pointer items-center justify-center rounded-full border border-dashed border-[#283c5f]/50 bg-white text-[#283c5f] shadow-md transition-transform duration-300 hover:rotate-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Staggered pill nav links */}
        <nav className="relative z-10 flex flex-1 flex-col justify-center gap-3.5 px-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-lilyco-motion
              onClick={() => {
                item.onSelect();
                onClose();
              }}
              className="lilyco-radial-btn group flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-full bg-[#faf7d9] px-5 py-3 text-left text-sm font-bold text-[#283c5f] transition-colors duration-300 hover:text-white"
              style={
                {
                  "--lilyco-fill": "#283c5f",
                  opacity: 0,
                  animation: `lilyco-pop-in 0.45s var(--lilyco-ease-overshoot) ${160 + idx * 75}ms forwards`,
                } as React.CSSProperties
              }
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom 4-color palette swatches + teal footer bar */}
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2.5 pb-5">
            {swatches.map((hex) => (
              <span
                key={hex}
                className="h-3.5 w-3.5 rounded-[2px]"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <div className="h-4 w-full bg-[#4aa9a4]" />
        </div>
      </aside>
    </div>
  );
}
