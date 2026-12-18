// Verified company knowledge for the AI assistant.
// Built from src/data/company.js (the same source the website renders) so the two never drift apart.
import { about, company, partners } from "@/data/company";

const stats = company.stats.map((s) => `${s.value}${s.suffix} ${s.label}`).join(", ");
const offer = about.paragraphs.find((p) => p.includes("complimentary sample cleaning"));
const history = about.paragraphs.filter((p) => p !== offer);

export const companyKnowledge = [
  {
    id: "company-overview",
    title: "About Marble Doctor (company overview)",
    url: "/about-us/",
    tags: ["company", "about", "who", "marble doctor", "history", "founded", "experience", "award", "leader", "staff"],
    text: [
      `${company.legalName} (brand: ${company.brandMark}, "${company.name}"). Tagline: "${company.tagline}".`,
      `Founded in ${company.founded} by ${company.founder}.`,
      `Website headline: "${company.intro.heading}".`,
      ...company.intro.paragraphs,
      `Figures published on the website: ${stats}.`,
    ].join("\n"),
  },
  {
    id: "company-history",
    title: "Company history, expertise and surfaces handled",
    url: "/about-us/",
    tags: ["history", "founder", "pradeep", "expertise", "germany", "italy", "limestone", "travertine", "tile", "surfaces", "chemicals", "team"],
    text: history.join("\n"),
  },
  {
    id: "offer-sample-cleaning",
    title: "Complimentary sample cleaning offer (first-time clients)",
    url: "/quotation/",
    tags: ["free", "complimentary", "sample", "trial", "offer", "demo", "first time", "discount"],
    text: `${offer}\nThis is the only offer published on the website. No discounts or other promotions are published.`,
  },
  {
    id: "vision-mission",
    title: "Vision and mission",
    url: "/about-us/",
    tags: ["vision", "mission", "goal", "values"],
    text: `Vision: ${about.vision}\nMission: ${about.mission}`,
  },
  {
    id: "directors",
    title: "Directors and leadership",
    url: "/about-us/",
    tags: ["director", "directors", "owner", "founder", "pradeep", "theekshana", "senanayake", "management", "ceo"],
    text: about.directors.map((d) => `${d.name} (${d.role}) — phone ${d.phone}, email ${d.email}`).join("\n"),
  },
  {
    id: "partners",
    title: "Partners and clients shown on the website",
    url: "/works/",
    tags: ["partners", "clients", "customers", "hayleys", "dialog", "kingsbury", "marriott", "fairway", "marino", "thilakawardhana"],
    text: `The website's "Our Partners" section lists: ${partners.map((p) => p.name).join(", ")}.`,
  },
];
