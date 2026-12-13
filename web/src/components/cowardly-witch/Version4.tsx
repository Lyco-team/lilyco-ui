import { Effect1 } from "./Effect1";
import { Effect2 } from "./Effect2";
import { Effect3 } from "./Effect3";
import { VersionView } from "./VersionView";
import type { VersionChapterProps } from "./Version1";

export function Version4({ onChangeChapter }: VersionChapterProps) {
  return (
    <div className="version-4">
      <VersionView version="4" />
      <div className="stage-1">
        <div className="stage-1__bg">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="stage-1__bg-effects">
          {["eff-1", "eff-2", "eff-3", "eff-4"].map((cls) => (
            <Effect2 key={cls} color="#fff" className={cls} />
          ))}
        </div>
        <div className="stage-1__frame-effects">
          {["eff-1", "eff-2", "eff-3", "eff-4"].map((cls) => (
            <Effect1 key={cls} color1="#C45C66" color2="#283c5f" className={cls} />
          ))}
        </div>
        <div className="stage-1__frame">
          <div className="dot">
            <div />
            <div />
            <div />
            <div />
          </div>
          <div className="line">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-1__star">
          <div />
          <div />
          <div />
        </div>
        <div className="stage-1__box">
          <div className="block">
            <div />
            <div />
            <div />
            <div />
          </div>
          <div className="char">
            <div className="inner">
              <div />
              <div />
              <div />
            </div>
          </div>
          <div className="frame">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-1__box-effects">
          {["eff-1", "eff-2", "eff-3"].map((cls) => (
            <Effect3 key={cls} color="#C45C66" className={cls} />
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
        <div className="stage-2__bg" />
        <div className="stage-2__bar">
          <div className="bar">
            <div />
            <div />
            <div />
            <div />
          </div>
          <div className="bar">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-2__frame">
          <div className="rect">
            <div />
            <div />
            <div />
            <div />
          </div>
          <div className="rect">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-2__shutter" />
        <div className="stage-2__box">
          <div className="bg" />
          <div className="frame">
            <div />
            <div />
            <div />
            <div />
          </div>
          <div className="words">
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="stage-2__message">
          <div className="bg">
            <div />
            <div />
            <div />
          </div>
          <div className="text" />
        </div>
      </div>
      <div className="version-4__end">
        <div />
        <div onAnimationEnd={onChangeChapter} />
      </div>
    </div>
  );
}
