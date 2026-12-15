import { useState } from "react";
import "./Menu.css";
import Section from "../components/Section";
import type { MenuSection } from "../types";

const SPICE = ["", "Mild", "Medium", "Hot"];

export default function Menu({ heading, categories }: MenuSection) {
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState<"all" | "veg" | "nonveg">("all");

  const cat = categories[active];
  const items = cat.items.filter((i) =>
    filter === "all" ? true : filter === "veg" ? i.veg : !i.veg
  );

  return (
    <Section id="menu" heading={heading}>
      <div className="menu__tabs" role="tablist" aria-label="Menu categories">
        {categories.map((c, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={active === i}
            className={`menu__tab${active === i ? " menu__tab--active" : ""}`}
            onClick={() => setActive(i)}
          >{c.name}</button>
        ))}
      </div>

      <div className="menu__filters" role="group" aria-label="Dietary filter">
        {(["all", "veg", "nonveg"] as const).map((f) => (
          <button
            key={f}
            className={`menu__filter${filter === f ? " menu__filter--active" : ""}`}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
          >
            {f === "all" ? "All" : f === "veg" ? "Veg" : "Non-veg"}
          </button>
        ))}
      </div>

      <ul className="menu__list">
        {items.map((item, i) => (
          <li key={i} className="menu__item">
            <div className="menu__item-left">
              <span
                className="menu__dot"
                style={{ background: item.veg ? "#2e7d32" : "#c62828" }}
                aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
              />
              <div>
                <strong className="menu__item-name">{item.name}</strong>
                {item.spice != null && item.spice > 0 && (
                  <span className="menu__spice" aria-label={`Spice level: ${SPICE[item.spice]}`}>
                    {"🌶".repeat(item.spice)}
                    <span className="menu__spice-label">{SPICE[item.spice]}</span>
                  </span>
                )}
                <p className="menu__item-desc">{item.description}</p>
              </div>
            </div>
            <span className="menu__item-price">&#8377;{item.price.toLocaleString("en-IN")}</span>
          </li>
        ))}
        {items.length === 0 && <li className="menu__empty">No items match this filter.</li>}
      </ul>
    </Section>
  );
}
