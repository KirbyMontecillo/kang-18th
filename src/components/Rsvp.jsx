import { useState } from "react";
import { saveRsvp } from "../supabase.js";

export default function Rsvp() {
  const [form, setForm] = useState({ name: "", attending: "", guests: 1, message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [sent, setSent] = useState(null);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Gotta know who you are! (min 2 letters)";
    if (!form.attending) e.attending = "Pick one!";
    const g = Number(form.guests);
    if (form.attending === "yes" && (!Number.isInteger(g) || g < 1 || g > 10)) e.guests = "Guests: 1 to 10.";
    if (form.message.length > 500) e.message = "Max 500 characters.";
    return e;
  }

  async function submit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    const row = {
      full_name: form.name.trim(),
      attending: form.attending === "yes",
      guests: form.attending === "yes" ? Number(form.guests) : 0,
      message: form.message.trim() || null,
    };
    try {
      await saveRsvp(row);
      setSent(row);
      setStatus("done");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "done" && sent) {
    return (
      <section className="section rsvp">
        <div className="paper confirm">
          <h2 className="grunge mid">{sent.attending ? `ROCK ON, ${sent.full_name.toUpperCase()}!` : `BUMMER, ${sent.full_name.toUpperCase()}.`}</h2>
          <p className="marker">
            {sent.attending
              ? `You + ${sent.guests - 1} guest${sent.guests - 1 === 1 ? "" : "s"} are on the list. Dec 16, 3:00 PM. Wear PUNK. NO PINK!`
              : "Thanks for letting Kang know. You'll be missed!"}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section rsvp">
      <h2 className="tape">RSVP</h2>
      <form className="paper" onSubmit={submit} noValidate>
        <label>FULL NAME
          <input value={form.name} onChange={(e) => set("name", e.target.value)} maxLength={100} />
          {errors.name && <em>{errors.name}</em>}
        </label>

        <fieldset>
          <legend>ARE YOU COMING?</legend>
          <label className={`choice ${form.attending === "yes" ? "on" : ""}`}>
            <input type="radio" name="att" checked={form.attending === "yes"} onChange={() => set("attending", "yes")} /> YES, I'M IN!
          </label>
          <label className={`choice ${form.attending === "no" ? "on" : ""}`}>
            <input type="radio" name="att" checked={form.attending === "no"} onChange={() => set("attending", "no")} /> SORRY, CAN'T MAKE IT.
          </label>
          {errors.attending && <em>{errors.attending}</em>}
        </fieldset>

        {form.attending === "yes" && (
          <label>NUMBER OF GUESTS (including you)
            <input type="number" min="1" max="10" value={form.guests} onChange={(e) => set("guests", e.target.value)} />
            {errors.guests && <em>{errors.guests}</em>}
          </label>
        )}

        <label>MESSAGE (optional)
          <textarea rows="3" value={form.message} onChange={(e) => set("message", e.target.value)} maxLength={500} />
          {errors.message && <em>{errors.message}</em>}
        </label>

        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "SENDING..." : "COUNT ME IN!"}
        </button>
        {status === "error" && <em>Something broke. Try again!</em>}
      </form>
    </section>
  );
}
