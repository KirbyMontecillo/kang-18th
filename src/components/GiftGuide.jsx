const IDEAS = [
  { icon: "🎤", text: "Cortis-related items", r: "-3deg" },
  { icon: "💄", text: "Makeup", r: "2deg" },
  { icon: "🧷", text: "Accessories", r: "-2deg" },
  { icon: "🎁", text: "Anything you can give!", r: "4deg" },
];

export default function GiftGuide() {
  return (
    <section className="gifts">
      <div className="checker-band" />
      <h2 className="tape">GIFT GUIDE</h2>
      <h3 className="grunge mid">GIFT IDEAS</h3>
      <div className="gcards">
        {IDEAS.map((g, i) => (
          <div key={g.text} className={`gcard g${i}`} style={{ "--r": g.r }}>
            <span>{g.icon}</span>
            {g.text}
          </div>
        ))}
      </div>
      <p className="gnote">
        Don't stress too much about the gift! Anything from you is already appreciated.
        These are just a few ideas in case you're wondering what to give. ♥
      </p>
    </section>
  );
}
