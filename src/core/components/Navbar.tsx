import { useState } from "react";
import "./Navbar.css";
import Container from "./Container";
import type { NavItem } from "../types";

interface Props {
  brand: string;
  links: NavItem[];
}

export default function Navbar({ brand, links }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Container className="navbar__inner">
        <a href="#" className="navbar__brand">{brand}</a>

        <button
          className="navbar__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>

        <nav className={`navbar__nav${open ? " navbar__nav--open" : ""}`} aria-label="Main navigation">
          {links.map((item) => (
            <a
              key={item.target}
              href={`#${item.target}`}
              className="navbar__link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
