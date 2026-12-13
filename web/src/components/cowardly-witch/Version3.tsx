import { Effect1 } from "./Effect1";
import { Effect2 } from "./Effect2";
import { VersionView } from "./VersionView";
import type { VersionChapterProps } from "./Version1";

export function Version3({ onChangeChapter }: VersionChapterProps) {
  return (
    <div className="version-3">
      <VersionView version="3" />
      <div className="stage-1">
        <div className="stage-1__bg">
          <div className="small-ball" />
          <div className="small-ball" />
          <div className="small-ball" />
          <div className="small-ball" />
          <div className="big-ball" />
        </div>
        <div className="stage-1__frame">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="stage-1__ball">
          <div />
          <div />
          <div />
        </div>
        <div className="stage-1__box">
          <div className="stage-1__box-effects">
            <div />
            <div />
            <div />
          </div>
          <div className="stage-1__box-frame">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-1__end">
          <div />
          <div />
          <div />
        </div>
      </div>
      <div className="stage-2">
        <div className="stage-2__frame">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="stage-2__effect-1" />
        <div className="stage-2__effect-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} />
          ))}
        </div>
        <div className="stage-2__bg-ball" />
        <div className="stage-2__ball" />
        <div className="stage-2__line-effects">
          {["eff-0", "eff-1", "eff-2", "eff-3", "eff-4"].map((cls) => (
            <Effect1
              key={cls}
              color1="rgb(250, 247, 217)"
              color2="#e58840"
              className={cls}
            />
          ))}
        </div>
        <div className="stage-2__line" />
        <div className="stage-2__box">
          <div className="bg">
            <div />
            <div />
          </div>
          <div className="char char-1">
            <div />
            <div />
            <div />
          </div>
          <div className="char char-2">
            <div />
            <div />
            <div />
          </div>
          <div className="char char-3">
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-2__box-effects">
          {["eff-0", "eff-1", "eff-2", "eff-3"].map((cls) => (
            <Effect2 key={cls} color="#fff" className={cls} />
          ))}
        </div>
      </div>
      <div className="version-3__end">
        <div />
        <div />
        <div onAnimationEnd={onChangeChapter} />
      </div>
    </div>
  );
}
