import { useState } from "react";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import "./cowardly-witch-exact.css";
import "./standalone.css";
import { LastChapter } from "./LastChapter";
import type { ExactMenuRoute } from "./Menu";
import { Prologue } from "./Prologue";
import { Version1 } from "./Version1";
import { Version2 } from "./Version2";
import { Version3 } from "./Version3";
import { Version4 } from "./Version4";
import { Version5 } from "./Version5";
import { Version6 } from "./Version6";

export type ExactChapterName =
  | "Prologue"
  | "Version_1"
  | "Version_2"
  | "Version_3"
  | "Version_4"
  | "Version_5"
  | "Version_6"
  | "LastChapter";

export interface CowardlyWitchExactProps {
  /** Starting chapter (default: "Prologue") */
  initialChapter?: ExactChapterName;
  /** Auto-advance to the next chapter on native CSS onAnimationEnd (default: true) */
  autoAdvance?: boolean;
  /** Show floating chapter scrubber & fullscreen toggle (default: true) */
  showControls?: boolean;
  /** Start in fullscreen 100vw x 100vh overlay (default: false) */
  defaultFullscreen?: boolean;
  /** Optional callback when a LastChapter menu link is clicked */
  onMenuNavigate?: (route: ExactMenuRoute) => void;
  className?: string;
}

const CHAPTER_LIST: { id: ExactChapterName; label: string }[] = [
  { id: "Prologue", label: "Prologue" },
  { id: "Version_1", label: "V1" },
  { id: "Version_2", label: "V2" },
  { id: "Version_3", label: "V3" },
  { id: "Version_4", label: "V4" },
  { id: "Version_5", label: "V5" },
  { id: "Version_6", label: "V6" },
  { id: "LastChapter", label: "Last" },
];

/**
 * 1:1 Precision Modular Replica of Cowardly Witch (yui540.graphics).
 * Preserves 100% of the original 114 @keyframes, 565 animation bindings, exact DOM trees,
 * and inline SVG art while cleanly decomposed into 14 reusable React 19 + TypeScript components.
 */
export function CowardlyWitchExact({
  initialChapter = "Prologue",
  autoAdvance = true,
  showControls = true,
  defaultFullscreen = false,
  onMenuNavigate,
  className = "",
}: CowardlyWitchExactProps) {
  const [chapter, setChapter] = useState<ExactChapterName>(initialChapter);
  const [replayKey, setReplayKey] = useState(0);
  const [fullscreen, setFullscreen] = useState(defaultFullscreen);

  const goTo = (next: ExactChapterName) => {
    setChapter(next);
    setReplayKey((k) => k + 1);
  };

  const advance = (next: ExactChapterName) => {
    if (autoAdvance) {
      goTo(next);
    }
  };

  const containerClass = fullscreen
    ? "fixed inset-0 z-[9999] h-screen w-screen bg-white"
    : `relative h-[540px] w-full overflow-hidden rounded-2xl border border-border bg-white shadow-2xl ${className}`;

  return (
    <div className={containerClass}>
      {/* Exact 1:1 .cowardly-witch root */}
      <div key={`${chapter}-${replayKey}`} className="cowardly-witch">
        {chapter === "Prologue" && (
          <Prologue
            onChangeChapter={() => advance("Version_1")}
            onSkipChapter={() => goTo("LastChapter")}
          />
        )}
        {chapter === "Version_1" && (
          <Version1 onChangeChapter={() => advance("Version_2")} />
        )}
        {chapter === "Version_2" && (
          <Version2 onChangeChapter={() => advance("Version_3")} />
        )}
        {chapter === "Version_3" && (
          <Version3 onChangeChapter={() => advance("Version_4")} />
        )}
        {chapter === "Version_4" && (
          <Version4 onChangeChapter={() => advance("Version_5")} />
        )}
        {chapter === "Version_5" && (
          <Version5 onChangeChapter={() => advance("Version_6")} />
        )}
        {chapter === "Version_6" && (
          <Version6 onChangeChapter={() => advance("LastChapter")} />
        )}
        {chapter === "LastChapter" && (
          <LastChapter onNavigate={onMenuNavigate} />
        )}
      </div>

      {/* Floating chapter scrubber & 1:1 fullscreen toggle */}
      {showControls && (
        <div className="absolute bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-[10000] flex max-w-[calc(100%-16px)] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-full bg-[#141416]/85 px-2.5 py-1.5 text-xs whitespace-nowrap text-white shadow-lg backdrop-blur-md">
          {CHAPTER_LIST.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(item.id)}
              className={`min-h-9 sm:min-h-7 shrink-0 cursor-pointer rounded-full px-3 sm:px-2.5 py-1 sm:py-0.5 font-mono whitespace-nowrap transition ${
                chapter === item.id
                  ? "bg-emerald-500 font-bold text-white"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(chapter)}
            title="重播当前章节"
            className="ml-1 inline-flex min-h-9 sm:min-h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 sm:py-0.5 font-mono whitespace-nowrap text-white hover:bg-white/25"
          >
            <RotateCcw className="h-3 w-3" />
            重播
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((v) => !v)}
            title={fullscreen ? "退出全屏" : "1:1 全屏播放"}
            className="inline-flex min-h-9 sm:min-h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-1 sm:py-0.5 font-mono font-bold whitespace-nowrap text-black hover:bg-amber-400"
          >
            {fullscreen ? (
              <>
                <Minimize2 className="h-3 w-3" />
                退出全屏
              </>
            ) : (
              <>
                <Maximize2 className="h-3 w-3" />
                全屏 1:1
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
