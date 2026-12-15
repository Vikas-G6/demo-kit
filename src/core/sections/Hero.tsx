import "./Hero.css";
import Button from "../components/Button";
import type { HeroSection } from "../types";

export default function Hero({ variant = "split", heading, subheading, cta, cta2, image }: HeroSection) {
  return (
    <section className={`hero hero--${variant}${!image ? " hero--no-image" : ""}`}>
      <div className="hero__body">
        <h1 className="hero__heading">{heading}</h1>
        <p className="hero__sub">{subheading}</p>
        <div className="hero__actions">
          <Button href={`#${cta.target}`}>{cta.label}</Button>
          {cta2 && <Button href={`#${cta2.target}`} variant="secondary">{cta2.label}</Button>}
        </div>
      </div>
      {image && (
        <div className="hero__media">
          <img src={image.src} alt={image.alt} className="hero__img" />
        </div>
      )}
    </section>
  );
}
