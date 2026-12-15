import type { Theme } from "./types";

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  const c = theme.colors;

  root.style.setProperty("--color-bg", c.bg);
  root.style.setProperty("--color-surface", c.surface);
  root.style.setProperty("--color-ink", c.ink);
  root.style.setProperty("--color-muted", c.muted);
  root.style.setProperty("--color-line", c.line);
  root.style.setProperty("--color-accent", c.accent);
  root.style.setProperty("--color-accent2", c.accent2 ?? c.accent);
  root.style.setProperty("--font-display", theme.fonts.display);
  root.style.setProperty("--font-body", theme.fonts.body);
  root.style.setProperty("--radius", theme.radius);

  if (!document.getElementById("demo-font-link")) {
    const link = document.createElement("link");
    link.id = "demo-font-link";
    link.rel = "stylesheet";
    link.href = theme.fonts.url;
    document.head.appendChild(link);
  }
}
