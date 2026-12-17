import { BeamsLayer, PosterLayer, ShuttersLayer } from "./MoonlightLayers";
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
        <ShuttersLayer />
        <PosterLayer />
        <BeamsLayer />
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
