import type { DemoConfig } from "../../core/types";

const config: DemoConfig = {
  meta: {
    name: "Ember & Spice",
    tagline: "Wood-fired Indian grill — Bengaluru",
    city: "Bengaluru, Karnataka",
    email: "hello@emberandspice.in",
    phone: "+91 80 4112 7890",
    whatsapp: "+918041127890",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/emberandspice" },
      { platform: "Zomato", url: "https://zomato.com/bangalore/ember-and-spice" },
    ],
  },
  theme: {
    colors: {
      bg: "#1B1512",
      surface: "#251C17",
      ink: "#F3EDE4",
      muted: "#B5A89A",
      line: "#3A2E27",
      accent: "#E4572E",
      accent2: "#E9B44C",
    },
    fonts: {
      display: "'Fraunces', serif",
      body: "'DM Sans', sans-serif",
      url: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;1,9..144,400&family=DM+Sans:wght@400;500&display=swap",
    },
    radius: "0.125rem",
  },
  nav: [
    { label: "Menu", target: "menu" },
    { label: "Gallery", target: "gallery" },
    { label: "Tasting Menu", target: "timeline" },
    { label: "Reserve", target: "contact" },
  ],
  sections: [
    {
      type: "hero",
      variant: "full",
      heading: "Fire. Smoke. Spice.",
      subheading: "Wood-fired kebabs, grills and small plates rooted in Indian technique. Open Tuesday to Sunday, 12 pm – 11 pm.",
      cta: { label: "Reserve a Table", target: "contact" },
      image: {
        src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&auto=format&fit=crop",
        alt: "Wood-fired grill with skewers over glowing embers in a dark restaurant kitchen",
      },
    },
    {
      type: "features",
      heading: "Find Us",
      items: [
        {
          icon: "◷",
          title: "Opening Hours",
          body: "Tuesday – Friday: 12 pm – 3 pm, 7 pm – 11 pm\nSaturday – Sunday: 12 pm – 11 pm\nClosed on Mondays.",
        },
        {
          icon: "◎",
          title: "Address",
          body: "14, Lavelle Road, Near Taj West End, Bengaluru, Karnataka 560001. Valet parking available.",
        },
        {
          icon: "◈",
          title: "Reservations",
          body: "Book a table via WhatsApp or the form below. Walk-ins welcome subject to availability. Large groups (8+) require advance booking.",
        },
      ],
    },
    {
      type: "menu",
      heading: "The Menu",
      categories: [
        {
          name: "Small Plates",
          items: [
            { name: "Smoked Papdi Chaat", description: "Crisp papdi, whipped yoghurt, tamarind gel, pomegranate, smoked over applewood", price: 320, veg: true, spice: 1 },
            { name: "Tandoori Broccoli", description: "Charred broccoli florets, cashew cream, chilli oil, toasted sesame", price: 380, veg: true, spice: 1 },
            { name: "Chicken Tikka Sliders", description: "Miniature naan, smoked chicken tikka, green chutney mayo, pickled onion", price: 480, veg: false, spice: 2 },
            { name: "Lamb Seekh Bites", description: "Minced lamb seekh on sugarcane skewers, mint raita, chaat masala", price: 520, veg: false, spice: 2 },
            { name: "Paneer Shashlik", description: "Marinated paneer and peppers on iron skewers, smoked tomato chutney", price: 420, veg: true, spice: 1 },
          ],
        },
        {
          name: "From the Grill",
          items: [
            { name: "Whole Poussin — Achari", description: "Spatchcocked baby chicken, achari marinade, 4-hour wood-fire roast, served with roomali", price: 850, veg: false, spice: 2 },
            { name: "Lamb Chops — Raan Masala", description: "French-trimmed lamb chops, raan masala, charcoal finish, mint chutney", price: 950, veg: false, spice: 3 },
            { name: "Malai Boti", description: "Boneless chicken thigh, cream and cheese marinade, mild spice, lemon butter", price: 680, veg: false, spice: 1 },
            { name: "Paneer Tikka — Smoked", description: "Thick-cut paneer, mustard and fenugreek marinade, applewood smoke", price: 580, veg: true, spice: 2 },
            { name: "Whole Fish — Ajwain", description: "Catch of the day, ajwain and raw mango marinade, grilled whole over wood fire", price: 920, veg: false, spice: 2 },
          ],
        },
        {
          name: "Breads & Sides",
          items: [
            { name: "Tandoori Roti", description: "Whole wheat, stone-ground atta, cooked on the inner wall of the tandoor", price: 60, veg: true, spice: 0 },
            { name: "Laccha Paratha", description: "Layered flaky paratha, finished with cultured butter", price: 90, veg: true, spice: 0 },
            { name: "Dal Makhani", description: "Black lentils slow-cooked 18 hours, finished with wood-fire smoke", price: 380, veg: true, spice: 1 },
            { name: "Smoked Raita", description: "Hung curd, cucumber, roasted cumin, cold-smoked over hickory", price: 180, veg: true, spice: 0 },
          ],
        },
        {
          name: "Desserts",
          items: [
            { name: "Gulab Jamun Brûlée", description: "Warm gulab jamun, crème brûlée custard, rose petal sugar crust", price: 320, veg: true, spice: 0 },
            { name: "Kulfi Falooda", description: "Pistachio kulfi, rose falooda, basil seeds, vermicelli", price: 280, veg: true, spice: 0 },
            { name: "Smoked Chocolate Halwa", description: "Dark chocolate and semolina halwa, cold-smoked, served warm with vanilla cream", price: 340, veg: true, spice: 0 },
          ],
        },
      ],
    },
    {
      type: "gallery",
      heading: "Inside Ember & Spice",
      items: [
        { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&auto=format&fit=crop", alt: "Wood-fire grill with skewers over glowing embers" },
        { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&auto=format&fit=crop", alt: "Plated lamb chops with mint chutney on a dark slate board" },
        { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&auto=format&fit=crop", alt: "Warm restaurant interior with exposed brick and pendant lights" },
        { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&auto=format&fit=crop", alt: "Overhead shot of small plates and grills on a wooden table" },
        { src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=700&auto=format&fit=crop", alt: "Chef basting skewers over a wood fire in the open kitchen" },
        { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&auto=format&fit=crop", alt: "Gulab jamun brûlée dessert with rose petal sugar crust" },
      ],
    },
    {
      type: "timeline",
      heading: "Chef's Tasting Menu",
      items: [
        {
          time: "Course 1",
          title: "Smoke & Memory",
          place: "Small Plates",
          note: "Smoked papdi chaat, tandoori broccoli with cashew cream, and a shot of spiced tomato consommé — a nod to the street food of our childhoods, refined by fire.",
        },
        {
          time: "Course 2",
          title: "The Grill",
          place: "Main",
          note: "A selection from the wood fire: malai boti, paneer tikka smoked over applewood, and lamb seekh — served with laccha paratha and three house chutneys.",
        },
        {
          time: "Course 3",
          title: "Ember & Sweet",
          place: "Dessert",
          note: "Gulab jamun brûlée and smoked chocolate halwa, paired with a cardamom chai or a glass of house-made rose sherbet.",
        },
      ],
    },
    {
      type: "testimonials",
      heading: "What guests say",
      items: [
        {
          quote: "The lamb chops were the best I've had in Bengaluru — the raan masala marinade with that charcoal finish is something else entirely.",
          author: "Karthik Subramaniam",
          location: "Bengaluru",
          rating: 5,
        },
        {
          quote: "Came for the tasting menu. The smoked papdi chaat alone was worth the trip. The space is beautiful — dark, warm and intimate.",
          author: "Priya Venkataraman",
          location: "Chennai",
          rating: 5,
        },
        {
          quote: "The paneer tikka converted my non-vegetarian friends. The applewood smoke makes all the difference. Booking again next week.",
          author: "Meera Nambiar",
          location: "Bengaluru",
          rating: 5,
        },
      ],
    },
    {
      type: "contact",
      heading: "Reserve a Table",
      address: "14, Lavelle Road, Near Taj West End, Bengaluru, Karnataka 560001",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1700000000002",
      subject: "Table reservation — Ember & Spice",
      submitLabel: "Request Reservation",
      extraFields: [
        { name: "date", label: "Date", type: "date", required: true },
        { name: "time", label: "Preferred time", type: "select", required: true, options: ["12:00 pm", "12:30 pm", "1:00 pm", "1:30 pm", "7:00 pm", "7:30 pm", "8:00 pm", "8:30 pm", "9:00 pm", "9:30 pm"] },
        { name: "guests", label: "Number of guests", type: "select", required: true, options: ["1", "2", "3", "4", "5", "6", "7", "8+"] },
        { name: "notes", label: "Special requests (allergies, occasions)", type: "textarea", required: false },
      ],
    },
  ],
};

export default config;
