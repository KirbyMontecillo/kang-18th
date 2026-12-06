import { StarBand, Marquee } from "./Bands.jsx";

export default function Opening({ onOpen, leaving }) {
  return (
    <div className={`opening ${leaving ? "leaving" : ""}`}>
      <section className="cover paperpink glitter">
        <StarBand />
        <img className="skull tl" src="/images/skull1.png" alt="" />
        <img className="skull br" src="/images/skull1.png" alt="" />
        <img className="opic o1" src="/images/s-cap.png" alt="" />
        <img className="opic o2" src="/images/s-baby.png" alt="" />
        <h2 className="tape">HEY YOU!</h2>
        <h1 className="grunge huge">YOU'RE<br />INVITED!</h1>
        <Marquee />
        <p className="hand">KANG'S 18TH BIRTHDAY</p>
        <button className="btn pulse" onClick={onOpen} disabled={leaving}>OPEN INVITATION</button>
        <p className="hand note-open">psst... open me ♥</p>
      </section>
    </div>
  );
}
