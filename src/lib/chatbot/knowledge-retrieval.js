// Retrieval over the verified knowledge base: BM25 keyword scoring with English stemming and a
// Sinhala / Singlish synonym map, so "මාබල් පොලිෂ් කරන්න කීයද?" finds the same chunks as
// "marble polishing price". Only the most relevant chunks are sent to the model, not the whole site.
import { companyKnowledge } from "@/data/chatbot/company-knowledge";
import { servicesKnowledge } from "@/data/chatbot/services-knowledge";
import { projectsKnowledge } from "@/data/chatbot/projects-knowledge";
import { technologyKnowledge } from "@/data/chatbot/technology-knowledge";
import { contactKnowledge } from "@/data/chatbot/contact-knowledge";
import { faqKnowledge } from "@/data/chatbot/faq-knowledge";
import { company, contact } from "@/data/company";
import { services } from "@/data/services";

export const allChunks = [
  ...companyKnowledge,
  ...servicesKnowledge,
  ...projectsKnowledge,
  ...technologyKnowledge,
  ...contactKnowledge,
  ...faqKnowledge,
];

// Always sent (short): identity, contact and service names, so every answer can point people the right way.
export const coreFacts = [
  `${company.legalName} ("${company.name}"), founded ${company.founded} by ${company.founder}, Kelaniya, Sri Lanka.`,
  `Services: ${services.map((s) => s.title).join(", ")}, Marble & Grout Cleaning.`,
  `Phone ${contact.phone} · Email ${contact.email} · Sales ${contact.salesEmail} · Office ${contact.address}.`,
  "Website pages: /services/, /quotation/ (quote form), /contact-us/, /works/ (projects), /about-us/, /gallery/.",
].join("\n");

// Sinhala (prefix match) and romanised Sinhala ("Singlish") → English index terms.
const SINHALA = [
  [["මාබල්", "මාර්බල්", "කිරිගරුඬ"], "marble"],
  [["ග්‍රැනයිට්", "ග්රැනයිට්", "ග්‍රැනයිට"], "granite"],
  [["ටෙරාසෝ", "ටෙරාසො", "ටෙරසෝ"], "terrazzo"],
  [["ලී", "දැව", "ලෑලි", "වුඩ්"], "wood wooden"],
  [["ෆර්නිචර්", "ගෘහ භාණ්ඩ", "බඩු"], "furniture"],
  [["පොලිෂ්", "ඔප", "ඔප දැමීම"], "polish"],
  [["දිලිසීම", "දිලිසෙන", "දීප්තිය", "ෂයින්", "බැබළ"], "shine polish dull"],
  [["පැල්ලම්", "පැල්ලම", "කැළැල්", "ලප", "ස්ටේන්"], "stain"],
  [["සීරීම්", "සීරුම්", "ඉරි", "සීරි"], "scratch"],
  [["පිරිසිදු", "ක්ලීන්", "සෝදන", "අපිරිසිදු", "කුණු", "ඩර්ට්"], "clean cleaning dirt"],
  [["මිල", "ගාන", "ගණන", "කීයද", "කීය", "කොච්චර", "වියදම", "ගාස්තු", "රුපියල්"], "price cost quotation"],
  [["කොටේෂන්", "ඇස්තමේන්තු"], "quotation quote"],
  [["ලිපිනය", "කොහෙද", "කොහේද", "ස්ථානය", "තැන", "ඔෆිස්", "කාර්යාල"], "address location office where"],
  [["දුරකථන", "අමතන්න", "කෝල්", "නම්බර්", "අංකය", "ඊමේල්", "සම්බන්ධ"], "contact phone call email"],
  [["හෝටල්", "හෝටලය"], "hotel"],
  [["ගෙදර", "නිවස", "නිවාස", "ගෙවල්"], "home residential"],
  [["වතුර", "ජල", "වෝටර්ප්‍රූෆ්", "තෙත"], "water waterproof sealer"],
  [["ආරක්ෂා", "සීලර්", "සීල්"], "protection sealer seal"],
  [["ප්‍රතිසංස්කරණ", "අලුත්", "හදාගන්න", "හදන්න", "රීස්ටෝර්", "පරණ", "පැරණි"], "restore restoration old repair"],
  [["හානි", "කැඩුණු", "කැඩිලා", "ඩැමේජ්"], "damaged repair"],
  [["ක්‍රිස්ටල්", "ක්රිස්ටල්"], "crystallize crystallization"],
  [["ව්‍යාපෘති", "ප්‍රොජෙක්ට්", "වැඩ"], "projects works"],
  [["සේවා", "සර්විස්", "සේවාවන්"], "services"],
  [["නොමිලේ", "ෆ්‍රී", "නිදහස්"], "free complimentary sample"],
  [["නඩත්තු", "මේන්ටනන්ස්"], "maintenance"],
  [["ආයතනය", "සමාගම", "කම්පැනි", "ගැන"], "company about"],
  [["ග්‍රවුට්", "ටයිල්", "උළු"], "grout tile"],
];
const SINGLISH = {
  kiyada: "price cost", keeyada: "price cost", ganan: "price cost", gana: "price cost", gaana: "price cost", kochchara: "price cost",
  kohede: "where location", koheda: "where location", thiyenne: "location", hadanna: "repair restore", hadaganna: "repair restore",
  puluwanda: "", karanawada: "", oyala: "", mata: "", ona: "", oney: "", one: "",
  pirisidu: "clean", sodanna: "clean", paranai: "old", parana: "old", aluth: "new restore", wathura: "water waterproof",
  dilisenawa: "shine", dilisuma: "shine", nomilaye: "free complimentary", call: "contact phone", number: "contact phone",
};

const STOP = new Set("a an the is are am be to of in on for and or my me i you your we our us do does can could would should how what which who where when why it its this that with from at by as have has had will just please about any some there their them they he she was were been".split(" "));

const ZWJ = /‍/g;
const stem = (w) => w.replace(/(ization|isation)$/, "ize").replace(/(ies)$/, "y").replace(/(ing|ings|ed|es|s)$/, "").replace(/(ally|ly)$/, "");

export function tokenize(text) {
  const out = [];
  const lower = String(text).toLowerCase().replace(ZWJ, "‍");
  for (const raw of lower.match(/[a-z0-9]+|[඀-෿‍]+/g) ?? []) {
    if (/[඀-෿]/.test(raw)) {
      for (const [keys, en] of SINHALA) if (keys.some((k) => raw.startsWith(k.replace(ZWJ, "‍")))) out.push(...en.split(" "));
      continue;
    }
    if (raw in SINGLISH) { out.push(...SINGLISH[raw].split(" ").filter(Boolean)); continue; }
    if (STOP.has(raw) || raw.length < 2) continue;
    out.push(stem(raw));
  }
  return out;
}

// Build the BM25 index once per server instance.
const docs = allChunks.map((c) => {
  const tokens = [...tokenize(c.title), ...tokenize(c.title), ...tokenize((c.tags ?? []).join(" ")).flatMap((t) => [t, t, t]), ...tokenize(c.text)];
  const tf = new Map();
  for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { chunk: c, tf, len: tokens.length };
});
const avgLen = docs.reduce((n, d) => n + d.len, 0) / docs.length;
const df = new Map();
for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
const idf = (t) => Math.log(1 + (docs.length - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));

function score(queryTokens) {
  const k1 = 1.4, b = 0.75;
  return docs.map((d) => {
    let s = 0;
    for (const [t, w] of queryTokens) {
      const f = d.tf.get(t);
      if (!f) continue;
      s += w * idf(t) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)));
    }
    return { chunk: d.chunk, score: s };
  });
}

/**
 * Retrieve the most relevant chunks for the latest user message, using the previous
 * user turns (down-weighted) so follow-ups like "how long does that take?" keep their topic.
 */
export function retrieve(messages, { limit = 4, minScore = 0.8 } = {}) {
  const userTurns = messages.filter((m) => m.role === "user").map((m) => m.content);
  const weights = new Map();
  userTurns.slice(-3).reverse().forEach((text, i) => {
    const w = [1, 0.45, 0.2][i];
    for (const t of tokenize(text)) weights.set(t, Math.max(weights.get(t) ?? 0, w));
  });
  const ranked = score(weights).filter((r) => r.score >= minScore).sort((a, b) => b.score - a.score);
  return ranked.slice(0, limit);
}

export function formatContext(results) {
  if (!results.length) return "(No specific knowledge matched this question. Use only the core facts; if they don't answer it, say the Marble Doctor team can confirm.)";
  return results
    .map(({ chunk }) => `### ${chunk.title}${chunk.url ? ` (page: ${chunk.url})` : ""}\n${chunk.text}`)
    .join("\n\n");
}
