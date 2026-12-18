import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin, Tag, Wrench } from "lucide-react";
import { projects, categoryLabel } from "@/data/projects";
import { services } from "@/data/services";
import PageHero from "@/components/ui/PageHero";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, projectSchema } from "@/lib/seo";

export default function ProjectDetail({ project, description }) {
  const path = `/${project.slug}/`;
  const { detail } = project;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Works", href: "/works/" },
    { label: project.name, href: path },
  ];
  const blocks = detail.blocks ?? detail.paragraphs.map((p) => ({ p }));
  const others = projects.filter((p) => p.slug !== project.slug && p.detail);
  const more = projects.filter((p) => p.slug !== project.slug && !p.detail && p.featured).slice(0, 3 - others.length + 1);

  const facts = [
    { icon: Wrench, label: "Project Type", value: detail.projectType },
    { icon: Tag, label: "Category", value: categoryLabel(project.category) },
    project.location && { icon: MapPin, label: "Location", value: project.location },
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={projectSchema(project, path, description)} />
      <PageHero eyebrow="Case study" title={detail.heading} image={project.image} crumbs={crumbs}>
        <Reveal delay={0.4} className="mt-12 grid max-w-3xl grid-cols-1 gap-px border border-ivory/15 bg-ivory/15 sm:grid-cols-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-ink/60 p-5 backdrop-blur">
              <p className="eyebrow flex items-center gap-2 text-gold">
                <Icon className="size-3.5" aria-hidden="true" /> {label}
              </p>
              <p className="mt-2 font-display text-xl text-ivory">{value}</p>
            </div>
          ))}
        </Reveal>
      </PageHero>

      <section className="marble-ivory py-24 text-ink sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <article className="lg:col-span-7">
            {detail.subheading && <h2 className="mb-8 text-3xl text-ink sm:text-4xl">{detail.subheading}</h2>}
            {blocks.map((b, i) =>
              b.h ? (
                <Reveal key={i} as="h3" className="mt-12 mb-4 text-3xl text-ink">
                  {b.h}
                </Reveal>
              ) : (
                <Reveal key={i} className={`mb-6 text-[1.0625rem] leading-[1.9] text-stone ${i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-[#8a6d3f]" : ""}`}>
                  <p>{b.p}</p>
                </Reveal>
              )
            )}
            {detail.clientUrl && (
              <a href={detail.clientUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#8a6d3f] hover:text-ink">
                Visit {project.name} <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </article>
          <aside className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-32">
              <Reveal direction="right" className="relative overflow-hidden" style={{ aspectRatio: `${detail.image.width} / ${detail.image.height}` }}>
                <Image src={detail.image.src} alt={detail.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal direction="right" delay={0.1} className="relative aspect-[3/2] overflow-hidden">
                <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal delay={0.15} className="border border-line-light bg-white p-8">
                <p className="eyebrow text-[#8a6d3f]">Services involved</p>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link href={`/${services[0].slug}/`} className="flex items-center justify-between font-display text-xl text-ink hover:text-[#8a6d3f]">
                      {services[0].title} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-ink py-24 sm:py-32">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="More work" title="Related projects" />
            <Link href="/works/" className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold hover:text-gold-light">
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to all works
            </Link>
          </div>
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {[...others, ...more].slice(0, 3).map((p) => (
              <RevealItem key={p.slug}>
                <ProjectCard project={p} tall />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
