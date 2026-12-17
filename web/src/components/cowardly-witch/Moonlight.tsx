import { BeamsLayer, PosterLayer, ShuttersLayer } from "./MoonlightLayers";

export interface MoonlightProps {
  /** Change this value to restart just this layer. */
  replayKey?: string | number;
  paused?: boolean;
  className?: string;
}
function layer(
  Layer: typeof BeamsLayer,
  { replayKey, paused = false, className = "" }: MoonlightProps,
) {
  return (
    <div
      key={replayKey}
      aria-hidden="true"
      className={`lyco-moon ${className}`}
      data-paused={paused}
    >
      <Layer />
    </div>
  );
}
export function MoonlightBeams(props: MoonlightProps) {
  return layer(BeamsLayer, props);
}
export function MoonlightPoster(props: MoonlightProps) {
  return layer(PosterLayer, props);
}
export function MoonlightShutters(props: MoonlightProps) {
  return layer(ShuttersLayer, props);
}
