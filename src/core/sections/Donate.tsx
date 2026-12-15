import { useState } from "react";
import "./Donate.css";
import Section from "../components/Section";
import Button from "../components/Button";
import type { DonateSection } from "../types";

export default function Donate({ heading, body, amounts, paymentUrl, trustLine }: DonateSection) {
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState("");

  const finalAmount = custom !== "" ? Number(custom) : selected;

  function handleDonate() {
    if (!finalAmount || finalAmount <= 0) return;
    const url = paymentUrl.includes("?")
      ? `${paymentUrl}&amount=${finalAmount}`
      : `${paymentUrl}?amount=${finalAmount}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <Section id="donate" heading={heading}>
      <p className="donate__body">{body}</p>

      <div className="donate__presets" role="group" aria-label="Preset donation amounts">
        {amounts.map((amt) => (
          <button
            key={amt}
            className={`donate__preset${selected === amt && custom === "" ? " donate__preset--active" : ""}`}
            onClick={() => { setSelected(amt); setCustom(""); }}
            aria-pressed={selected === amt && custom === ""}
          >
            &#8377;{amt.toLocaleString("en-IN")}
          </button>
        ))}
      </div>

      <label className="donate__custom-label">
        Or enter a custom amount (&#8377;)
        <input
          className="donate__custom-input"
          type="number"
          min="1"
          placeholder="e.g. 2500"
          value={custom}
          onChange={(e) => { setCustom(e.target.value); setSelected(null); }}
        />
      </label>

      <Button
        onClick={handleDonate}
        disabled={!finalAmount || finalAmount <= 0}
      >
        Donate{finalAmount && finalAmount > 0 ? ` ₹${finalAmount.toLocaleString("en-IN")}` : ""}
      </Button>

      {trustLine && <p className="donate__trust">{trustLine}</p>}
    </Section>
  );
}
