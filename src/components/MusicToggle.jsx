import { useRef, useState } from "react";

export default function MusicToggle() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [missing, setMissing] = useState(false);

  async function toggle() {
    const a = ref.current;
    if (on) { a.pause(); setOn(false); return; }
    try { await a.play(); setOn(true); } catch { setMissing(true); }
  }

  return (
    <>
      {/* Add your own licensed file at public/audio/music.mp3 */}
      <audio ref={ref} src="/audio/sk8er-boi.mp3" loop preload="none" onError={() => setMissing(true)} />
      <button className="music" onClick={toggle} title={missing ? "Add public/audio/music.mp3" : "Toggle music"}>
        {missing ? "🔇" : on ? "🔊" : "🎸"}
      </button>
    </>
  );
}
