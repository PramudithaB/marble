import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services, groutCleaning } from "@/data/services";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, buildMetadata, serviceSchema } from "@/lib/seo";

export const metadata = buildMetadata("services");

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
];

function ServiceBlock({ index, id, heading, paragraphs, list, image, href, dark }) {
  const flip = index % 2 === 1;
  return (
    <section id={id} className={`scroll-mt-24 py-24 sm:py-32 ${dark ? "bg-ink text-ivory" : "marble-ivory text-ink"}`}>
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal direction={flip ? "right" : "left"} className={`relative lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <div className="relative overflow-hidden" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <span className={`absolute -top-6 font-display text-[7rem] leading-none ${flip ? "-right-2" : "-left-2"} ${dark ? "text-ivory/10" : "text-ink/10"}`} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Reveal>
        <div className="lg:col-span-6">
          <SplitHeading text={heading} className={`text-4xl leading-tight sm:text-5xl ${dark ? "text-ivory" : "text-ink"}`} />
          <div className="hairline mt-8 w-24 opacity-70" aria-hidden="true" />
          {list ? (
            <ul className="mt-8 space-y-5">
              {paragraphs.map((p, i) => (
                <Reveal as="li" key={i} delay={i * 0.06} className={`flex gap-4 text-[1.0625rem] leading-[1.85] ${dark ? "text-ivory/70" : "text-stone"}`}>
                  <Check className="mt-1.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{p}</span>
                </Reveal>
              ))}
            </ul>
          ) : (
            paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06} className={`mt-6 text-[1.0625rem] leading-[1.85] ${dark ? "text-ivory/70" : "text-stone"}`}>
                <p>{p}</p>
              </Reveal>
            ))
          )}
          {href && (
            <Reveal delay={0.2} className="mt-10">
              <Link
                href={href}
                className={`group inline-flex items-center gap-3 border px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 hover:border-gold ${
                  dark ? "border-ivory/25 text-ivory hover:text-gold" : "border-ink/25 text-ink hover:text-[#8a6d3f]"
                }`}
              >
                See More <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const blocks = [
    ...services.map((s) => ({
      id: s.slug,
      heading: s.overview?.heading ?? s.title,
      paragraphs: s.overview?.paragraphs ?? [s.summary],
      list: s.overview?.list,
      image: s.overview?.image ?? s.card,
      href: `/${s.slug}/`,
    })),
    { id: groutCleaning.id, heading: groutCleaning.heading, paragraphs: groutCleaning.paragraphs, list: true, image: groutCleaning.image },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {services.map((s) => (
        <JsonLd key={s.slug} data={serviceSchema(s, `/${s.slug}/`)} />
      ))}
      <PageHero eyebrow="What we do" title="Services" image={{ src: "/images/services/granite.jpg", alt: "Granite surface" }} crumbs={crumbs}>
        <Reveal delay={0.4} className="mt-12 flex flex-wrap gap-3">
          {blocks.map((b) => (
            <a key={b.id} href={`#${b.id}`} className="border border-ivory/20 bg-ink/30 px-5 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-ivory/85 backdrop-blur transition-colors hover:border-gold hover:text-gold">
              {b.heading}
            </a>
          ))}
        </Reveal>
      </PageHero>
      {blocks.map((b, i) => (
        <ServiceBlock key={b.id} index={i} dark={i % 2 === 1} {...b} />
      ))}
      <BeforeAfterSection />
      <CtaSection />
    </>
  );
}
