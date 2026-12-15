import type { DemoConfig } from "../../core/types";

const config: DemoConfig = {
  meta: {
    name: "Asha Learning Trust",
    tagline: "Free evening classes for children in urban settlements",
    city: "Mumbai, Maharashtra",
    email: "hello@ashalearning.org",
    phone: "+91 22 2671 4400",
    whatsapp: "+912226714400",
    socials: [
      { platform: "Instagram", url: "https://instagram.com/ashalearningtrust" },
      { platform: "Twitter", url: "https://twitter.com/ashalearning" },
    ],
  },
  theme: {
    colors: {
      bg: "#FFFFFF",
      surface: "#F4F7F6",
      ink: "#1B2A2F",
      muted: "#5B6B70",
      line: "#DCE4E3",
      accent: "#0B7A75",
      accent2: "#F2A900",
    },
    fonts: {
      display: "'Bricolage Grotesque', sans-serif",
      body: "'Source Sans 3', sans-serif",
      url: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&family=Source+Sans+3:wght@400;600&display=swap",
    },
    radius: "0.375rem",
  },
  nav: [
    { label: "Our Work", target: "projectShowcase" },
    { label: "Donate", target: "donate" },
    { label: "Volunteer", target: "contact" },
    { label: "Team", target: "team" },
  ],
  sections: [
    {
      type: "hero",
      variant: "split",
      heading: "Every child deserves a chance to learn",
      subheading: "Asha Learning Trust runs free evening classes in literacy, numeracy and digital skills for children aged 6–16 in Mumbai's urban settlements. 2,400 children enrolled. Zero fees, ever.",
      cta: { label: "Donate Now", target: "donate" },
      cta2: { label: "Volunteer", target: "contact" },
      image: {
        src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&auto=format&fit=crop",
        alt: "Children sitting at desks in a bright classroom, writing in notebooks",
      },
    },
    {
      type: "stats",
      items: [
        { value: "2,400", label: "Children enrolled" },
        { value: "38", label: "Learning centres" },
        { value: "94%", label: "Attendance rate" },
        { value: "11 yrs", label: "In operation" },
      ],
    },
    {
      type: "features",
      heading: "Our Programmes",
      items: [
        {
          icon: "✦",
          title: "Evening Literacy Classes",
          body: "Daily 90-minute classes in Marathi, Hindi and English for children who attend government schools but need additional support. Taught by trained community educators.",
        },
        {
          icon: "✦",
          title: "Numeracy & STEM",
          body: "Activity-based mathematics and basic science for ages 10–16. Includes a monthly science fair where children present experiments to parents and community members.",
        },
        {
          icon: "✦",
          title: "Digital Skills Lab",
          body: "Computer literacy, internet safety and basic coding for ages 12–16. Each of our 12 digital labs has 20 refurbished computers donated by corporate partners.",
        },
      ],
    },
    {
      type: "projectShowcase",
      heading: "Our Work",
      items: [
        {
          title: "Dharavi Learning Centre",
          category: "Literacy & Numeracy",
          description: "Our largest centre, serving 340 children across three shifts in Dharavi. Opened in 2014 in a converted warehouse donated by a local business. In 2023, 87% of enrolled children passed their Class 10 board exams on the first attempt — compared to a 61% average for the ward.",
          image: {
            src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&auto=format&fit=crop",
            alt: "Children in a classroom at the Dharavi Learning Centre",
          },
          images: [
            { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&auto=format&fit=crop", alt: "Children in a classroom at the Dharavi Learning Centre" },
            { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop", alt: "Teacher writing on a blackboard with students watching" },
            { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&auto=format&fit=crop", alt: "Children working in groups on a numeracy activity" },
          ],
          facts: [
            { label: "Children reached", value: "340" },
            { label: "Year opened", value: "2014" },
            { label: "Location", value: "Dharavi, Mumbai" },
            { label: "Board exam pass rate", value: "87%" },
          ],
        },
        {
          title: "Govandi Digital Lab",
          category: "Digital Skills",
          description: "A 20-computer digital lab in Govandi, one of Mumbai's most underserved areas. Children learn typing, internet research, spreadsheets and basic Python. The lab runs two shifts daily and is open on Saturdays for parents who want to learn alongside their children.",
          image: {
            src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&auto=format&fit=crop",
            alt: "Children using computers in the Govandi Digital Lab",
          },
          images: [
            { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&auto=format&fit=crop", alt: "Children using computers in the Govandi Digital Lab" },
            { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&auto=format&fit=crop", alt: "Volunteer teaching a child to type on a keyboard" },
            { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&auto=format&fit=crop", alt: "Children presenting a coding project on a screen" },
          ],
          facts: [
            { label: "Children reached", value: "180" },
            { label: "Year opened", value: "2019" },
            { label: "Location", value: "Govandi, Mumbai" },
            { label: "Computers", value: "20" },
          ],
        },
        {
          title: "Kurla STEM Fair 2024",
          category: "STEM Programme",
          description: "The annual STEM fair at our Kurla centre brought together 220 children who presented 48 science experiments to an audience of 600 parents, teachers and community members. Projects ranged from water filtration models to solar-powered toy cars. Three students won state-level science competition spots.",
          image: {
            src: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=900&auto=format&fit=crop",
            alt: "Children presenting science experiments at the Kurla STEM Fair",
          },
          images: [
            { src: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=900&auto=format&fit=crop", alt: "Children presenting science experiments at the Kurla STEM Fair" },
            { src: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=900&auto=format&fit=crop", alt: "A child demonstrating a water filtration model" },
            { src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=900&auto=format&fit=crop", alt: "Parents watching a science demonstration by students" },
          ],
          facts: [
            { label: "Children participated", value: "220" },
            { label: "Year", value: "2024" },
            { label: "Location", value: "Kurla, Mumbai" },
            { label: "Projects presented", value: "48" },
          ],
        },
        {
          title: "Mankhurd Girls' Literacy Circle",
          category: "Literacy",
          description: "A dedicated literacy circle for adolescent girls in Mankhurd who had dropped out of school. The programme combines literacy classes with life skills, financial literacy and mentorship by women professionals. Of the 60 girls who enrolled in 2022, 41 have re-enrolled in formal education.",
          image: {
            src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&auto=format&fit=crop",
            alt: "Adolescent girls in a literacy circle session in Mankhurd",
          },
          images: [
            { src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&auto=format&fit=crop", alt: "Adolescent girls in a literacy circle session in Mankhurd" },
            { src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&auto=format&fit=crop", alt: "A mentor speaking with a group of girls" },
            { src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=900&auto=format&fit=crop", alt: "Girls working on a financial literacy worksheet" },
          ],
          facts: [
            { label: "Girls enrolled", value: "60" },
            { label: "Year started", value: "2022" },
            { label: "Location", value: "Mankhurd, Mumbai" },
            { label: "Re-enrolled in school", value: "41" },
          ],
        },
      ],
    },
    {
      type: "donate",
      heading: "Support a child's education",
      body: "₹500 covers one child's stationery and books for a month. ₹1,000 pays a community educator's daily wage. ₹2,500 funds a child's full programme for one month. ₹5,000 sponsors a child for an entire term. All donations are 80G tax-exempt.",
      amounts: [500, 1000, 2500, 5000],
      paymentUrl: "https://rzp.io/l/asha-learning-trust",
      trustLine: "Registered under the Foreign Contribution (Regulation) Act. 80G certificate issued within 7 working days. 88 paise of every rupee goes directly to programmes.",
    },
    {
      type: "timeline",
      heading: "Upcoming Events",
      items: [
        {
          time: "15 Aug 2025 · 10:00 am",
          title: "Annual Day — Dharavi Centre",
          place: "Dharavi Community Hall, Mumbai",
          note: "Children perform plays, recite poetry and present their year's work. Open to all supporters and donors. Light refreshments provided. RSVP via WhatsApp.",
        },
        {
          time: "20 Sep 2025 · 9:00 am",
          title: "Volunteer Orientation Day",
          place: "Asha Learning Trust Office, Dadar, Mumbai",
          note: "Half-day orientation for new volunteers. Covers our teaching methodology, safeguarding policy and centre assignments. Attendance mandatory before first teaching session.",
        },
        {
          time: "5 Oct 2025 · 11:00 am",
          title: "CSR Partner Roundtable",
          place: "Bombay Chamber of Commerce, Fort, Mumbai",
          note: "Annual meeting with corporate partners and prospective donors. Impact report presentation, site visit to Govandi Digital Lab and Q&A with the leadership team.",
        },
      ],
    },
    {
      type: "team",
      heading: "Our Team",
      members: [
        {
          name: "Dr. Kavitha Menon",
          role: "Founder & Executive Director",
          image: {
            src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop",
            alt: "Dr. Kavitha Menon, founder and executive director",
          },
          bio: "Former IAS officer, 22 years in education policy. Founded Asha in 2014 after a decade working on urban poverty programmes.",
        },
        {
          name: "Suresh Pillai",
          role: "Programme Director",
          image: {
            src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
            alt: "Suresh Pillai, programme director",
          },
          bio: "TISS alumnus. Oversees curriculum design and the 38 learning centres. Previously with Pratham Education Foundation.",
        },
        {
          name: "Nandita Shah",
          role: "Head of Fundraising & Partnerships",
          image: {
            src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop",
            alt: "Nandita Shah, head of fundraising",
          },
          bio: "12 years in non-profit fundraising. Manages CSR partnerships, individual donors and grant applications.",
        },
        {
          name: "Arjun Tiwari",
          role: "Technology & Digital Labs Lead",
          image: {
            src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop",
            alt: "Arjun Tiwari, technology lead",
          },
          bio: "Software engineer turned educator. Designed the digital skills curriculum and manages all 12 computer labs.",
        },
      ],
    },
    {
      type: "testimonials",
      heading: "Voices from the Community",
      items: [
        {
          quote: "My son failed Class 5 twice. After one year at the Dharavi centre he passed Class 6 with 74%. The teachers here actually know his name.",
          author: "Rekha Jadhav",
          location: "Dharavi, Mumbai",
          rating: 5,
        },
        {
          quote: "I volunteer at the Govandi lab every Saturday. Watching a child type their first sentence or write their first line of code — there is nothing like it.",
          author: "Priya Venkatesh",
          location: "Volunteer, Mumbai",
          rating: 5,
        },
        {
          quote: "We have been a CSR partner for three years. The reporting is transparent, the impact is measurable and the team is exceptional. Our employees who volunteer come back changed.",
          author: "Vikram Nair, CSR Head",
          location: "Tata Consultancy Services",
          rating: 5,
        },
      ],
    },
    {
      type: "faq",
      heading: "Frequently Asked Questions",
      items: [
        {
          question: "Is my donation tax-exempt?",
          answer: "Yes. Asha Learning Trust is registered under Section 80G of the Income Tax Act. An 80G certificate is issued within 7 working days of your donation. Foreign donations are accepted under FCRA registration. Write to hello@ashalearning.org for FCRA details.",
        },
        {
          question: "How do you ensure transparency in fund usage?",
          answer: "We publish audited annual accounts on our website. 88% of every rupee goes directly to programmes — salaries of community educators, stationery, computer maintenance and centre rent. 12% covers administration and fundraising. Our accounts are audited by a Big Four firm.",
        },
        {
          question: "How can I volunteer?",
          answer: "Fill in the volunteer form on this page. We need teaching volunteers (evenings, Mon–Fri), digital lab assistants (Saturdays), curriculum designers and fundraising support. All volunteers attend a mandatory half-day orientation before their first session. Minimum commitment: 4 hours per week for 3 months.",
        },
        {
          question: "Can I donate in kind — books, computers, stationery?",
          answer: "Yes. We accept new or lightly used books (Marathi, Hindi, English, Mathematics up to Class 10), refurbished computers (Core i3 or above, Windows 10), stationery and school bags. Contact us on WhatsApp before sending — we will confirm what is currently needed at which centre.",
        },
      ],
    },
    {
      type: "contact",
      heading: "Volunteer with Us",
      address: "Asha Learning Trust, 204 Gokhale Road, Dadar West, Mumbai, Maharashtra 400028",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d72.8410!3d19.0178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAxJzA0LjEiTiA3MsKwNTAnMjcuNiJF!5e0!3m2!1sen!2sin!4v1700000000006",
      subject: "Volunteer application — Asha Learning Trust",
      submitLabel: "Submit Application",
      extraFields: [
        {
          name: "phone",
          label: "Phone number",
          type: "tel",
          required: true,
          placeholder: "+91 98XXX XXXXX",
        },
        {
          name: "role",
          label: "How would you like to help?",
          type: "select",
          required: true,
          options: [
            "Teaching — Literacy / Numeracy",
            "Teaching — Digital Skills",
            "Curriculum Design",
            "Fundraising & Communications",
            "Corporate CSR Partnership",
            "In-kind Donation",
            "Other",
          ],
        },
        {
          name: "availability",
          label: "Availability",
          type: "select",
          required: true,
          options: [
            "Weekday evenings (6–8 pm)",
            "Saturday mornings",
            "Saturday afternoons",
            "Flexible / Remote only",
          ],
        },
        {
          name: "experience",
          label: "Relevant experience or skills",
          type: "textarea",
          required: false,
        },
      ],
    },
  ],
};

export default config;
