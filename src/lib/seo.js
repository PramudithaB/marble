import { SITE_URL, company, contact, social } from "@/data/company";
import { pageMeta } from "@/data/pages";

/** Tidies original Rank Math descriptions that were cut off with runs of dots. */
function tidy(description) {
  return description.replace(/\s*\.{3,}$/, "…");
}

export function buildMetadata(key, overrides = {}) {
  const meta = pageMeta[key];
  const title = overrides.title ?? meta.title;
  const description = tidy(overrides.description ?? meta.description);
  const image = overrides.image ?? meta.image;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: meta.path },
    openGraph: {
      title,
      description,
      url: meta.path,
      siteName: company.schemaName,
      locale: "en_US",
      type: key === "home" ? "website" : "article",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString();

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: company.schemaName,
    alternateName: [company.name, company.legalName],
    legalName: company.legalName,
    slogan: company.tagline,
    url: SITE_URL,
    logo: absoluteUrl(company.logo.icon),
    image: absoluteUrl(company.logo.og),
    foundingDate: company.founded,
    founder: { "@type": "Person", name: "Pradeep Senanayake" },
    telephone: contact.phone,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kandy – Colombo Rd",
      addressLocality: "Kelaniya",
      postalCode: "11600",
      addressCountry: "LK",
    },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    sameAs: social.map((s) => s.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: company.schemaName,
    alternateName: company.name,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function serviceSchema(service, path) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.overview?.paragraphs?.[0] ?? service.summary,
    url: absoluteUrl(path),
    image: absoluteUrl(service.card.src),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
  };
}

export function projectSchema(project, path, description) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.detail.heading,
    about: project.name,
    description,
    image: absoluteUrl(project.detail.image.src),
    url: absoluteUrl(path),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: absoluteUrl(path),
  };
}
