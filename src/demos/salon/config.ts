import type { DemoConfig } from "../../core/types";

const config: DemoConfig = {
  meta: {
    name: "Mira Salon & Skin Studio",
    tagline: "Hair, skin and nail care by certified specialists",
    city: "Pune, Maharashtra",
    email: "hello@mirasalon.in",
    phone: "+91 20 4891 3300",
    whatsapp: "+912048913300",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/mirasalon" },
      { platform: "Facebook", url: "https://facebook.com/mirasalon" },
    ],
  },
  theme: {
    colors: {
      bg: "#EFEDE8",
      surface: "#F9F8F5",
      ink: "#232321",
      muted: "#66665F",
      line: "#D8D5CD",
      accent: "#5E6B5A",
      accent2: "#8A5A6B",
    },
    fonts: {
      display: "'Newsreader', serif",
      body: "'Figtree', sans-serif",
      url: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&family=Figtree:wght@400;500;600&display=swap",
    },
    radius: "0.375rem",
  },
  nav: [
    { label: "Services", target: "serviceList" },
    { label: "Team", target: "team" },
    { label: "Memberships", target: "pricing" },
    { label: "Book", target: "contact" },
  ],
  sections: [
    {
      type: "hero",
      variant: "split",
      heading: "Your best self, every visit",
      subheading: "Hair, skin and nail treatments by certified specialists in a calm, hygienic studio in Koregaon Park, Pune.",
      cta: { label: "Book an Appointment", target: "contact" },
      image: {
        src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&auto=format&fit=crop",
        alt: "Stylist applying a hair treatment in a bright, minimal salon interior",
      },
    },
    {
      type: "features",
      heading: "Why Mira",
      items: [
        {
          icon: "✦",
          title: "Certified Specialists",
          body: "Every stylist holds a diploma from a recognised cosmetology institute and completes 40 hours of annual training.",
        },
        {
          icon: "✦",
          title: "Hygiene Protocol",
          body: "Single-use applicators, autoclave-sterilised tools and hospital-grade surface sanitisation between every client.",
        },
        {
          icon: "✦",
          title: "Easy Rescheduling",
          body: "Cancel or reschedule up to 4 hours before your appointment at no charge — via WhatsApp or our booking link.",
        },
      ],
    },
    {
      type: "serviceList",
      heading: "Services",
      contactId: "contact",
      items: [
        {
          name: "Haircut & Blowdry",
          description: "Consultation, shampoo, precision cut and blowdry finish. Includes a scalp massage.",
          duration: "60 min",
          price: 900,
        },
        {
          name: "Keratin Smoothing",
          description: "Formaldehyde-free keratin treatment for frizz control and shine. Lasts 3–4 months.",
          duration: "3 hrs",
          price: 4500,
        },
        {
          name: "Hair Colour — Global",
          description: "Full head colour using ammonia-free Wella or L'Oréal Inoa. Includes toner and blowdry.",
          duration: "2.5 hrs",
          price: 2800,
        },
        {
          name: "Balayage & Highlights",
          description: "Hand-painted balayage or foil highlights with toner and blowdry finish.",
          duration: "3.5 hrs",
          price: 4200,
        },
        {
          name: "Classic Facial",
          description: "Deep cleanse, steam, extraction, massage and mask using Dermalogica products.",
          duration: "75 min",
          price: 1800,
        },
        {
          name: "Hydrafacial",
          description: "Medical-grade vortex cleansing, exfoliation, extraction and serum infusion. Visible glow in one session.",
          duration: "60 min",
          price: 3500,
        },
        {
          name: "Bridal Makeup",
          description: "HD airbrush foundation, full eye and lip look. Includes a trial session 2 weeks prior.",
          duration: "3 hrs",
          price: 6500,
        },
        {
          name: "Manicure — Gel",
          description: "Nail shaping, cuticle care, hand massage and gel polish application. Lasts 2–3 weeks.",
          duration: "60 min",
          price: 900,
        },
        {
          name: "Pedicure — Spa",
          description: "Foot soak, scrub, callus removal, massage and regular polish. Includes paraffin wax dip.",
          duration: "75 min",
          price: 1200,
        },
        {
          name: "Nail Art — Per Nail",
          description: "Freehand nail art, stamping or chrome powder finish. Price per nail, minimum 5 nails.",
          duration: "30–60 min",
          price: 300,
        },
      ],
    },
    {
      type: "gallery",
      heading: "Inside Mira",
      items: [
        {
          src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&auto=format&fit=crop",
          alt: "Bright salon interior with white chairs and natural light",
        },
        {
          src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&auto=format&fit=crop",
          alt: "Stylist applying a hair mask to a client",
        },
        {
          src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700&auto=format&fit=crop",
          alt: "Close-up of a balayage colour result on long hair",
        },
        {
          src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&auto=format&fit=crop",
          alt: "Nail technician applying gel polish in a clean nail station",
        },
        {
          src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&auto=format&fit=crop",
          alt: "Facial treatment in progress with a jade roller",
        },
        {
          src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=700&auto=format&fit=crop",
          alt: "Skincare products arranged on a marble shelf in the studio",
        },
      ],
    },
    {
      type: "team",
      heading: "Meet the Team",
      members: [
        {
          name: "Mira Kulkarni",
          role: "Founder & Senior Stylist",
          image: {
            src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop",
            alt: "Mira Kulkarni, founder and senior stylist",
          },
          bio: "15 years in hair and colour. Trained at Pivot Point, Mumbai and Vidal Sassoon, London.",
        },
        {
          name: "Tanvi Desai",
          role: "Skin & Makeup Specialist",
          image: {
            src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop",
            alt: "Tanvi Desai, skin and makeup specialist",
          },
          bio: "Certified aesthetician and makeup artist. Specialises in bridal looks and Hydrafacial treatments.",
        },
        {
          name: "Pooja Rane",
          role: "Nail Technician",
          image: {
            src: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop",
            alt: "Pooja Rane, nail technician",
          },
          bio: "Nail art specialist with 7 years of experience. Trained in gel, acrylic and chrome nail techniques.",
        },
      ],
    },
    {
      type: "pricing",
      heading: "Memberships",
      plans: [
        {
          name: "Glow",
          price: 2999,
          period: "month",
          features: [
            "1 Classic Facial per month",
            "1 Manicure or Pedicure per month",
            "10% off all hair services",
            "Priority booking",
            "Free rescheduling anytime",
          ],
          cta: "Enquire on WhatsApp",
        },
        {
          name: "Studio",
          price: 5499,
          period: "month",
          features: [
            "1 Hydrafacial per month",
            "1 Haircut & Blowdry per month",
            "1 Gel Manicure + Spa Pedicure per month",
            "15% off all services",
            "Complimentary hair mask every visit",
            "Priority booking + free rescheduling",
          ],
          highlighted: true,
          cta: "Enquire on WhatsApp",
        },
      ],
    },
    {
      type: "testimonials",
      heading: "Client Reviews",
      items: [
        {
          quote: "Mira did my balayage and it's the best colour I've ever had. She understood exactly what I wanted and the result is so natural.",
          author: "Shruti Joshi",
          location: "Pune",
          rating: 5,
        },
        {
          quote: "The Hydrafacial with Tanvi was incredible. My skin looked visibly brighter the next morning. Booked my second session already.",
          author: "Ananya Patil",
          location: "Pune",
          rating: 5,
        },
        {
          quote: "Pooja's nail art is so precise. I showed her a reference and she replicated it perfectly. The gel has lasted three weeks without chipping.",
          author: "Riya Mehta",
          location: "Mumbai",
          rating: 5,
        },
      ],
    },
    {
      type: "faq",
      heading: "Frequently Asked Questions",
      items: [
        {
          question: "Do I need a patch test before a colour or facial treatment?",
          answer: "Yes. We require a patch test 48 hours before your first colour service and before any new facial treatment. Walk in or request a home patch kit via WhatsApp. This is non-negotiable for your safety.",
        },
        {
          question: "What is your cancellation policy?",
          answer: "You can cancel or reschedule at no charge up to 4 hours before your appointment. Cancellations within 4 hours incur a 50% service charge. No-shows are charged in full. Membership holders are exempt from the no-show charge once per month.",
        },
        {
          question: "Which product brands do you use?",
          answer: "We use Wella Professionals and L'Oréal Inoa for hair colour, Dermalogica for facials, and OPI and CND for nail services. All products are cruelty-free and sourced from authorised distributors.",
        },
        {
          question: "Do you offer bridal packages?",
          answer: "Yes. Our bridal package includes a trial session, bridal makeup, hair styling, mehendi coordination and a pre-bridal facial. Packages start at ₹18,000. Contact us at least 3 months before your wedding date to check availability.",
        },
      ],
    },
    {
      type: "contact",
      heading: "Book an Appointment",
      address: "Mira Salon & Skin Studio, 7 North Main Road, Koregaon Park, Pune, Maharashtra 411001",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0!2d73.8929!3d18.5362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMyJzEwLjMiTiA3M8KwNTMnMzQuNCJF!5e0!3m2!1sen!2sin!4v1700000000003",
      subject: "Appointment booking — Mira Salon",
      submitLabel: "Request Appointment",
      extraFields: [
        {
          name: "service",
          label: "Service",
          type: "select",
          required: true,
          options: [
            "Haircut & Blowdry",
            "Keratin Smoothing",
            "Hair Colour — Global",
            "Balayage & Highlights",
            "Classic Facial",
            "Hydrafacial",
            "Bridal Makeup",
            "Manicure — Gel",
            "Pedicure — Spa",
            "Nail Art",
            "Other",
          ],
        },
        {
          name: "date",
          label: "Preferred date",
          type: "date",
          required: true,
        },
        {
          name: "time",
          label: "Preferred time",
          type: "select",
          required: true,
          options: ["10:00 am", "10:30 am", "11:00 am", "11:30 am", "12:00 pm", "12:30 pm", "2:00 pm", "2:30 pm", "3:00 pm", "3:30 pm", "4:00 pm", "4:30 pm", "5:00 pm"],
        },
        {
          name: "notes",
          label: "Additional notes (allergies, preferences)",
          type: "textarea",
          required: false,
        },
      ],
    },
  ],
};

export default config;
