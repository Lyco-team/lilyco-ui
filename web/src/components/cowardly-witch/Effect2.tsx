export interface Effect2Props {
  color: string;
  className?: string;
}

export function Effect2({ color, className = "" }: Effect2Props) {
  return (
    <div className={`effect-2 ${className}`}>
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
