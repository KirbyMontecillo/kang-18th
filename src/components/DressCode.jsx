const INSPO = [
  { src: "/images/inspo-1.jpg", r: "-4deg" },
  { src: "/images/inspo-2.jpg", r: "3deg" },
  { src: "/images/inspo-3.jpg", r: "2deg" },
  { src: "/images/inspo-4.jpg", r: "-3deg" },
];

export default function DressCode() {
  return (
    <section className="section dress">
      <div className="checker-band" />
      <h3 className="marker pinkText">DRESS CODE</h3>
      <h2 className="grunge huge glitch" data-text="PUNK OUTFIT!">PUNK OUTFIT!</h2>
      <p className="warning">DON'T OVERKILL.<br />STRICTLY <u>NO PINK.</u></p>
      <p className="deco">🧷 ⛓ 🖤 ★ 💀</p>

      <h3 className="marker pinkText moodtitle">MOODBOARD</h3>
      <div className="moodboard">
        {INSPO.map((p, i) => (
          <figure key={i} className="mood-item" style={{ "--r": p.r }}>
            <span className="tape" />
            <img src={p.src} alt={`Punk outfit inspiration ${i + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>

      <div className="checker-band" />
    </section>
  );
}