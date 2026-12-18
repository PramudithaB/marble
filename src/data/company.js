// Source: https://marbleservices.lk/ (header, footer, About Us, Contact Us, Rank Math schema)
// Wording preserved from the original site. Do not edit facts here without client confirmation.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://marbleservices.lk").replace(/\/$/, "");

export const company = {
  name: "Marble Doctor",
  legalName: "MARBLE DOCTOR (PVT) LTD",
  brandMark: "MARBLEDOCTOR®",
  schemaName: "Marble Doctor Service",
  tagline: "Better Floor Better Future",
  founded: "1996",
  founder: "Mr. Pradeep Senanayake",
  logo: {
    light: "/images/logo/marble-doctor-logo-light.png",
    dark: "/images/logo/marble-doctor-logo-dark.jpg",
    icon: "/images/logo/marble-doctor-icon.png",
    og: "/images/logo/marble-doctor-og.png",
  },
  // Homepage intro (original H2 + paragraphs)
  intro: {
    heading: "We are the most awarded marble service provider in Sri Lanka",
    paragraphs: [
      "While we have become the market leader in marble restoration, MARBLE DOCTOR (PVT) LTD is committed to assisting our customers and clients care for and maintain their stone, tile and grout surfaces.",
      "MARBLE DOCTOR (PVT) LTD has developed full lines of marble, granite, tile & grout cleaners to help keep these beautiful surfaces clean and beautiful year round.",
    ],
    image: {
      src: "/images/about/marble-doctor-floor-polishing.jpg",
      alt: "Marble Doctor technician polishing a marble floor",
      width: 680,
      height: 453,
    },
  },
  // Homepage counters (values from the original Elementor counter widgets)
  stats: [
    { label: "Industrial Projects", value: 200, suffix: "+" },
    { label: "Home Base Projects", value: 2000, suffix: "+" },
    { label: "Year Of Experience", value: 30, suffix: "+" },
    { label: "Our Staff", value: 40, suffix: "+" },
  ],
};

export const contact = {
  phone: "+94 77 646 0508",
  phoneHref: "tel:+94776460508",
  email: "info@marbleservices.lk",
  salesEmail: "sales@marbleservices.lk",
  address: "Kelaniya, Kandy – Colombo Rd, 11600",
  addressLabel: "Our Office",
  hours: "Open 24 Hours 7 Days",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Marble+Doctor+Kelaniya+Kandy+Colombo+Rd+11600",
  customerService: {
    heading: "Customer service",
    text: "Give us a call or send us an email whenever you like.",
  },
};

export const social = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100066737544923" },
  { name: "Instagram", href: "https://www.instagram.com/marbledoctorsl/" },
  { name: "Linkedin", href: "https://lk.linkedin.com/in/marble-doctor-5740b8134" },
  { name: "Youtube", href: "https://youtube.com/@marbledoctorpvtltd" },
];

export const about = {
  heading: "About Marble Doctor",
  paragraphs: [
    "Founded in 1996 by Mr. Pradeep Senanayake, MARBLEDOCTOR® (PVT) LTD emerged as a visionary endeavor dedicated to providing exceptional marble restoration services. With a steadfast commitment to growth, quality, and service excellence, MARBLEDOCTOR® has risen to become the unrivaled market leader in marble restoration.",
    "Under the guidance of Mr. Senanayake, MARBLEDOCTOR® has continuously expanded its product and service portfolio, catering to a diverse range of clients, including high-profile individuals and organizations. The company’s remarkable success and unparalleled expertise have propelled it to undertake more marble polishing projects than any other competitor in the industry.",
    "MARBLEDOCTOR® specializes in the meticulous care and maintenance of various stone, tile, and grout surfaces. Whether it’s granite, terrazzo, limestone, travertine, or tile floors, the company offers comprehensive restoration services that breathe new life into any space. With a focus on excellence, MARBLEDOCTOR® utilizes advanced chemicals, cutting-edge technology, and best practices sourced from renowned marble-working countries such as Germany and Italy.",
    "Central to MARBLEDOCTOR®’s achievements is its team of highly skilled and experienced professionals. Their expertise, combined with the company’s top-of-the-line products and techniques, ensures impeccable results and utmost customer satisfaction. MARBLEDOCTOR® takes pride in its ability to deliver superior outcomes that surpass expectations.",
    "As a testament to their confidence in their products and service quality, MARBLEDOCTOR® invites first-time clients to experience their capabilities through a complimentary sample cleaning. This offer allows potential customers to witness firsthand the transformative effects of MARBLEDOCTOR®’s restoration expertise.",
    "With an unwavering commitment to excellence, MARBLEDOCTOR® continues to shine as the premier choice for marble restoration and maintenance in the industry. As the company looks to the future, it remains dedicated to upholding its reputation as a trusted partner for clients seeking unparalleled craftsmanship, exceptional results, and an unwavering commitment to their satisfaction.",
  ],
  vision:
    "Our vision is to establish unrivaled leadership in the Asian market for residential and commercial marble restoration. We strive to become the indisputable choice in the marble and stone industry, renowned for delivering exceptional, efficient, and superior natural and engineered restoration, polishing, repair, sealing, and cleaning services.",
  mission:
    "Our mission is to deliver unparalleled technical expertise in marble and stone restoration services, setting the benchmark for excellence in the industry. We are committed to providing a seamless and satisfying customer experience, from the moment of booking to the completion of the job. We value each and every MARBLEDOCTOR® customer and their property, demonstrating our utmost respect.",
  directors: [
    {
      name: "Mr. Pradeep Senanayake",
      role: "Director",
      phone: "+94 77 646 0508",
      email: "pradeep@marbleservices.lk",
      image: "/images/team/pradeep-senanayake.jpeg",
    },
    {
      name: "Mr. Theekshana Senanayake",
      role: "Director",
      phone: "+94 77 646 0508",
      email: "theekshana@marbleservices.lk",
      image: "/images/team/theekshana-senanayake.jpeg",
    },
  ],
};

// "OUR PARTNERS" logo strip on the original homepage
export const partners = [
  { name: "Hayleys", src: "/images/partners/hayleys.png", width: 505, height: 197 },
  { name: "Dialog", src: "/images/partners/dialog.png", width: 1600, height: 960 },
  { name: "The Kingsbury Colombo", src: "/images/partners/kingsbury.png", width: 700, height: 466 },
  { name: "Thilakawardhana Textiles", src: "/images/partners/thilakawardhana-textiles.png", width: 300, height: 300 },
  { name: "Marriott Resort Weligama Bay", src: "/images/partners/marriott-weligama-bay.jpg", width: 300, height: 131 },
  { name: "Fairway Colombo", src: "/images/partners/fairway-colombo.png", width: 305, height: 197 },
  { name: "Marino Mall", src: "/images/partners/marino-mall.png", width: 505, height: 197 },
];

// Original footer copy
export const footer = {
  securedHeading: "SECURED BY",
  securedText: "We care about you and the safety of your details!",
  copyright: "Marble Doctor",
};
