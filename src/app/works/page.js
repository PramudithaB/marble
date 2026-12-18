import { projects, recentWork } from "@/data/projects";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import WorksGrid from "@/components/projects/WorksGrid";
import Lightbox from "@/components/projects/Lightbox";
import Partners from "@/components/sections/Partners";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/ui/JsonLd";
import { absoluteUrl, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("works");

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works/" },
];

export default function WorksPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Marble Doctor projects",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      ...(p.detail ? { url: absoluteUrl(`/${p.slug}/`) } : {}),
    })),
  };
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={itemList} />
      <PageHero
        eyebrow="Portfolio"
        title="Our Works"
        intro="Maintains Project · First Cut Project"
        image={{ src: "/images/hero/works-banner.png", alt: "Restored marble interior" }}
        crumbs={crumbs}
      />
      <section className="bg-ink py-24 sm:py-32">
        <div className="container-luxe">
          <WorksGrid projects={projects} />
        </div>
      </section>
      <section className="border-t border-line bg-ink-2 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="On site" title="Recent work" />
          <div className="mt-14">
            <Lightbox images={recentWork} className="grid grid-cols-2 gap-4 lg:grid-cols-4" layout="square" />
          </div>
        </div>
      </section>
      <BeforeAfterSection />
      <Partners />
      <CtaSection />
    </>
  );
}
