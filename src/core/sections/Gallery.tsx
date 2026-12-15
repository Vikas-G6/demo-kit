import { useState, useEffect, useCallback } from "react";
import "./Gallery.css";
import Section from "../components/Section";
import type { GallerySection } from "../types";

export default function Gallery({ heading, items }: GallerySection) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);

  const prev = useCallback(() =>
    setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length)), [items.length]);

  const next = useCallback(() =>
    setActive((i) => (i === null ? null : (i + 1) % items.length)), [items.length]);

  useEffect(() => {
    if (active === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [active, close, prev, next]);

  return (
    <Section id="gallery" heading={heading}>
      <ul className="gallery__grid">
        {items.map((item, i) => (
          <li key={i}>
            <button
              className="gallery__thumb-btn"
              onClick={() => setActive(i)}
              aria-label={`Open image: ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} className="gallery__thumb" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      {active !== null && (
        <dialog className="gallery__dialog" open aria-modal="true" aria-label="Image lightbox">
          <div className="gallery__dialog-backdrop" onClick={close} />
          <div className="gallery__dialog-content">
            <img
              src={items[active].src}
              alt={items[active].alt}
              className="gallery__dialog-img"
            />
            <p className="gallery__dialog-caption">{items[active].alt}</p>
            <div className="gallery__dialog-controls">
              <button onClick={prev} aria-label="Previous image" className="gallery__ctrl">&#8592;</button>
              <button onClick={close} aria-label="Close lightbox" className="gallery__ctrl gallery__ctrl--close">&#10005;</button>
              <button onClick={next} aria-label="Next image" className="gallery__ctrl">&#8594;</button>
            </div>
          </div>
        </dialog>
      )}
    </Section>
  );
}
