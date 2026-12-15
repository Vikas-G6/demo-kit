import "./Team.css";
import Section from "../components/Section";
import type { TeamSection } from "../types";

export default function Team({ heading, members }: TeamSection) {
  return (
    <Section id="team" heading={heading}>
      <ul className="team__grid">
        {members.map((m, i) => (
          <li key={i} className="team__card">
            <img src={m.image.src} alt={m.image.alt} className="team__photo" loading="lazy" />
            <h3 className="team__name">{m.name}</h3>
            <p className="team__role">{m.role}</p>
            {m.bio && <p className="team__bio">{m.bio}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
