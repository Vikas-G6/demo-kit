import "./Timeline.css";
import Section from "../components/Section";
import type { TimelineSection } from "../types";

export default function Timeline({ heading, items }: TimelineSection) {
  return (
    <Section id="timeline" heading={heading}>
      <ol className="tl__list">
        {items.map((item, i) => (
          <li key={i} className="tl__item">
            <div className="tl__marker" aria-hidden="true">
              <span className="tl__dot" />
            </div>
            <div className="tl__body">
              <p className="tl__time">{item.time}</p>
              <h3 className="tl__title">{item.title}</h3>
              {item.place && <p className="tl__place">{item.place}</p>}
              {item.note && <p className="tl__note">{item.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
