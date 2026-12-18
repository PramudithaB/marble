// Verified project knowledge for the AI assistant, built from src/data/projects.js.
import { categoryLabel, projects, projectsWithDetail } from "@/data/projects";

const flatten = (detail) =>
  detail.paragraphs ?? detail.blocks.map((b) => (b.h ? `${b.h}:` : b.p));

export const projectsKnowledge = [
  {
    id: "projects-list",
    title: "Project portfolio (Works page)",
    url: "/works/",
    tags: ["projects", "project", "portfolio", "works", "clients", "hotel", "hotels", "commercial", "office", "experience", "done", "large", "examples"],
    text: [
      "Projects listed on the website (name — location — category):",
      ...projects.map((p) => `${p.name}${p.location ? ` — ${p.location}` : ""} — ${categoryLabel(p.category)}`),
      '"Maintains Project" = ongoing maintenance work; "First Cut Project" = initial cut and polish work.',
      "No further project details are published beyond the three case studies (Kingsbury Hotel, Marino Beach Hotel, Amaya Hills Kandy).",
    ].join("\n"),
  },
  ...projectsWithDetail.map((p) => ({
    id: `project-${p.slug}`,
    title: `Case study: ${p.name}${p.location ? `, ${p.location}` : ""}`,
    url: `/${p.slug}/`,
    tags: [p.name.toLowerCase(), ...p.name.toLowerCase().split(/\s+/), "hotel", "case study", "project", "maintenance", p.detail.projectType.toLowerCase()],
    text: [`Project type: ${p.detail.projectType}.`, ...flatten(p.detail)].join("\n"),
  })),
];
