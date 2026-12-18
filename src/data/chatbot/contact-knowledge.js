// Verified contact knowledge for the AI assistant, built from src/data/company.js.
import { contact, social } from "@/data/company";

export const contactKnowledge = [
  {
    id: "contact",
    title: "Contact details, location and opening hours",
    url: "/contact-us/",
    tags: ["contact", "call", "phone", "number", "telephone", "mobile", "email", "mail", "address", "location", "where", "office", "located", "kelaniya", "map", "hours", "open", "time", "reach", "whatsapp", "visit"],
    text: [
      `Phone: ${contact.phone}`,
      `Email: ${contact.email} (sales: ${contact.salesEmail})`,
      `Office address: ${contact.address} (Kelaniya, Sri Lanka)`,
      `Opening hours published on the website: "${contact.hours}". (An older listing said 09:00–17:00, so suggest calling ahead before visiting.)`,
      `Google Maps: ${contact.mapHref}`,
      `Customer service: "${contact.customerService.text}"`,
      `Social media: ${social.map((s) => `${s.name} ${s.href}`).join(", ")}`,
      "No WhatsApp number is published.",
    ].join("\n"),
  },
  {
    id: "quotation",
    title: "How to request a quotation",
    url: "/quotation/",
    tags: ["quote", "quotation", "estimate", "price", "cost", "rate", "charge", "how much", "budget", "inspection", "visit", "book", "booking", "request"],
    text: [
      "Quotations are prepared by the Marble Doctor team. Ways to request one:",
      "1) The quotation form on the website at /quotation/ (fields: name, email, phone, service, message).",
      `2) Call ${contact.phone} or email ${contact.email} / ${contact.salesEmail}.`,
      "3) Leave your details in this chat so the team can follow up.",
      "Useful details for a quote: type of floor/surface, approximate area in square feet, property location, and the problem (dull, scratched, stained, damaged…).",
      "First-time clients can ask about the complimentary sample cleaning.",
    ].join("\n"),
  },
];
