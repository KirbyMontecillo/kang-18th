import { useEffect, useState } from "react";

// l / t / w are percentages of the square photo cluster; r is rotation in degrees.
const PICS = [
  { f: "hat", alt: "Kang in a hat and green polka-dot dress", l: 1, t: 3, w: 36, r: -5, z: 2 },
  { f: "cap", alt: "Kang in a cap sticking out her tongue", l: 52, t: 0, w: 46, r: 5, z: 3 },
  { f: "baby", alt: "Baby Kang smiling", l: 27, t: 24, w: 38, r: -3, z: 5 },
  { f: "phone", alt: "Kang playing with a phone", l: 56, t: 40, w: 42, r: -4, z: 4 },
  { f: "denim", alt: "Toddler Kang in denim overalls", l: 0, t: 48, w: 34, r: 4, z: 3 },
  { f: "silly", alt: "Kang making a silly face", l: 30, t: 62, w: 36, r: 6, z: 6 },
];

const NOTES = [
  { t: "serving looks ♥", r: -6, top: "0%", left: "2%" },
  { t: "attitude lvl 100", r: 5, top: "1%", right: "1%" },
  { t: "that's me! ↑", r: -4, top: "58%", left: "36%" },
  { t: "so tiny lol", r: 4, top: "83%", left: "1%" },
  { t: "my first phone lol", r: -5, top: "83%", right: "1%" },
  { t: "derp :P", r: 5, top: "96%", left: "40%" },
];

export default function Invitation() {
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  return (
    <section className="paperpink glitter invite">
      <h2 className="tape">HEY YOU! YOU'RE INVITED!</h2>
      <figure className="poster">
        <span className="tp" style={{ "--r": "-14deg", left: "-4%", top: "-1.5%" }} />
        <span className="tp" style={{ "--r": "12deg", right: "-4%", top: "-1.5%" }} />
        <button className="posterbtn" onClick={() => setZoom(true)} aria-label="View the invitation full size">
          <img
            src="/images/invitation.jpg"
            alt="Kang's 18th birthday invitation. Save the date: 16th December at 3pm. Wear punk outfit! Don't overkill. Strictly no pink."
          />
        </button>
        <figcaption className="hand">scroll down for more info✶</figcaption>
        <a className="btn dl" href="/images/invitation.jpg" download="kang-18th-invitation.jpg">SAVE THE INVITE</a>
      </figure>
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)}>
          <img src="/images/invitation.jpg" alt="Kang's 18th birthday invitation, full size" />
          <button className="btn closebtn" onClick={() => setZoom(false)}>✕ CLOSE</button>
        </div>
      )}
      <div className="chain" />
      <p className="tape">MY SCRAPBOOK ✶</p>
      <div className="cluster">
        {PICS.map((p) => (
          <img
            key={p.f}
            className="pic"
            src={`/images/s-${p.f}.png`}
            alt={p.alt}
            style={{ left: `${p.l}%`, top: `${p.t}%`, width: `${p.w}%`, "--r": `${p.r}deg`, zIndex: p.z }}
          />
        ))}
        <span className="tp" style={{ "--r": "-16deg", left: "12%", top: "2%" }} />
        <span className="tp" style={{ "--r": "12deg", left: "72%", top: "0%" }} />
        {NOTES.map((n) => (
          <span key={n.t} className="note" style={{ "--r": `${n.r}deg`, top: n.top, left: n.left, right: n.right }}>{n.t}</span>
        ))}
        <span className="stk" style={{ "--r": "15deg", top: "36%", left: "46%", zIndex: 8 }}>★</span>
        <span className="stk" style={{ "--r": "-12deg", top: "76%", left: "62%", zIndex: 8 }}>🧷</span>
        <img className="skull tl" src="/images/skull1.png" alt="" style={{ top: "auto", bottom: "2%", left: "74%", zIndex: 8 }} />
      </div>
      <div className="lower">
        <div>
          <p className="hand">my birthday!</p>
          <div className="big18">18</div>
          <p className="hand tilt">18 years of chaos ✶</p>
        </div>
        <div>
          <p className="hand">Save the date:<br />16th December at 3pm</p>
          <div className="ticket">
            <p className="marker">DECEMBER 16, 2026</p>
            <p className="grunge mid">3:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
