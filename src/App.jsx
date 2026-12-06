import { useState } from "react";
import Opening from "./components/Opening.jsx";
import Invitation from "./components/Invitation.jsx";
import DressCode from "./components/DressCode.jsx";
import Countdown from "./components/Countdown.jsx";
import Treasures from "./components/Treasures.jsx";
import GiftGuide from "./components/GiftGuide.jsx";
import Rsvp from "./components/Rsvp.jsx";
import Closing from "./components/Closing.jsx";
import MusicToggle from "./components/MusicToggle.jsx";

export default function App() {
  const [phase, setPhase] = useState("closed"); // closed | leaving | open

  function openInvitation() {
    if (phase !== "closed") return;
    window.scrollTo(0, 0);
    setPhase("leaving");
    setTimeout(() => setPhase("open"), 1150);
  }

  return (
    <>
      {phase !== "closed" && (
        <main className="reveal">
          <MusicToggle />
          <Invitation />
          <div className="rip" />
          <DressCode />
          <Countdown />
          <div className="chain" />
          <Treasures />
          <div className="rip" />
          <GiftGuide />
          <div className="chain" />
          <Rsvp />
          <div className="chain" />
          <Closing />
        </main>
      )}
      {phase !== "open" && <Opening onOpen={openInvitation} leaving={phase === "leaving"} />}
    </>
  );
}
