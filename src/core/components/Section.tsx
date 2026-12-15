import type { ReactNode } from "react";
import "./Section.css";
import Container from "./Container";

interface Props {
  id?: string;
  heading?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, heading, children, className = "" }: Props) {
  return (
    <section id={id} className={`section-block ${className}`.trim()}>
      <Container>
        {heading && <h2 className="section-heading">{heading}</h2>}
        {children}
      </Container>
    </section>
  );
}
