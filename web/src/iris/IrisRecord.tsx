import type { IrisTone } from "./IrisScene";
export function IrisRecord({
  playing = false,
  tone = "dusk",
}: {
  playing?: boolean;
  tone?: IrisTone;
}) {
  return (
    <span
      className="ly-record"
      data-iris-record={tone}
      data-playing={playing}
      aria-hidden="true"
    >
      <i />
    </span>
  );
}
