import type { DemoConfig } from "../core/types";

export const DEMO_NAMES = ["boutique", "restaurant", "salon", "studio", "wedding", "ngo"] as const;
export type DemoName = (typeof DEMO_NAMES)[number];

export function isDemoName(name: string): name is DemoName {
  return (DEMO_NAMES as readonly string[]).includes(name);
}

export async function loadDemo(name: DemoName): Promise<DemoConfig> {
  const mod = await import(`./${name}/config.ts`);
  return mod.default as DemoConfig;
}
