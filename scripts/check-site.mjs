// Crawls a running build and checks: status codes, <title>, meta description, canonical,
// single <h1>, JSON-LD validity, internal links, images, original-URL redirects.
// Usage: node scripts/check-site.mjs http://localhost:3000
const BASE = process.argv[2] ?? "http://localhost:3000";

const originalUrls = [
  "/", "/about-us/", "/contact-us/", "/works/", "/services/", "/my-account/", "/marino-beach-hotel/",
  "/marble-granite-service/", "/kingsbury-hotel/", "/amaya-hills-kandy/", "/wooden-flooring-and-furniture-services/",
  "/terrazzo-floor-repair/", "/quotation/", "/protection-sealer/", "/privacy-policy/", "/our-technology/", "/gallery/", "/blog/",
];
const oldImages = [
  "/wp-content/uploads/2023/04/kingsbury-min-1024x682.jpg",
  "/wp-content/uploads/2023/03/1tdct-min.jpg",
  "/wp-content/uploads/2024/10/Untitled-design-32-1024x682.png",
];

let failures = 0;
const fail = (m) => { failures++; console.log("✗", m); };
const seen = new Set();
const queue = [...originalUrls];
const images = new Set();

async function get(path, redirect = "follow") {
  return fetch(new URL(path, BASE), { redirect });
}

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await get(path);
  const finalPath = new URL(res.url).pathname;
  if (res.status !== 200) { fail(`${path} → ${res.status}`); continue; }
  const html = await res.text();
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => m[1]);
  for (const j of ld) { try { JSON.parse(j); } catch { fail(`${path}: invalid JSON-LD`); } }
  if (!title) fail(`${path}: missing <title>`);
  if (!desc) fail(`${path}: missing meta description`);
  if (!canonical && finalPath !== "/_not-found") fail(`${path}: missing canonical`);
  if (h1 !== 1) fail(`${path}: ${h1} <h1> elements`);
  console.log(`✓ ${path}${finalPath !== path ? ` → ${finalPath}` : ""}  [${title}] ld:${ld.length}`);
  if (/href="\/(our-)?technology\//.test(html)) fail(`${path}: links to the removed Technology page`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1];
    if (href.startsWith("/_next") || /\.(png|jpe?g|webp|ico|xml|txt|webmanifest|css|js)$/.test(href)) continue;
    if (!seen.has(href)) queue.push(href);
  }
  for (const m of html.matchAll(/url=(%2Fimages%2F[^&"]+)/g)) images.add(decodeURIComponent(m[1]));
}

for (const img of images) {
  const r = await get(img);
  if (r.status !== 200) fail(`image ${img} → ${r.status}`);
}
console.log(`\nChecked ${seen.size} pages, ${images.size} images.`);

for (const p of ["/blog/", "/my-account/", "/our-technology/", "/technology/", ...oldImages]) {
  const r = await get(p, "manual");
  const loc = r.headers.get("location");
  if (![301, 308].includes(r.status)) fail(`redirect ${p} → ${r.status}`);
  else {
    const t = await get(loc);
    console.log(`↪ ${p} ${r.status} → ${loc} (${t.status})`);
    if (t.status !== 200) fail(`redirect target ${loc} → ${t.status}`);
  }
}
const nf = await get("/this-page-does-not-exist/");
if (nf.status !== 404) fail(`404 page returned ${nf.status}`); else console.log("✓ 404 page returns 404");
for (const p of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest"]) {
  const r = await get(p);
  if (r.status !== 200) fail(`${p} → ${r.status}`); else console.log(`✓ ${p}`);
}

console.log(failures ? `\n${failures} problem(s) found` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
