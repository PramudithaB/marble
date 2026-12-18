import { beforeAfterPairs, projects, recentWork } from "@/data/projects";
import { services } from "@/data/services";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import BeforeAfterSlider from "@/components/before-after/BeforeAfterSlider";
import Lightbox from "@/components/projects/Lightbox";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("gallery");

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery/" },
];

// All images are original marbleservices.lk uploads.
const projectImages = projects.map((p) => ({ ...p.image, caption: p.name }));
const serviceImages = services.flatMap((s) => [s.card, ...(s.gallery ?? [])]).filter((img, i, arr) => arr.findIndex((x) => x.src === img.src) === i);

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Gallery" title="Gallery" image={{ src: "/images/before-after/after.png", alt: "Polished marble lobby floor" }} crumbs={crumbs} />

      <section id="before-after" className="marble-ivory scroll-mt-24 py-24 text-ink sm:py-32">
        <div className="container-luxe">
          <SectionHeading tone="light" eyebrow="Before & After" title="Before & After" intro="Drag the handle to compare the same floor before and after restoration." />
          <div className="mt-14 space-y-16">
            {beforeAfterPairs.map((pair, i) => (
              <Reveal key={pair.id}>
                <BeforeAfterSlider pair={pair} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="On site" title="Recent work" />
          <div className="mt-14">
            <Lightbox images={recentWork} layout="square" />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink-2 py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Projects" title="Our Projects" />
          <div className="mt-14">
            <Lightbox
              images={projectImages}
              className="grid grid-cols-2 gap-4 lg:grid-cols-3"
              layout="mosaic"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Services" title="Surfaces we care for" />
          <div className="mt-14">
            <Lightbox images={serviceImages} className="grid grid-cols-2 gap-4 lg:grid-cols-4" />
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
