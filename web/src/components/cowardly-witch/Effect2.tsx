export interface Effect2Props {
  color: string;
  standalone?: boolean;
  className?: string;
}

export function Effect2({ color, standalone, className = "" }: Effect2Props) {
  return (
    <div
      data-burst={standalone || undefined}
      className={`effect-2 ${className}`}
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="line">
          <div>
            <span style={{ backgroundColor: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}
