import { useState } from "react";
import "./ProjectShowcase.css";
import Section from "../components/Section";
import type { ProjectShowcaseSection, ProjectItem } from "../types";

export default function ProjectShowcase({ heading, items }: ProjectShowcaseSection) {
  const [active, setActive] = useState<ProjectItem | null>(null);
  const [imgIdx, setImgIdx] = useState(0);

  function open(item: ProjectItem) { setActive(item); setImgIdx(0); }
  function close() { setActive(null); }

  return (
    <Section id="projectShowcase" heading={heading}>
      <ul className="ps__grid">
        {items.map((item, i) => (
          <li key={i} className={`ps__item ps__item--${(i % 3) + 1}`}>
            <button className="ps__btn" onClick={() => open(item)} aria-label={`View project: ${item.title}`}>
              <img src={item.image.src} alt={item.image.alt} className="ps__img" loading="lazy" />
              <div className="ps__overlay">
                <p className="ps__cat">{item.category}</p>
                <h3 className="ps__title">{item.title}</h3>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <dialog className="ps__dialog" open aria-modal="true" aria-label={active.title}>
          <div className="ps__dialog-backdrop" onClick={close} />
          <div className="ps__dialog-content">
            <button className="ps__dialog-close" onClick={close} aria-label="Close">&#10005;</button>

            <div className="ps__dialog-gallery">
              {(active.images ?? [active.image]).map((img, i) => (
                <button
                  key={i}
                  className={`ps__thumb-btn${imgIdx === i ? " ps__thumb-btn--active" : ""}`}
                  onClick={() => setImgIdx(i)}
                  aria-label={img.alt}
                >
                  <img src={img.src} alt={img.alt} className="ps__thumb" loading="lazy" />
                </button>
              ))}
            </div>

            <div className="ps__dialog-main">
              <img
                src={(active.images ?? [active.image])[imgIdx].src}
                alt={(active.images ?? [active.image])[imgIdx].alt}
                className="ps__dialog-img"
              />
              <div className="ps__dialog-body">
                <p className="ps__dialog-cat">{active.category}</p>
                <h3 className="ps__dialog-title">{active.title}</h3>
                <p className="ps__dialog-desc">{active.description}</p>
                {active.facts && active.facts.length > 0 && (
                  <dl className="ps__facts">
                    {active.facts.map((f, fi) => (
                      <div key={fi} className="ps__fact">
                        <dt className="ps__fact-label">{f.label}</dt>
                        <dd className="ps__fact-value">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </div>
        </dialog>
      )}
    </Section>
  );
}
