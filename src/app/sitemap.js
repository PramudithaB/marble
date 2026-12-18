import { pageMeta } from "@/data/pages";
import { absoluteUrl } from "@/lib/seo";

const priority = { "/": 1, "/services/": 0.9, "/works/": 0.8, "/contact-us/": 0.8, "/about-us/": 0.8 };

export default function sitemap() {
  return Object.values(pageMeta).map((m) => ({
    url: absoluteUrl(m.path),
    changeFrequency: m.path === "/" ? "weekly" : "monthly",
    priority: priority[m.path] ?? 0.7,
    images: m.image ? [absoluteUrl(m.image)] : undefined,
  }));
}
