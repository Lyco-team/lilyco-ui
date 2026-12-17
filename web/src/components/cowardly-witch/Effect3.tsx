export interface Effect3Props {
  color: string;
  standalone?: boolean;
  className?: string;
}

export function Effect3({ color, standalone, className = "" }: Effect3Props) {
  return (
    <div
      data-burst={standalone || undefined}
      className={`effect-3 ${className}`}
    >
      <div className="circle">
        <div style={{ borderColor: color }} />
        <div style={{ borderColor: color }} />
      </div>
      <div className="line">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i}>
            <span style={{ backgroundColor: color }} />
          </div>
        ))}
      </div>
    </div>
  );
}
