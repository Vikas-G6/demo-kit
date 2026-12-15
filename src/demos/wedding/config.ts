import type { DemoConfig } from "../../core/types";

const config: DemoConfig = {
  meta: {
    name: "Ananya & Rohan",
    tagline: "14 February 2027 — Udaipur",
    city: "Udaipur, Rajasthan",
    email: "wedding@ananyaandrohan.in",
    phone: "+91 98290 77001",
    whatsapp: "+919829077001",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/ananyaandrohan2027" },
    ],
  },
  theme: {
    colors: {
      bg: "#FAF6F5",
      surface: "#FFFFFF",
      ink: "#2B1B20",
      muted: "#7A6A6E",
      line: "#E6DADC",
      accent: "#5A1A2B",
      accent2: "#C79A3B",
    },
    fonts: {
      display: "'Italiana', serif",
      body: "'Jost', sans-serif",
      url: "https://fonts.googleapis.com/css2?family=Italiana&family=Jost:wght@300;400;500&display=swap",
    },
    radius: "0.125rem",
  },
  nav: [
    { label: "Events", target: "timeline" },
    { label: "Gallery", target: "gallery" },
    { label: "Travel & Stay", target: "features" },
    { label: "RSVP", target: "rsvp" },
  ],
  sections: [
    {
      type: "hero",
      variant: "full",
      heading: "Ananya & Rohan",
      subheading: "14 February 2027  ·  Udaipur, Rajasthan",
      cta: { label: "RSVP Now", target: "rsvp" },
      image: {
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&auto=format&fit=crop",
        alt: "Bride and groom at a flower-decorated mandap at sunset in Udaipur",
      },
    },
    {
      type: "countdown",
      heading: "Days until the wedding",
      targetDate: "2027-02-14T10:00:00+05:30",
    },
    {
      type: "timeline",
      heading: "The Celebrations",
      items: [
        {
          time: "12 Feb 2027 · 5:00 pm",
          title: "Mehendi & Sangeet",
          place: "Zenana Mahal Lawns, City Palace, Udaipur",
          note: "Dress code: Pastels and florals. Ladies are encouraged to wear traditional attire. Mehendi artists will be present from 5 pm. Sangeet performances begin at 7 pm.",
        },
        {
          time: "13 Feb 2027 · 11:00 am",
          title: "Haldi Ceremony",
          place: "Fateh Prakash Palace — Garden Terrace",
          note: "Dress code: Yellow and white only. Please wear clothes you do not mind getting stained. A light brunch will be served.",
        },
        {
          time: "13 Feb 2027 · 7:30 pm",
          title: "Cocktail Evening",
          place: "Sunset Terrace, Leela Palace Udaipur",
          note: "Dress code: Cocktail — Indian or Western. Sundowners, live music and a curated menu of small plates. Dinner will not be served; please plan accordingly.",
        },
        {
          time: "14 Feb 2027 · 10:00 am",
          title: "Wedding Ceremony & Reception",
          place: "Durbar Hall, City Palace, Udaipur",
          note: "Dress code: Formal Indian — sherwanis, lehengas, sarees. The pheras begin at 10 am. Lunch reception follows at 1 pm. Guests are requested to be seated by 9:45 am.",
        },
      ],
    },
    {
      type: "gallery",
      heading: "Ananya & Rohan",
      items: [
        {
          src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop",
          alt: "Couple at the ghats of Lake Pichola at golden hour",
        },
        {
          src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop",
          alt: "Bride in a red lehenga at a flower-decorated mandap",
        },
        {
          src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&auto=format&fit=crop",
          alt: "Couple laughing on a boat on Lake Pichola with the City Palace behind",
        },
        {
          src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&auto=format&fit=crop",
          alt: "Mehendi ceremony — close-up of bride's hands with intricate henna",
        },
        {
          src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop",
          alt: "Couple exchanging garlands at the mandap with marigold decorations",
        },
        {
          src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&auto=format&fit=crop",
          alt: "Reception table setting with candles, roses and gold cutlery",
        },
        {
          src: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&auto=format&fit=crop",
          alt: "Couple walking through a palace corridor with arched windows",
        },
        {
          src: "https://images.unsplash.com/photo-1470290378698-263fa7ca60ab?w=800&auto=format&fit=crop",
          alt: "Fireworks over Lake Pichola at night during the wedding reception",
        },
      ],
    },
    {
      type: "features",
      heading: "Travel & Stay",
      items: [
        {
          icon: "✈",
          title: "Getting to Udaipur",
          body: "Maharana Pratap Airport (UDR) has direct flights from Mumbai, Delhi, Bengaluru and Jaipur. The airport is 25 km from the City Palace. Pre-paid taxis are available at the terminal. Train: Udaipur City station is 3 km from the venue.",
        },
        {
          icon: "◎",
          title: "Where to Stay",
          body: "We have reserved a room block at Fateh Prakash Palace (use code ANROHAN27) at a preferential rate. Alternatives: Leela Palace Udaipur, Taj Lake Palace and Raas Devigarh. Book early — Udaipur fills up in February.",
        },
        {
          icon: "◈",
          title: "Local Tips",
          body: "Udaipur is best explored by auto-rickshaw or boat. Must-visit: City Palace museum, Saheliyon ki Bari, Bagore ki Haveli. Dinner recommendations: Ambrai, Upre by 1559 AD, Savage Garden. Carry light layers — February evenings can be cool.",
        },
      ],
    },
    {
      type: "rsvp",
      heading: "RSVP",
      subheading: "Please let us know if you will be joining us. We would love to celebrate with you.",
      deadline: "1 December 2026",
      mealChoices: ["Vegetarian", "Non-vegetarian", "Jain", "Vegan"],
      formspreeId: "",
    },
    {
      type: "faq",
      heading: "Questions",
      items: [
        {
          question: "Is there a shuttle between the hotels and venues?",
          answer: "Yes. We have arranged complimentary shuttles from Fateh Prakash Palace and Leela Palace to all four events. Shuttle timings will be shared via WhatsApp one week before the wedding. Please be at the pickup point 10 minutes early.",
        },
        {
          question: "Can I bring children?",
          answer: "Children are warmly welcome at the Mehendi, Haldi and Wedding Ceremony. The Cocktail Evening on 13 Feb is adults-only (18+). A supervised kids' area with activities will be available at the Wedding Ceremony and Lunch Reception.",
        },
        {
          question: "What is the photography policy?",
          answer: "We have a professional photography and videography team covering all events. We kindly ask guests to keep phones away during the pheras (ceremony). You are welcome to photograph at all other times. A shared album link will be sent within 4 weeks of the wedding.",
        },
        {
          question: "Is there a gift registry?",
          answer: "Your presence is our greatest gift. If you would like to give something, we have a registry at Tata CLiQ Luxury (link shared via WhatsApp) and also welcome contributions to our honeymoon fund. Please do not bring physical gifts to the venue.",
        },
      ],
    },
    {
      type: "contact",
      heading: "Get in Touch",
      address: "For questions, contact the wedding family: Sharma Residence, 14 Civil Lines, Udaipur, Rajasthan 313001",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.5!2d73.6971!3d24.5854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDM1JzA3LjQiTiA3M8KwNDEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1700000000005",
      subject: "Wedding enquiry — Ananya & Rohan",
      submitLabel: "Send Message",
      extraFields: [
        {
          name: "event",
          label: "Which event does your question relate to?",
          type: "select",
          required: false,
          options: ["All events", "Mehendi & Sangeet (12 Feb)", "Haldi (13 Feb)", "Cocktail Evening (13 Feb)", "Wedding Ceremony & Reception (14 Feb)", "Travel & Accommodation", "Other"],
        },
        {
          name: "message",
          label: "Your question",
          type: "textarea",
          required: true,
        },
      ],
    },
  ],
};

export default config;
