export function ShuttersLayer() {
  return (
    <div className="shutter">
      <section>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} />
        ))}
      </section>
      <section>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} />
        ))}
      </section>
    </div>
  );
}
export function PosterLayer() {
  return (
    <div className="poster">
      <div className="poster-1" />
      <div className="poster-2">
        <div className="line-1" />
        <div className="line-2" />
      </div>
      <div className="poster-3" />
    </div>
  );
}
export function BeamsLayer() {
  return (
    <div className="light">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}
