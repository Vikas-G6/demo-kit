import "./Stats.css";
import Section from "../components/Section";
import type { StatsSection } from "../types";

export default function Stats({ items }: StatsSection) {
  return (
    <Section id="stats">
      <ul className="stats__grid">
        {items.map((item, i) => (
          <li key={i} className="stats__item">
            <span className="stats__value">{item.value}</span>
            <span className="stats__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
