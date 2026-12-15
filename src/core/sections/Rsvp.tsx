import { useState, type FormEvent, type ChangeEvent } from "react";
import "./Rsvp.css";
import Section from "../components/Section";
import Button from "../components/Button";
import type { RsvpSection } from "../types";

type Status = "idle" | "sending" | "sent" | "error";

export default function Rsvp({ heading, subheading, deadline, mealChoices, formspreeId }: RsvpSection) {
  const fid = formspreeId ?? import.meta.env.VITE_FORMSPREE_ID;
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fid) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${fid}`, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="rsvp" heading={heading}>
      <p className="rsvp__sub">{subheading}</p>
      <p className="rsvp__deadline">Please respond by <strong>{deadline}</strong></p>

      {status === "sent" ? (
        <p className="rsvp__feedback rsvp__feedback--ok">Thank you! Your RSVP has been received.</p>
      ) : (
        <form className="rsvp__form" onSubmit={handleSubmit} noValidate>
          <label className="rsvp__label">
            Full name
            <input className="rsvp__input" name="name" type="text" required autoComplete="name" />
          </label>

          <label className="rsvp__label">
            Email
            <input className="rsvp__input" name="email" type="email" required autoComplete="email" />
          </label>

          <fieldset className="rsvp__fieldset">
            <legend className="rsvp__legend">Will you attend?</legend>
            <div className="rsvp__radio-group">
              {(["yes", "no"] as const).map((v) => (
                <label key={v} className={`rsvp__radio-label${attending === v ? " rsvp__radio-label--active" : ""}`}>
                  <input
                    type="radio"
                    name="attending"
                    value={v}
                    required
                    className="rsvp__radio-input"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setAttending(e.target.value as "yes" | "no")}
                  />
                  {v === "yes" ? "Yes, I'll be there" : "Sorry, can't make it"}
                </label>
              ))}
            </div>
          </fieldset>

          {attending === "yes" && (
            <>
              <label className="rsvp__label">
                Number of guests (including yourself)
                <input className="rsvp__input" name="guests" type="number" min="1" max="10" defaultValue="1" required />
              </label>

              {mealChoices && mealChoices.length > 0 && (
                <label className="rsvp__label">
                  Meal preference
                  <select className="rsvp__input" name="meal">
                    {mealChoices.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </label>
              )}
            </>
          )}

          <label className="rsvp__label">
            Message (optional)
            <textarea className="rsvp__input rsvp__textarea" name="message" rows={3} />
          </label>

          {status === "error" && (
            <p className="rsvp__feedback rsvp__feedback--err">Something went wrong. Please try again.</p>
          )}

          <Button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Confirm RSVP"}
          </Button>
        </form>
      )}
    </Section>
  );
}
