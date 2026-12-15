import type { DemoConfig } from "../../core/types";

const config: DemoConfig = {
  meta: {
    name: "Studio Parallel",
    tagline: "Residential and boutique commercial design",
    city: "Mumbai, Maharashtra",
    email: "hello@studioparallel.in",
    phone: "+91 98200 61234",
    whatsapp: "+919820061234",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/studioparallel" },
      { platform: "Behance", url: "https://behance.net/studioparallel" },
    ],
  },
  theme: {
    colors: {
      bg: "#F2F2F0",
      surface: "#FFFFFF",
      ink: "#111111",
      muted: "#6B6B67",
      line: "#D4D4D0",
      accent: "#FF5B2E",
    },
    fonts: {
      display: "'Instrument Serif', serif",
      body: "'Instrument Sans', sans-serif",
      url: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&display=swap",
    },
    radius: "0rem",
  },
  nav: [
    { label: "Work", target: "projectShowcase" },
    { label: "Process", target: "timeline" },
    { label: "Studio", target: "team" },
    { label: "Contact", target: "contact" },
  ],
  sections: [
    {
      type: "hero",
      variant: "centered",
      heading: "Space is the material we work with",
      subheading: "Studio Parallel designs homes and boutique commercial spaces that are precise, liveable and built to last. Based in Mumbai, working across India.",
      cta: { label: "See Our Work", target: "projectShowcase" },
    },
    {
      type: "projectShowcase",
      heading: "Selected Projects",
      items: [
        {
          title: "The Bandra Apartment",
          category: "Residential",
          description: "A 1,400 sq ft apartment for a young couple in Bandra West. The brief was to open up a compartmentalised 1990s layout into a single flowing living space without structural changes. Joinery in white oak, concrete-finish walls and a continuous terrazzo floor unify the rooms.",
          image: { src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&auto=format&fit=crop", alt: "Open-plan living room with white oak joinery and terrazzo floor" },
          images: [
            { src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&auto=format&fit=crop", alt: "Open-plan living room with white oak joinery and terrazzo floor" },
            { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&auto=format&fit=crop", alt: "Kitchen with concrete-finish island and pendant lights" },
            { src: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=900&auto=format&fit=crop", alt: "Bedroom with built-in white oak wardrobe and linen curtains" },
          ],
          facts: [
            { label: "Area", value: "1,400 sq ft" },
            { label: "Year", value: "2023" },
            { label: "Location", value: "Bandra West, Mumbai" },
            { label: "Type", value: "Residential" },
          ],
        },
        {
          title: "Kala Ghoda Café",
          category: "Commercial",
          description: "A 600 sq ft café in a heritage building in Kala Ghoda. The design preserves the original exposed brick and timber ceiling while introducing a custom steel-and-glass counter, cane seating and a hand-painted tile mural by a local artist.",
          image: { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&auto=format&fit=crop", alt: "Café interior with exposed brick, cane chairs and a tile mural" },
          images: [
            { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&auto=format&fit=crop", alt: "Café interior with exposed brick, cane chairs and a tile mural" },
            { src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&auto=format&fit=crop", alt: "Steel-and-glass counter with espresso machine" },
            { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&auto=format&fit=crop", alt: "Window seating with natural light and timber ceiling" },
          ],
          facts: [
            { label: "Area", value: "600 sq ft" },
            { label: "Year", value: "2023" },
            { label: "Location", value: "Kala Ghoda, Mumbai" },
            { label: "Type", value: "F&B Commercial" },
          ],
        },
        {
          title: "Juhu Villa — East Wing",
          category: "Residential",
          description: "The east wing of a 1970s Juhu villa, redesigned as a self-contained guest suite. Arched doorways, lime-plaster walls and a courtyard garden were retained. New interventions — a cantilevered reading nook, a sunken bath and custom brass hardware — are deliberately contemporary.",
          image: { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&auto=format&fit=crop", alt: "Lime-plaster bedroom with arched doorway and brass hardware" },
          images: [
            { src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&auto=format&fit=crop", alt: "Lime-plaster bedroom with arched doorway and brass hardware" },
            { src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&auto=format&fit=crop", alt: "Sunken bath in white marble with a skylight above" },
            { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop", alt: "Courtyard garden with terracotta pots and a stone bench" },
          ],
          facts: [
            { label: "Area", value: "2,200 sq ft" },
            { label: "Year", value: "2022" },
            { label: "Location", value: "Juhu, Mumbai" },
            { label: "Type", value: "Residential" },
          ],
        },
        {
          title: "Colaba Concept Store",
          category: "Commercial",
          description: "A 900 sq ft concept store for a sustainable fashion label in Colaba. The design uses raw concrete, reclaimed teak shelving and a single dramatic skylight. Garments hang from a custom ceiling track system that allows the layout to be reconfigured for events.",
          image: { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop", alt: "Concept store with raw concrete walls and reclaimed teak shelving" },
          images: [
            { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop", alt: "Concept store with raw concrete walls and reclaimed teak shelving" },
            { src: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=900&auto=format&fit=crop", alt: "Ceiling track system with hanging garments under a skylight" },
            { src: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=900&auto=format&fit=crop", alt: "Fitting room with a full-length mirror and linen curtain" },
          ],
          facts: [
            { label: "Area", value: "900 sq ft" },
            { label: "Year", value: "2022" },
            { label: "Location", value: "Colaba, Mumbai" },
            { label: "Type", value: "Retail Commercial" },
          ],
        },
        {
          title: "Powai Penthouse",
          category: "Residential",
          description: "A 3,800 sq ft penthouse with lake views in Powai. The design centres on a double-height living room with a 6-metre pivot door that opens to a wraparound terrace. Materials are restrained — white plaster, black steel and natural stone — to keep the view as the primary element.",
          image: { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&auto=format&fit=crop", alt: "Double-height living room with pivot door open to a lake-view terrace" },
          images: [
            { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&auto=format&fit=crop", alt: "Double-height living room with pivot door open to a lake-view terrace" },
            { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&auto=format&fit=crop", alt: "Kitchen with black steel island and natural stone backsplash" },
            { src: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=900&auto=format&fit=crop", alt: "Wraparound terrace with outdoor seating and lake view" },
          ],
          facts: [
            { label: "Area", value: "3,800 sq ft" },
            { label: "Year", value: "2024" },
            { label: "Location", value: "Powai, Mumbai" },
            { label: "Type", value: "Residential" },
          ],
        },
        {
          title: "Pune Wellness Studio",
          category: "Commercial",
          description: "A 1,100 sq ft yoga and wellness studio in Koregaon Park, Pune. The design prioritises acoustic comfort and natural light. Cork floors, linen wall panels and a living moss wall create a sensory environment that supports the practice.",
          image: { src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=900&auto=format&fit=crop", alt: "Yoga studio with cork floor, linen wall panels and a moss wall" },
          images: [
            { src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=900&auto=format&fit=crop", alt: "Yoga studio with cork floor, linen wall panels and a moss wall" },
            { src: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=900&auto=format&fit=crop", alt: "Reception area with a stone desk and dried flower arrangement" },
            { src: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=900&auto=format&fit=crop", alt: "Changing room with teak lockers and warm pendant lighting" },
          ],
          facts: [
            { label: "Area", value: "1,100 sq ft" },
            { label: "Year", value: "2023" },
            { label: "Location", value: "Koregaon Park, Pune" },
            { label: "Type", value: "Wellness Commercial" },
          ],
        },
        {
          title: "Alibaug Weekend House",
          category: "Residential",
          description: "A 2,600 sq ft weekend house on a mango orchard plot in Alibaug. The structure is a single-storey pavilion with a deep verandah on all four sides. Laterite stone walls, a Mangalore tile roof and locally sourced teak joinery root the house in its landscape.",
          image: { src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&auto=format&fit=crop", alt: "Single-storey pavilion with laterite stone walls and a deep verandah" },
          images: [
            { src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&auto=format&fit=crop", alt: "Single-storey pavilion with laterite stone walls and a deep verandah" },
            { src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&auto=format&fit=crop", alt: "Open living room with teak joinery and views of the mango orchard" },
            { src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900&auto=format&fit=crop", alt: "Outdoor shower with laterite stone wall and a teak deck" },
          ],
          facts: [
            { label: "Area", value: "2,600 sq ft" },
            { label: "Year", value: "2024" },
            { label: "Location", value: "Alibaug, Maharashtra" },
            { label: "Type", value: "Residential" },
          ],
        },
      ],
    },
    {
      type: "timeline",
      heading: "Our Process",
      items: [
        {
          time: "01 — Brief",
          title: "Understanding the project",
          place: "1–2 weeks",
          note: "We begin with a detailed brief: how you live or work, what you own, what you want to feel in the space. Site visits, measurements and a review of any existing drawings.",
        },
        {
          time: "02 — Concept",
          title: "Spatial strategy and mood",
          place: "2–3 weeks",
          note: "A concept presentation with floor plan options, a material and colour direction, and reference imagery. We refine until the direction is right before moving forward.",
        },
        {
          time: "03 — Design Development",
          title: "Drawings, materials, specifications",
          place: "4–6 weeks",
          note: "Full construction drawings, joinery details, material samples and a detailed bill of quantities. All vendor and contractor selections are made at this stage.",
        },
        {
          time: "04 — Execution",
          title: "On-site coordination",
          place: "8–20 weeks",
          note: "We visit site weekly, coordinate with contractors and vendors, review quality and resolve issues as they arise. You receive a fortnightly progress report.",
        },
        {
          time: "05 — Handover",
          title: "Styling and documentation",
          place: "1–2 weeks",
          note: "Final styling, snagging and professional photography. You receive a complete set of as-built drawings, warranty documents and a maintenance guide.",
        },
      ],
    },
    {
      type: "stats",
      items: [
        { value: "47", label: "Projects completed" },
        { value: "9 yrs", label: "In practice" },
        { value: "4.9", label: "Average client rating" },
      ],
    },
    {
      type: "team",
      heading: "The Studio",
      members: [
        {
          name: "Arjun Mehta",
          role: "Principal Designer",
          image: {
            src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
            alt: "Arjun Mehta, principal designer",
          },
          bio: "Trained at SPA Delhi and the Architectural Association, London. 14 years in residential and hospitality design.",
        },
        {
          name: "Nisha Rao",
          role: "Senior Interior Designer",
          image: {
            src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop",
            alt: "Nisha Rao, senior interior designer",
          },
          bio: "Specialises in material research and joinery detailing. Previously at Serie Architects, Mumbai.",
        },
        {
          name: "Kabir Sinha",
          role: "Project Architect",
          image: {
            src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop",
            alt: "Kabir Sinha, project architect",
          },
          bio: "Manages on-site execution and contractor coordination. Trained at CEPT Ahmedabad.",
        },
      ],
    },
    {
      type: "testimonials",
      heading: "Client Feedback",
      items: [
        {
          quote: "Studio Parallel transformed a dark, chopped-up flat into the most beautiful home we have ever lived in. The process was rigorous and the result exceeded everything we imagined.",
          author: "Rohit & Priya Kapoor",
          location: "Bandra West, Mumbai",
          rating: 5,
        },
        {
          quote: "They designed our café in Kala Ghoda. Every detail — the counter height, the tile choice, the lighting — was considered. Our customers comment on the space constantly.",
          author: "Siddharth Nair",
          location: "Kala Ghoda, Mumbai",
          rating: 5,
        },
      ],
    },
    {
      type: "contact",
      heading: "Request a Consultation",
      address: "Studio Parallel, 4B Mathuradas Mill Compound, Lower Parel, Mumbai, Maharashtra 400013",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0!2d72.8296!3d19.0048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAwJzE3LjMiTiA3MsKwNDknNDYuNiJF!5e0!3m2!1sen!2sin!4v1700000000004",
      subject: "Consultation request — Studio Parallel",
      submitLabel: "Request Consultation",
      extraFields: [
        {
          name: "project_type",
          label: "Project type",
          type: "select",
          required: true,
          options: ["Residential — Apartment", "Residential — Villa / House", "Commercial — Retail", "Commercial — F&B", "Commercial — Office", "Commercial — Wellness", "Other"],
        },
        {
          name: "area",
          label: "Approximate area (sq ft)",
          type: "text",
          required: false,
          placeholder: "e.g. 1,200",
        },
        {
          name: "location",
          label: "Project location",
          type: "text",
          required: true,
          placeholder: "City and neighbourhood",
        },
        {
          name: "timeline",
          label: "Expected start",
          type: "select",
          required: false,
          options: ["Within 1 month", "1–3 months", "3–6 months", "6+ months", "Not sure yet"],
        },
        {
          name: "message",
          label: "Tell us about the project",
          type: "textarea",
          required: false,
        },
      ],
    },
  ],
};

export default config;
