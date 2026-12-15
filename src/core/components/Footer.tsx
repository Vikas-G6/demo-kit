import "./Footer.css";
import Container from "./Container";
import type { Meta } from "../types";

interface Props {
  meta: Meta;
}

export default function Footer({ meta }: Props) {
  return (
    <footer className="footer">
      <Container className="footer__inner">
        <div className="footer__brand">
          <strong className="footer__name">{meta.name}</strong>
          <p className="footer__tagline">{meta.tagline}</p>
          <p className="footer__city">{meta.city}</p>
        </div>
        <div className="footer__contact">
          <a href={`mailto:${meta.email}`}>{meta.email}</a>
          <a href={`tel:${meta.phone}`}>{meta.phone}</a>
          {meta.socials.map((s) => (
            <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer">
              {s.platform}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
