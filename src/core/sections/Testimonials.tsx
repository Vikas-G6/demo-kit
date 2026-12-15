import "./Testimonials.css";
import Section from "../components/Section";
import type { TestimonialsSection } from "../types";

export default function Testimonials({ heading, items }: TestimonialsSection) {
  return (
    <Section id="testimonials" heading={heading}>
      <ul className="testimonials__grid">
        {items.map((item, i) => (
          <li key={i} className="testimonials__card">
            <p className="testimonials__stars" aria-label={`${item.rating} out of 5 stars`}>
              {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
            </p>
            <blockquote className="testimonials__quote">"{item.quote}"</blockquote>
            <footer className="testimonials__meta">
              <cite className="testimonials__author">{item.author}</cite>
              <span className="testimonials__location">{item.location}</span>
            </footer>
          </li>
        ))}
      </ul>
    </Section>
  );
}
