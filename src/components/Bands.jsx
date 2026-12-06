export function StarBand() {
  return <div className="starband">{[0, 1, 2, 3, 4].map((i) => <span key={i}>★</span>)}</div>;
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <span>{"KANG ♥ 18 ♥ ".repeat(10)}</span>
    </div>
  );
}
