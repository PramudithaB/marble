import { services } from "./services";

// Original header menu: Home, About Us, Works, Services, Our Technology, Contact Us.
// "Our Technology" was removed at the client's request; /our-technology/ 301-redirects to /services/.
// ("Dubai" pointed to "#" and is not migrated — see CONTENT_AUDIT.md.)
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  {
    label: "Services",
    href: "/services/",
    children: services.map((s) => ({ label: s.title, href: `/${s.slug}/`, summary: s.summary, image: s.card })),
  },
  { label: "Works", href: "/works/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "/contact-us/" },
];

// Original footer columns
export const footerNav = {
  quickLinks: {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us/" },
      { label: "Services", href: "/services/" },
      { label: "Our Works", href: "/works/" },
    ],
  },
  usefulLinks: {
    title: "Useful links",
    links: [
      { label: "Gallery", href: "/gallery/" },
      { label: "Contact Us", href: "/contact-us/" },
      { label: "Before & After", href: "/gallery/#before-after" },
      { label: "Quotation", href: "/quotation/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
    ],
  },
};
