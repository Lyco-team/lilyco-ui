import { VersionView } from "./VersionView";

export interface VersionChapterProps {
  onChangeChapter?: () => void;
}

export function Version1({ onChangeChapter }: VersionChapterProps) {
  return (
    <div className="version-1">
      <VersionView version="1" />
      <div className="version-1__stage">
        <div className="version-1__stage-1">
          <div className="version-1__fantasy">
            <div className="bg" />
            <div className="bg-img" />
            <div className="silhouette">
              <div />
            </div>
            <div className="message">
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
        <div className="version-1__stage-2">
          <div className="bg" />
          <div className="toiro" />
          <div className="bullet">
            <div className="line">
              <div />
              <div />
              <div />
            </div>
            <div className="label-1" />
            <div className="label-2" />
          </div>
          <div className="wall">
            <div className="left">
              <div />
              <div />
              <div />
            </div>
            <div className="text" />
            <div className="right">
              <div />
              <div />
              <div />
            </div>
          </div>
          <div className="message">
            <div />
            <div />
          </div>
          <div className="word">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} />
            ))}
          </div>
          <div className="end">
            <div />
            <div />
            <div onAnimationEnd={onChangeChapter} />
          </div>
        </div>
      </div>
    </div>
  );
}
