// Regenerates docs/SEO_MIGRATION.md tables and docs/redirect-map.csv from the live config.
// Usage: node scripts/gen-seo-docs.mjs
import fs from "node:fs";
import config from "../next.config.mjs";

const pagesSrc = fs.readFileSync("src/data/pages.js", "utf8");
const pageMeta = (await import("data:text/javascript," + encodeURIComponent(pagesSrc))).pageMeta;
const redirects = await config.redirects();

const csv = ["source,destination,status", ...redirects.map((r) => `${r.source},${r.destination},${r.statusCode ?? (r.permanent ? 308 : 307)}`)];
fs.writeFileSync("docs/redirect-map.csv", csv.join("\n") + "\n");

const esc = (s) => s.replace(/\|/g, "\\|");
const rows = Object.values(pageMeta).map((m) => `| \`${m.path}\` | \`${m.path}\` (unchanged) | ${esc(m.title)} |`);
const redirectRows = redirects.filter((r) => !r.source.startsWith("/wp-content")).map((r) => `| \`${r.source}\` | \`${r.destination}\` | ${r.statusCode ?? (r.permanent ? 308 : 307)} |`);
const uploads = redirects.filter((r) => r.source.startsWith("/wp-content")).length;

const tpl = fs.readFileSync("scripts/SEO_MIGRATION.template.md", "utf8");
fs.writeFileSync(
  "docs/SEO_MIGRATION.md",
  tpl.replace("{{PAGES}}", rows.join("\n")).replace("{{REDIRECTS}}", redirectRows.join("\n")).replace(/{{UPLOADS}}/g, String(uploads)),
);
console.log(`pages=${rows.length} redirects=${redirects.length} uploads=${uploads}`);
