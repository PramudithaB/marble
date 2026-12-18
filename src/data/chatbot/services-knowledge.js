// Verified service knowledge for the AI assistant, built from src/data/services.js.
import { groutCleaning, heroSlides, quotationServiceOptions, services } from "@/data/services";

const url = (slug) => `/${slug}/`;
const title = (s) => s.title;

// Known copy errors on the original site are excluded (see docs/CONTENT_AUDIT.md):
// the terrazzo "Installation" section ends with two paragraphs about marble tiles.
const cleanParagraphs = (service, section) =>
  service.slug === "terrazzo-floor-repair" && section.title === "Installation"
    ? section.paragraphs.filter((p) => !p.includes("marble tiles or slabs"))
    : section.paragraphs;

const serviceTags = {
  "marble-granite-service": ["marble", "granite", "polish", "polishing", "shine", "dull", "scratch", "stain", "restore", "restoration", "crystallize", "crystallization", "fungus", "levelling", "grinding", "cut"],
  "terrazzo-floor-repair": ["terrazzo", "repair", "patch", "damaged", "restore", "restoration", "polish", "grinding", "cut"],
  "wooden-flooring-and-furniture-services": ["wood", "wooden", "timber", "floor", "furniture", "polish", "waterproof", "water proofing", "cleaning", "restore"],
  "protection-sealer": ["sealer", "seal", "sealing", "protection", "protect", "water", "waterproof", "acid", "kitchen", "pool", "stain"],
};

const overviewChunks = services.map((s) => ({
  id: `service-${s.slug}`,
  title: `Service: ${title(s)}`,
  url: url(s.slug),
  tags: serviceTags[s.slug] ?? [],
  text: [s.overview?.heading, ...(s.overview?.paragraphs ?? [s.summary])].filter(Boolean).join("\n"),
}));

const sectionChunks = services.flatMap((s) =>
  s.sections.map((sec) => ({
    id: `service-${s.slug}-${sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    title: `${title(s)} — ${sec.title}`,
    url: url(s.slug),
    tags: [...(serviceTags[s.slug] ?? []), ...sec.title.toLowerCase().split(/\W+/)],
    text: cleanParagraphs(s, sec).join("\n"),
  })),
);

export const servicesKnowledge = [
  {
    id: "services-list",
    title: "Full list of Marble Doctor services",
    url: "/services/",
    tags: ["services", "service", "what", "offer", "provide", "do", "list", "commercial", "residential", "home", "hotel"],
    text: [
      `Main services (website menu): ${services.map(title).join(", ")}; plus Marble & Grout Cleaning.`,
      `Service lines shown on the homepage: ${heroSlides.map((h) => h.title.toLowerCase()).join("; ")}.`,
      "Marble & granite work named on the website: polishing, cut and polish, re-polishing, crystallizing, levelling, stain removal, fungus removal, restoration of scratched, damaged and dull floors, maintenance and marble installation.",
      "Terrazzo work: patching and repairing damaged terrazzo, cut and polishing, maintenance, installation support.",
      "Wood: cutting and polishing of wooden floors and furniture, water proofing of wooden floors, wood floor cleaning.",
      "Protection: acid-resistant coatings (e.g. kitchens) and water sealer protection.",
      "Cleaning: tile and grout cleaning, regrouting, stone and tile cleaning.",
      "Surfaces handled (About Us): marble, granite, terrazzo, limestone, travertine, tile.",
      "Clients include homes (2000+ home base projects) and commercial/industrial sites such as hotels and offices (200+ industrial projects).",
      `Options in the website's quotation form: ${quotationServiceOptions.join(", ")}.`,
    ].join("\n"),
  },
  ...overviewChunks,
  ...sectionChunks,
  {
    id: "service-grout-cleaning",
    title: `Service: ${groutCleaning.heading}`,
    url: `/services/#${groutCleaning.id}`,
    tags: ["clean", "cleaning", "grout", "tile", "dirt", "stain", "stubborn", "regrouting", "deep clean", "old", "professional"],
    text: groutCleaning.paragraphs.join("\n"),
  },
];
