import { Effect2 } from "./Effect2";
import { VersionView } from "./VersionView";
import type { VersionChapterProps } from "./Version1";

export function Version6({ onChangeChapter }: VersionChapterProps) {
  return (
    <div className="version-6">
      <VersionView version="6" />
      <div className="stage-1">
        <div className="stage-1__box">
          {["area-1", "area-2", "area-3", "area-4"].map((area) => (
            <div key={area} className={`area ${area}`}>
              <div className="frame">
                <div />
                <div />
                <div />
                <div />
              </div>
              <Effect2 color="#fff" />
              <div className="char">
                <div />
                <div />
                <div />
                <div />
                <div />
              </div>
            </div>
          ))}
        </div>
        <div className="stage-1__shutter">
          <div />
          <div />
          <div />
        </div>
        <div className="stage-1__shutter-2">
          <div />
          <div />
          <div />
        </div>
      </div>
      <div className="version-6__end">
        <div />
        <div />
        <div />
        <div />
        <div />
        <div onAnimationEnd={onChangeChapter} />
      </div>
    </div>
  );
}
