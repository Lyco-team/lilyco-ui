import { VersionView } from "./VersionView";
import type { VersionChapterProps } from "./Version1";

export function Version2({ onChangeChapter }: VersionChapterProps) {
  return (
    <div className="version-2">
      <VersionView version="2" />
      <div className="version-2__bg">
        <div />
        <div />
        <div />
        <div />
      </div>
      <div className="version-2__stage-1">
        <div className="bar">
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="text" />
        <div className="circle">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="shutter">
          <section>
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} />
            ))}
          </section>
          <section>
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} />
            ))}
          </section>
        </div>
        <div className="poster">
          <div className="poster-1" />
          <div className="poster-2">
            <div className="line-1" />
            <div className="line-2" />
          </div>
          <div className="poster-3" />
        </div>
        <div className="light">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}>
              <span />
              <span />
              <span />
            </div>
          ))}
        </div>
      </div>
      <div className="version-2__stage-2">
        <div className="shutter" />
        <div className="satella" />
        <div className="end">
          <div />
          <div />
          <div />
          <div />
          <div onAnimationEnd={onChangeChapter} />
          <div />
          <div />
          <div />
        </div>
      </div>
    </div>
  );
}
