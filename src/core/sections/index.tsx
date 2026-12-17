import type { ReactNode } from "react";
import type { Section, Meta } from "../types";

import Hero from "./Hero";
import Features from "./Features";
import Gallery from "./Gallery";
import Testimonials from "./Testimonials";
import FAQ from "./FAQ";
import Contact from "./Contact";
import Stats from "./Stats";
import ProductGrid from "./ProductGrid";
import Menu from "./Menu";
import ServiceList from "./ServiceList";
import Pricing from "./Pricing";
import ProjectShowcase from "./ProjectShowcase";
import Timeline from "./Timeline";
import Team from "./Team";
import Rsvp from "./Rsvp";
import Countdown from "./Countdown";
import Donate from "./Donate";

export {
  Hero, Features, Gallery, Testimonials, FAQ, Contact, Stats,
  ProductGrid, Menu, ServiceList, Pricing, ProjectShowcase,
  Timeline, Team, Rsvp, Countdown, Donate,
};

export function renderSection(s: Section, key: number, meta?: Meta): ReactNode {
  switch (s.type) {
    case "hero":            return <Hero            key={key} {...s} />;
    case "features":        return <Features        key={key} {...s} />;
    case "gallery":         return <Gallery         key={key} {...s} />;
    case "testimonials":    return <Testimonials    key={key} {...s} />;
    case "faq":             return <FAQ             key={key} {...s} />;
    case "contact":         return <Contact         key={key} {...s} metaName={meta?.name} />;
    case "stats":           return <Stats           key={key} {...s} />;
    case "productGrid":     return <ProductGrid     key={key} {...s} />;
    case "menu":            return <Menu            key={key} {...s} />;
    case "serviceList":     return <ServiceList     key={key} {...s} />;
    case "pricing":         return <Pricing         key={key} {...s} />;
    case "projectShowcase": return <ProjectShowcase key={key} {...s} />;
    case "timeline":        return <Timeline        key={key} {...s} />;
    case "team":            return <Team            key={key} {...s} />;
    case "rsvp":            return <Rsvp            key={key} {...s} />;
    case "countdown":       return <Countdown       key={key} {...s} />;
    case "donate":          return <Donate          key={key} {...s} />;
  }
}
