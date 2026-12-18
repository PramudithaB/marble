import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import PageHero from "@/components/ui/PageHero";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SplitHeading from "@/components/ui/SplitHeading";
import ServiceCard from "./ServiceCard";
import ProjectCard from "@/components/projects/ProjectCard";
import CtaSection from "./CtaSection";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";

export default function ServiceDetail({ service }) {
  const path = `/${service.slug}/`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: service.title, href: path },
  ];
  const others = services.filter((s) => s.slug !== service.slug);
  // The three published case studies all describe marble & granite work.
  const related = projects.filter((p) => p.detail).slice(0, 3);
  const intro = service.overview?.paragraphs?.[0] ?? service.summary;

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(service, path)} />
      <PageHero eyebrow="Our Services" title={service.title} intro={intro} image={service.hero} crumbs={crumbs} />

      {/* Overview copy (original /services/ text) */}
      {service.overview && (
        <section className="marble-ivory py-24 text-ink sm:py-32">
          <div className="container-luxe grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal direction="left" className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={(service.overview.image ?? service.card).src}
                  alt={(service.overview.image ?? service.card).alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#8a6d3f]">Overview</p>
              <SplitHeading text={service.overview.heading} className="mt-4 text-4xl leading-tight text-ink sm:text-5xl" />
              {service.overview.list ? (
                <ul className="mt-8 space-y-6">
                  {service.overview.paragraphs.map((p, i) => (
                    <Reveal as="li" key={i} delay={i * 0.08} className="flex gap-4 text-[1.0625rem] leading-[1.85] text-stone">
                      <Check className="mt-1.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                      <span>{p}</span>
                    </Reveal>
                  ))}
                </ul>
              ) : (
                service.overview.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={i * 0.08} className="mt-6 text-[1.0625rem] leading-[1.85] text-stone">
                    <p>{p}</p>
                  </Reveal>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* Sub-services (original detail page sections) */}
      {service.sections.length > 0 && (
        <section className="bg-ink py-24 sm:py-32">
          <div className="container-luxe">
            {service.sections.length > 1 && (
              <nav aria-label="On this page" className="mb-20 flex flex-wrap gap-3">
                {service.sections.map((sec, i) => (
                  <a
                    key={sec.title}
                    href={`#${sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="border border-line px-5 py-3 text-[0.7rem] uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                  >
                    <span className="mr-2 text-gold">{String(i + 1).padStart(2, "0")}</span>
                    {sec.title}
                  </a>
                ))}
              </nav>
            )}
            <div className="space-y-28 sm:space-y-36">
              {service.sections.map((sec, i) => {
                const flip = i % 2 === 1;
                return (
                  <article
                    key={sec.title}
                    id={sec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                    className="grid scroll-mt-32 items-start gap-12 lg:grid-cols-12 lg:gap-16"
                  >
                    <Reveal direction={flip ? "right" : "left"} className={`lg:sticky lg:top-32 lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                      <div className="relative overflow-hidden" style={{ aspectRatio: `${sec.image.width} / ${sec.image.height}` }}>
                        <Image src={sec.image.src} alt={sec.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                      </div>
                    </Reveal>
                    <div className="lg:col-span-6">
                      <p className="font-display text-6xl leading-none text-gold/30">{String(i + 1).padStart(2, "0")}</p>
                      <SplitHeading text={sec.title} className="mt-3 text-4xl leading-tight text-ivory sm:text-5xl" />
                      <div className="hairline mt-8 w-24 opacity-70" aria-hidden="true" />
                      {sec.paragraphs.map((p, j) => (
                        <Reveal key={j} delay={j * 0.05} className="mt-6 text-[1.0625rem] leading-[1.85] text-ivory/70">
                          <p>{p}</p>
                        </Reveal>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Original photography for this service */}
      {service.gallery?.length > 0 && (
        <section aria-label={`${service.title} gallery`} className="bg-ink-2 py-20 sm:py-28">
          <RevealGroup className="container-luxe grid auto-rows-[14rem] grid-cols-2 gap-4 sm:auto-rows-[18rem] lg:grid-cols-4">
            {service.gallery.map((img, i) => (
              <RevealItem
                key={img.src}
                className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""} ${service.gallery.length === 1 ? "col-span-2 lg:col-span-4" : ""}`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-luxe)] hover:scale-105" />
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}

      {/* Related projects */}
      <section className="bg-ink py-24 sm:py-32">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Case studies" title={service.slug === "marble-granite-service" ? "Related projects" : "Recent case studies"} />
            <Link href="/works/" className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold hover:text-gold-light">
              All works <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {related.map((p) => (
              <RevealItem key={p.slug}>
                <ProjectCard project={p} tall />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Other services */}
      <section className="border-t border-line bg-ink py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Explore" title="Other services" />
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
            {others.map((s) => (
              <RevealItem key={s.slug} className="h-full">
                <ServiceCard service={s} index={services.indexOf(s)} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaSection title={`Enquire about ${service.shortTitle ?? service.title}`} />
    </>
  );
}
