import { Search } from "lucide-react";

export interface PrologueSearchHeroProps {
  /** Text revealed inside the tilted search bar */
  queryText?: string;
  /** Optional subtitle shown below the circle */
  caption?: string;
  /** Show SKIP button in bottom-right corner */
  showSkip?: boolean;
  onSkip?: () => void;
  /** Fires when the prologue sequence finishes */
  onComplete?: () => void;
  className?: string;
}

function AsteriskGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M11 2h2v20h-2z" />
      <path d="M2 11h20v2H2z" />
      <path d="M4.2 5.6 5.6 4.2l14.2 14.2-1.4 1.4z" />
      <path d="M18.4 4.2 19.8 5.6 5.6 19.8 4.2 18.4z" />
    </svg>
  );
}

/**
 * Expanding circular canvas + tilted search bar snapping level + blooming asterisks
 * + pure CSS clip-path typewriter reveal (extracted from Cowardly Witch `prologue`).
 */
export function PrologueSearchHero({
  queryText = "cowardly-witch.lilyco.ui",
  caption = "臆病な魔女は、Webサイトに魔法をかけた。",
  showSkip = true,
  onSkip,
  onComplete,
  className = "",
}: PrologueSearchHeroProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-white select-none ${className}`}
    >
      {/* Expanding pale circle backdrop */}
      <div
        data-lilyco-motion
        className="flex h-[320px] w-[320px] items-center justify-center rounded-full bg-[#ececef] sm:h-[420px] sm:w-[420px]"
        style={{
          animation: "lilyco-scale-in 0.75s var(--lilyco-ease-whip) forwards",
        }}
      >
        {/* Tilted search bar wrapper */}
        <div
          data-lilyco-motion
          className="relative flex w-[250px] items-center justify-center sm:w-[320px]"
          style={{
            opacity: 0,
            animation: "lilyco-search-tilt 1.15s var(--lilyco-ease-overshoot) 0.4s forwards",
          }}
        >
          {/* Top hairline + left blooming asterisk */}
          <span className="pointer-events-none absolute -top-2 right-0 left-0 h-[1.5px] bg-[#43445b]" />
          <span
            data-lilyco-motion
            className="pointer-events-none absolute -top-4 -left-3.5 text-[#43445b]"
            style={{
              opacity: 0,
              animation: "lilyco-bloom 0.55s var(--lilyco-ease-pop) 0.95s forwards",
            }}
          >
            <AsteriskGlyph className="h-4 w-4" />
          </span>

          {/* Search bar body */}
          <div className="flex w-full items-center justify-between rounded-md bg-[#43445b] px-4 py-2.5 text-[#faf7d9] shadow-md">
            <span
              data-lilyco-motion
              className="block overflow-hidden font-mono text-xs font-semibold whitespace-nowrap sm:text-sm"
              style={{
                clipPath: "inset(0 100% 0 0)",
                animation: "lilyco-type-reveal 1.15s steps(24, end) 1.05s forwards",
              }}
            >
              {queryText}
            </span>
            <Search
              data-lilyco-motion
              className="ml-2 h-4 w-4 shrink-0 text-[#faf7d9]"
              style={{
                opacity: 0,
                animation: "lilyco-pop-in 0.4s var(--lilyco-ease-pop) 0.85s forwards",
              }}
            />
          </div>

          {/* Bottom hairline + right blooming asterisk */}
          <span className="pointer-events-none absolute right-0 -bottom-2 left-0 h-[1.5px] bg-[#43445b]" />
          <span
            data-lilyco-motion
            className="pointer-events-none absolute -right-3.5 -bottom-4 text-[#43445b]"
            style={{
              opacity: 0,
              animation: "lilyco-bloom 0.55s var(--lilyco-ease-pop) 1.05s forwards",
            }}
          >
            <AsteriskGlyph className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Subtle caption below */}
      {caption && (
        <p
          data-lilyco-motion
          className="pointer-events-none absolute bottom-10 px-4 text-center text-xs font-semibold tracking-[0.2em] text-[#43445b]/80"
          style={{
            opacity: 0,
            animation: "lilyco-fade-in 0.5s ease 1.4s forwards",
          }}
        >
          {caption}
        </p>
      )}

      {/* Bottom-right SKIP button (authentic cream/coral/lime strip style) */}
      {showSkip && onSkip && (
        <button
          type="button"
          onClick={onSkip}
          className="group absolute right-5 bottom-5 z-20 flex cursor-pointer items-center overflow-hidden border-r-2 border-[#283c5f] bg-[#faf7d9] pr-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="h-8 w-1.5 bg-[#c45c66]" />
          <span className="mr-3 h-8 w-1.5 bg-[#c3ce5f]" />
          <span className="text-xs font-black tracking-[0.2em] text-[#283c5f]">
            SKIP
          </span>
        </button>
      )}

      {/* Terminal sentinel triggering onComplete via CSS onAnimationEnd */}
      <span
        data-lilyco-motion
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        style={{
          animation: "lilyco-fade-in 0.3s linear 2.8s forwards",
        }}
        onAnimationEnd={onComplete}
      />
    </div>
  );
}
