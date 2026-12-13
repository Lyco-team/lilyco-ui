import { Effect1 } from "./Effect1";
import { VersionView } from "./VersionView";
import type { VersionChapterProps } from "./Version1";

export function Version5({ onChangeChapter }: VersionChapterProps) {
  return (
    <div className="version-5">
      <VersionView version="5" />
      <div className="stage-1">
        <div className="stage-1__paint">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
        <div className="stage-1__paint-overray">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
        <div className="stage-1__box">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
        <div className="stage-1__bound-ball">
          {Array.from({ length: 5 }).map((_, s) => (
            <div key={s} className="section">
              {Array.from({ length: 5 }).map((_, b) => (
                <div key={b} />
              ))}
            </div>
          ))}
        </div>
        <div className="stage-1__color">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
        <div className="stage-1__end">
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>
      <div className="stage-2">
        <div className="stage-2__box">
          <div className="area area-1">
            <Effect1 color1="#fff" color2="#C7D35E" />
            <div className="eriri" />
          </div>
          <div className="area area-2">
            <Effect1 color1="#fff" color2="#F2C047" />
            <div className="eriri" />
          </div>
          <div className="area area-3">
            <Effect1 color1="#fff" color2="#8FCDDA" />
            <div className="eriri" />
          </div>
        </div>
      </div>
      <div className="stage-2__panel">
        <div>
          <span />
          <span />
        </div>
        <div>
          <span />
          <span />
        </div>
        <div>
          <span />
          <span />
        </div>
        <div>
          <span />
          <span onAnimationEnd={onChangeChapter} />
        </div>
      </div>
    </div>
  );
}
