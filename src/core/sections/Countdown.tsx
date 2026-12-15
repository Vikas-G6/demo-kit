import { useState, useEffect, useCallback } from "react";
import "./Countdown.css";
import Section from "../components/Section";
import type { CountdownSection } from "../types";

function getDiff(targetDate: string) {
  const total = Math.max(0, new Date(targetDate).getTime() - Date.now());
  return {
    days: Math.floor(total / 86400000),
    hours: Math.floor((total % 86400000) / 3600000),
    minutes: Math.floor((total % 3600000) / 60000),
    seconds: Math.floor((total % 60000) / 1000),
  };
}

export default function Countdown({ heading, targetDate }: CountdownSection) {
  const [diff, setDiff] = useState(() => getDiff(targetDate));
  const past = new Date(targetDate).getTime() <= Date.now() && diff.days === 0 && diff.hours === 0 && diff.minutes === 0;

  const tick = useCallback(() => setDiff(getDiff(targetDate)), [targetDate]);

  useEffect(() => {
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tick]);

  return (
    <Section id="countdown" heading={heading}>
      {past ? (
        <p className="cd__past">This event has already taken place.</p>
      ) : (
        <ul className="cd__grid">
          {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
            <li key={unit} className="cd__tile">
              <span className="cd__value">{String(diff[unit]).padStart(2, "0")}</span>
              <span className="cd__label">{unit}</span>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
