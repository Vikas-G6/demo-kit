import "./FAQ.css";
import Section from "../components/Section";
import type { FaqSection } from "../types";

export default function FAQ({ heading, items }: FaqSection) {
  return (
    <Section id="faq" heading={heading}>
      <div className="faq__list">
        {items.map((item, i) => (
          <details key={i} className="faq__item">
            <summary className="faq__question">{item.question}</summary>
            <p className="faq__answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
