import "./Pricing.css";
import Section from "../components/Section";
import type { PricingSection } from "../types";

export default function Pricing({ heading, plans }: PricingSection) {
  return (
    <Section id="pricing" heading={heading}>
      <ul className="pricing__grid">
        {plans.map((plan, i) => (
          <li key={i} className={`pricing__card${plan.highlighted ? " pricing__card--hi" : ""}`}>
            {plan.highlighted && <span className="pricing__badge">Recommended</span>}
            <h3 className="pricing__name">{plan.name}</h3>
            <p className="pricing__amount">
              &#8377;{plan.price.toLocaleString("en-IN")}
              <span className="pricing__period">/{plan.period}</span>
            </p>
            <ul className="pricing__features">
              {plan.features.map((f, fi) => (
                <li key={fi} className="pricing__feature">
                  <span className="pricing__check" aria-hidden="true">&#10003;</span>
                  {f}
                </li>
              ))}
            </ul>
            {plan.cta && (
              <a href="#contact" className="pricing__cta">{plan.cta}</a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
