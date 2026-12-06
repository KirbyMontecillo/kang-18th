import { useEffect, useState } from "react";

const TARGET = new Date(2026, 11, 16, 15, 0, 0).getTime(); // Dec 16, 2026, 3:00 PM (local time)

function diff() {
  const ms = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
    done: ms === 0,
  };
}

export default function Countdown() {
  const [t, setT] = useState(diff());
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="section countdown">
      <h2 className="tape">COUNTDOWN TO THE NOISE</h2>
      {t.done ? (
        <p className="grunge huge">IT'S PARTY TIME!</p>
      ) : (
        <div className="clock">
          {["days", "hours", "minutes", "seconds"].map((k) => (
            <div className="tile" key={k}>
              <strong>{String(t[k]).padStart(2, "0")}</strong>
              <span>{k.toUpperCase()}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
