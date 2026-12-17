export interface Meta {
  name: string;
  tagline: string;
  city: string;
  email: string;
  phone: string;
  whatsapp: string;
  socials: { platform: string; url: string }[];
}

export interface Theme {
  colors: {
    bg: string;
    surface: string;
    ink: string;
    muted: string;
    line: string;
    accent: string;
    accent2?: string;
  };
  fonts: {
    display: string;
    body: string;
    url: string;
  };
  radius: string;
}

export interface NavItem {
  label: string;
  target: string;
}

// ── Section item shapes ────────────────────────────────────────────────────

export interface HeroSection {
  type: "hero";
  variant?: "split" | "full" | "centered";
  heading: string;
  subheading: string;
  cta: { label: string; target: string };
  cta2?: { label: string; target: string };
  image?: { src: string; alt: string };
}

export interface FeaturesSection {
  type: "features";
  heading: string;
  items: { icon: string; title: string; body: string }[];
}

export interface ProductItem {
  id: string;
  category: string;
  image: { src: string; alt: string };
  images?: { src: string; alt: string }[];
  name: string;
  price: number;
  badge?: string;
  description?: string;
}

export interface ProductGridSection {
  type: "productGrid";
  heading: string;
  whatsapp: string;
  items: ProductItem[];
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  veg: boolean;
  spice?: 0 | 1 | 2 | 3;
}

export interface MenuSection {
  type: "menu";
  heading: string;
  categories: { name: string; items: MenuItem[] }[];
}

export interface ServiceListSection {
  type: "serviceList";
  heading: string;
  items: { name: string; description: string; duration: string; price: number }[];
  contactId?: string;
}

export interface PricingSection {
  type: "pricing";
  heading: string;
  plans: { name: string; price: number; period: string; features: string[]; highlighted?: boolean; cta?: string }[];
}

export interface GallerySection {
  type: "gallery";
  heading: string;
  items: { src: string; alt: string }[];
}

export interface ProjectItem {
  title: string;
  category: string;
  image: { src: string; alt: string };
  images?: { src: string; alt: string }[];
  description: string;
  facts?: { label: string; value: string }[];
}

export interface ProjectShowcaseSection {
  type: "projectShowcase";
  heading: string;
  items: ProjectItem[];
}

export interface TimelineSection {
  type: "timeline";
  heading: string;
  items: { time: string; title: string; place?: string; note?: string }[];
}

export interface StatsSection {
  type: "stats";
  items: { value: string; label: string }[];
}

export interface TeamSection {
  type: "team";
  heading: string;
  members: { name: string; role: string; image: { src: string; alt: string }; bio: string }[];
}

export interface TestimonialsSection {
  type: "testimonials";
  heading: string;
  items: { quote: string; author: string; location: string; rating: number }[];
}

export interface FaqSection {
  type: "faq";
  heading: string;
  items: { question: string; answer: string }[];
}

export interface RsvpSection {
  type: "rsvp";
  heading: string;
  subheading: string;
  deadline: string;
  mealChoices?: string[];
  formspreeId?: string;
}

export interface DonateSection {
  type: "donate";
  heading: string;
  body: string;
  amounts: number[];
  paymentUrl: string;
  trustLine?: string;
}

export interface CountdownSection {
  type: "countdown";
  heading: string;
  targetDate: string;
}

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "time" | "number" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

export interface ContactSection {
  type: "contact";
  heading: string;
  address: string;
  mapEmbedUrl: string;
  subject?: string;
  extraFields?: ContactField[];
  submitLabel?: string;
  metaName?: string;
}

export type Section =
  | HeroSection
  | FeaturesSection
  | ProductGridSection
  | MenuSection
  | ServiceListSection
  | PricingSection
  | GallerySection
  | ProjectShowcaseSection
  | TimelineSection
  | StatsSection
  | TeamSection
  | TestimonialsSection
  | FaqSection
  | RsvpSection
  | DonateSection
  | CountdownSection
  | ContactSection;

export interface DemoConfig {
  meta: Meta;
  theme: Theme;
  nav: NavItem[];
  sections: Section[];
}
