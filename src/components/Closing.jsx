export default function Closing() {
  return (
    <section className="section closing">
      <div className="checker-band" />
      <h2 className="grunge huge">SEE YOU<br />THERE!</h2>
      <p className="tape">LET'S MAKE IT LOUD!</p>
      <p className="deco">★ 🖤 💀 🖤 ★</p>
      <button className="btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>BACK TO TOP</button>
    </section>
  );
}
