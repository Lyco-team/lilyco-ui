import type { ReactNode } from "react";

export interface ChapterDefinition<TId extends string = string> {
  id: TId;
  label: string;
  render: (ctx: {
    next: () => void;
    skip: () => void;
    goTo: (id: TId) => void;
  }) => ReactNode;
}

export interface ChapterStageProps<TId extends string = string> {
  chapters: ChapterDefinition<TId>[];
  activeId: TId;
  onChange: (id: TId) => void;
  skipTargetId?: TId;
  /** Optional key to force remount/replay of current chapter's CSS animations */
  replayKey?: number;
  className?: string;
}

/**
 * Pure CSS-choreographed chapter orchestrator (inspired by Cowardly Witch's Redux + onAnimationEnd pattern).
 * Zero requestAnimationFrame loop: each chapter calls `ctx.next()` from its terminal `onAnimationEnd`.
 */
export function ChapterStage<TId extends string = string>({
  chapters,
  activeId,
  onChange,
  skipTargetId,
  replayKey = 0,
  className = "",
}: ChapterStageProps<TId>) {
  const currentIndex = chapters.findIndex((c) => c.id === activeId);
  const current = chapters[currentIndex] ?? chapters[0];

  if (!current) return null;

  const next = () => {
    const nextChapter = chapters[currentIndex + 1];
    if (nextChapter) {
      onChange(nextChapter.id);
    }
  };

  const skip = () => {
    const target = skipTargetId ?? chapters[chapters.length - 1]?.id;
    if (target) onChange(target);
  };

  return (
    <div
      key={`${current.id}-${replayKey}`}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      {current.render({ next, skip, goTo: onChange })}
    </div>
  );
}
