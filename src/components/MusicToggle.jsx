import { useEffect, useRef, useState } from "react";

export default function MusicToggle() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const a = ref.current;
    const events = ["pointerdown", "keydown", "touchend"];
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, unlock));
    const unlock = (e) => {
      if (e.target.closest?.(".music")) return; // let the button handle itself
      a.play().then(cleanup).catch(() => {});
    };

    a.play().then(cleanup).catch(() => {}); // try instantly
    events.forEach((e) => window.addEventListener(e, unlock));
    return cleanup;
  }, []);

  function toggle() {
    const a = ref.current;
    if (a.paused) a.play().catch(() => setMissing(true));
    else a.pause();
  }

  return (
    <>
      <audio
        ref={ref}
        src="/audio/sk8er-boi.mp3"
        loop
        preload="auto"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
        onError={() => setMissing(true)}
      />
      <button className="music" onClick={toggle} title={missing ? "Music file not found" : "Toggle music"}>
        {missing ? "🔇" : on ? "🔊" : "🎸"}
      </button>
    </>
  );
}