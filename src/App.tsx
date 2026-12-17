import { useEffect, useState } from "react";
import type { DemoConfig } from "./core/types";
import { applyTheme } from "./core/theme";
import { isDemoName, loadDemo, DEMO_NAMES } from "./demos/index";
import { Navbar, Footer, FloatingWhatsApp } from "./core/components/index";
import { renderSection } from "./core/sections/index";

export default function App() {
  const raw = (import.meta.env.VITE_DEMO ?? "boutique").trim().toLowerCase();
  const [config, setConfig] = useState<DemoConfig | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isDemoName(raw)) {
      setError(`Unknown demo "${raw}". Valid names: ${DEMO_NAMES.join(", ")}.`);
      return;
    }
    loadDemo(raw).then((cfg) => {
      applyTheme(cfg.theme);
      setConfig(cfg);
    });
  }, [raw]);

  if (error) {
    return (
      <main style={{ padding: "2rem", fontFamily: "monospace" }}>
        <p>{error}</p>
      </main>
    );
  }

  if (!config) return null;

  const { meta, nav, sections } = config;

  return (
    <>
      <Navbar brand={meta.name} links={nav} />
      <main>{sections.map((section, i) => renderSection(section, i, meta))}</main>
      <Footer meta={meta} />
      <FloatingWhatsApp number={meta.whatsapp} message={`Hello ${meta.name}! I'd like to know more.`} />
    </>
  );
}
