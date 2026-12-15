import "./Features.css";
import Section from "../components/Section";
import type { FeaturesSection } from "../types";

export default function Features({ heading, items }: FeaturesSection) {
  return (
    <Section id="features" heading={heading}>
      <ul className="features__grid">
        {items.map((item, i) => (
          <li key={i} className="features__card">
            <span className="features__icon" aria-hidden="true">{item.icon}</span>
            <h3 className="features__title">{item.title}</h3>
            <p className="features__body">{item.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
