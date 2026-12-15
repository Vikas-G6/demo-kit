import "./ServiceList.css";
import Section from "../components/Section";
import Button from "../components/Button";
import type { ServiceListSection } from "../types";

export default function ServiceList({ heading, items, contactId = "contact" }: ServiceListSection) {
  function book(name: string) {
    const target = document.getElementById(contactId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      // prefill subject input if present
      setTimeout(() => {
        const subjectInput = target.querySelector<HTMLInputElement>("input[name='subject']");
        if (subjectInput) {
          subjectInput.value = `Booking: ${name}`;
          subjectInput.dispatchEvent(new Event("input", { bubbles: true }));
        }
        const msgArea = target.querySelector<HTMLTextAreaElement>("textarea[name='message']");
        if (msgArea && !msgArea.value) {
          msgArea.value = `I'd like to book: ${name}`;
          msgArea.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, 600);
    }
  }

  return (
    <Section id="serviceList" heading={heading}>
      <ul className="sl__list">
        {items.map((item, i) => (
          <li key={i} className="sl__item">
            <div className="sl__info">
              <strong className="sl__name">{item.name}</strong>
              <p className="sl__desc">{item.description}</p>
              <span className="sl__duration">{item.duration}</span>
            </div>
            <div className="sl__right">
              <span className="sl__price">&#8377;{item.price.toLocaleString("en-IN")}</span>
              <Button variant="secondary" onClick={() => book(item.name)}>Book</Button>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
