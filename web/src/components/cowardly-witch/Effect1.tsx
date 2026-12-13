export interface Effect1Props {
  color1: string;
  color2: string;
  className?: string;
}

export function Effect1({ color1, color2, className = "" }: Effect1Props) {
  return (
    <div className={`effect-1 ${className}`}>
      <div style={{ backgroundColor: color1 }} />
      <div style={{ backgroundColor: color2 }} />
    </div>
  );
}
