import type { DemoConfig } from "../../core/types";

const config: DemoConfig = {
  meta: {
    name: "Sona Atelier",
    tagline: "Handcrafted silver and gold-plated jewellery",
    city: "Jaipur, Rajasthan",
    email: "hello@sonaatelier.in",
    phone: "+91 98290 44512",
    whatsapp: "+919829044512",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/sonaatelier" },
      { platform: "Pinterest", url: "https://pinterest.com/sonaatelier" },
    ],
  },
  theme: {
    colors: {
      bg: "#F5F5F2",
      surface: "#FFFFFF",
      ink: "#12201C",
      muted: "#5E6B66",
      line: "#DADDD7",
      accent: "#0F3D33",
      accent2: "#B8893B",
    },
    fonts: {
      display: "'Cormorant Garamond', serif",
      body: "'Instrument Sans', sans-serif",
      url: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Instrument+Sans:wght@400;500&display=swap",
    },
    radius: "0.25rem",
  },
  nav: [
    { label: "Collection", target: "productGrid" },
    { label: "Our Promise", target: "features" },
    { label: "Reviews", target: "testimonials" },
    { label: "Contact", target: "contact" },
  ],
  sections: [
    {
      type: "hero",
      variant: "split",
      heading: "Jewellery made by hand, worn for a lifetime",
      subheading: "Sterling silver and gold-plated pieces crafted by karigars in Jaipur. Each piece is hallmark-certified and made to order.",
      cta: { label: "Shop Collection", target: "productGrid" },
      image: {
        src: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&auto=format&fit=crop",
        alt: "Close-up of handcrafted silver earrings on a white marble surface",
      },
    },
    {
      type: "features",
      heading: "Our Promise",
      items: [
        {
          icon: "✦",
          title: "Handmade in Jaipur",
          body: "Every piece is shaped, filed and finished by hand by our karigars. No two pieces are identical.",
        },
        {
          icon: "✦",
          title: "BIS Hallmark Certified",
          body: "All silver jewellery carries a BIS hallmark. Gold-plated pieces use 18-micron gold over 925 silver.",
        },
        {
          icon: "✦",
          title: "Free Shipping above ₹4,999",
          body: "Complimentary insured shipping across India on orders above ₹4,999. Delivered in 5–7 working days.",
        },
      ],
    },
    {
      type: "productGrid",
      heading: "The Collection",
      whatsapp: "+919829044512",
      items: [
        {
          id: "e1",
          category: "Earrings",
          name: "Jhumki — Oxidised Silver",
          price: 1800,
          badge: "New",
          description: "Traditional jhumki in oxidised 925 silver with turquoise bead drops. Lightweight hook fitting.",
          image: { src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop", alt: "Oxidised silver jhumki earrings with turquoise drops" },
        },
        {
          id: "e2",
          category: "Earrings",
          name: "Chandbali — Gold Plated",
          price: 2400,
          description: "Crescent-shaped chandbali in 18-micron gold plating with pearl drops and meenakari detail.",
          image: { src: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop", alt: "Gold-plated chandbali earrings with pearl drops" },
        },
        {
          id: "e3",
          category: "Earrings",
          name: "Stud Set — Moonstone",
          price: 1200,
          description: "Minimalist bezel-set moonstone studs in sterling silver. Suitable for everyday wear.",
          image: { src: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&auto=format&fit=crop", alt: "Sterling silver moonstone stud earrings on white surface" },
        },
        {
          id: "e4",
          category: "Earrings",
          name: "Bali — Twisted Silver",
          price: 1500,
          badge: "New",
          description: "Hand-twisted wire bali hoops in 925 silver. Available in 18mm and 25mm diameter.",
          image: { src: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&auto=format&fit=crop", alt: "Twisted silver bali hoop earrings" },
        },
        {
          id: "n1",
          category: "Necklaces",
          name: "Layered Chain — Gold Plated",
          price: 3800,
          description: "Three-strand layered chain necklace in 18-micron gold plating. Adjustable 16–20 inch length.",
          image: { src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop", alt: "Gold-plated layered chain necklace on a model" },
        },
        {
          id: "n2",
          category: "Necklaces",
          name: "Kundan Pendant — Silver",
          price: 5200,
          description: "Kundan-set pendant in oxidised silver with a hand-painted meenakari reverse. 18-inch chain included.",
          image: { src: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&auto=format&fit=crop", alt: "Kundan pendant necklace in oxidised silver" },
        },
        {
          id: "n3",
          category: "Necklaces",
          name: "Collar — Hammered Silver",
          price: 7400,
          badge: "New",
          description: "Wide hammered-finish collar necklace in 925 silver. A statement piece for festive occasions.",
          image: { src: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop", alt: "Hammered silver collar necklace on marble" },
        },
        {
          id: "n4",
          category: "Necklaces",
          name: "Mangalsutra — Contemporary",
          price: 9800,
          description: "Modern mangalsutra with black bead chain and a geometric gold-plated pendant. 18-inch length.",
          image: { src: "https://images.unsplash.com/photo-1573408301185-9519f94815b1?w=600&auto=format&fit=crop", alt: "Contemporary gold-plated mangalsutra with black beads" },
        },
        {
          id: "r1",
          category: "Rings",
          name: "Stacking Ring Set — Silver",
          price: 2200,
          description: "Set of three thin stacking rings in 925 silver — plain, twisted and hammered finish. Sizes 5–10.",
          image: { src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop", alt: "Three silver stacking rings on a hand" },
        },
        {
          id: "r2",
          category: "Rings",
          name: "Statement Ring — Labradorite",
          price: 3600,
          description: "Oval labradorite cabochon set in a hand-forged 925 silver bezel. One-of-a-kind stone selection.",
          image: { src: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=600&auto=format&fit=crop", alt: "Labradorite statement ring in silver" },
        },
        {
          id: "r3",
          category: "Rings",
          name: "Floral Band — Gold Plated",
          price: 2800,
          description: "Delicate floral motif band in 18-micron gold plating over 925 silver. Sizes 5–10.",
          image: { src: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=600&auto=format&fit=crop", alt: "Gold-plated floral band ring on white background" },
        },
        {
          id: "r4",
          category: "Rings",
          name: "Cocktail Ring — Amethyst",
          price: 4500,
          description: "Faceted amethyst set in a wide 925 silver band with hand-engraved floral surround.",
          image: { src: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format&fit=crop", alt: "Amethyst cocktail ring in silver with engraved band" },
        },
      ],
    },
    {
      type: "testimonials",
      heading: "What our customers say",
      items: [
        {
          quote: "The moonstone studs are exactly as described — delicate, well-finished and the silver hasn't tarnished in four months of daily wear.",
          author: "Ananya Krishnamurthy",
          location: "Bengaluru",
          rating: 5,
        },
        {
          quote: "Ordered the kundan pendant for my sister's wedding. The meenakari on the reverse is stunning. Packaging was beautiful too.",
          author: "Ritu Sharma",
          location: "Delhi",
          rating: 5,
        },
        {
          quote: "The stacking ring set fits perfectly. I sized up by half and it was spot on. Will be ordering the chandbali next.",
          author: "Pooja Iyer",
          location: "Chennai",
          rating: 4,
        },
      ],
    },
    {
      type: "faq",
      heading: "Frequently asked questions",
      items: [
        {
          question: "How do I find my ring size?",
          answer: "Use a thin strip of paper, wrap it around your finger, mark where it overlaps and measure the length in mm. Divide by 3.14 to get your diameter. Our size guide on WhatsApp maps this to Indian sizes 5–10.",
        },
        {
          question: "How should I care for my jewellery?",
          answer: "Store each piece in the anti-tarnish pouch provided. Avoid contact with perfume, water and lotions. Wipe with the polishing cloth after wear. For oxidised silver, avoid silver polish — it will remove the finish.",
        },
        {
          question: "What is your return and exchange policy?",
          answer: "We accept exchanges within 10 days of delivery for sizing issues or manufacturing defects. Custom and made-to-order pieces are not eligible for return. Contact us on WhatsApp with an unboxing video to initiate an exchange.",
        },
        {
          question: "How long does shipping take?",
          answer: "Orders are dispatched within 3 working days. Standard delivery takes 5–7 working days across India. Insured express shipping (2–3 days) is available at ₹199. Free insured shipping on orders above ₹4,999.",
        },
        {
          question: "Can I order a customised piece?",
          answer: "Yes. We accept custom orders for engravings, stone substitutions and size adjustments. Custom orders require a 50% advance and take 10–15 working days. Message us on WhatsApp with your requirements.",
        },
      ],
    },
    {
      type: "contact",
      heading: "Visit our studio",
      address: "Sona Atelier, 8 Gopal Bari, Near Tripolia Bazaar, Jaipur, Rajasthan 302002",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.2!2d75.8189!3d26.9115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQxLjQiTiA3NcKwNDknMDguMCJF!5e0!3m2!1sen!2sin!4v1700000000001",
      subject: "Studio visit enquiry",
    },
  ],
};

export default config;
