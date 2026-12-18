import Image from "next/image";
import { Mail, Phone, Quote } from "lucide-react";
import { about, company } from "@/data/company";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import StatsBand from "@/components/sections/StatsBand";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Partners from "@/components/sections/Partners";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("about");

const crumbs = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
];

export default function AboutPage() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow={`${company.legalName} · Since ${company.founded}`}
        title={about.heading}
        image={company.intro.image}
        crumbs={crumbs}
      />

      {/* Story */}
      <section className="marble-ivory py-24 text-ink sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <p className="eyebrow text-[#8a6d3f]">Our story</p>
              <p className="mt-6 font-display text-3xl leading-snug text-ink sm:text-[2.4rem]">{lead}</p>
              <div className="mt-10 flex items-end gap-6">
                <p className="font-display text-8xl leading-none text-gold-gradient">{company.founded}</p>
                <p className="eyebrow pb-3 text-stone">Founded by<br />{company.founder}</p>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-line-light lg:pl-14">
            {rest.map((p, i) => (
              <Reveal key={i} delay={i * 0.05} className="mb-7 text-[1.0625rem] leading-[1.85] text-stone">
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-ink py-24 sm:py-32">
        <div className="container-luxe grid gap-6 lg:grid-cols-2">
          {[
            { title: "VISION", text: about.vision },
            { title: "MISSION", text: about.mission },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1} className="group relative overflow-hidden border border-line bg-ink-2 p-10 sm:p-14">
              <div className="absolute -top-24 -right-24 size-64 rounded-full bg-gold/10 blur-3xl transition-opacity duration-700 group-hover:opacity-80" aria-hidden="true" />
              <Quote className="size-9 text-gold" strokeWidth={1} aria-hidden="true" />
              <h2 className="eyebrow mt-8 font-sans text-gold">{b.title}</h2>
              <p className="mt-5 font-display text-2xl leading-snug text-ivory sm:text-[1.75rem]">“{b.text}”</p>
            </Reveal>
          ))}
        </div>
      </section>

      <StatsBand />

      {/* Directors */}
      <section className="bg-white py-24 text-ink sm:py-32">
        <div className="container-luxe">
          <SectionHeading tone="light" eyebrow="Leadership" title="Our Directors" />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {about.directors.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.1} className="group grid items-center gap-8 border border-line-light p-8 sm:grid-cols-[12rem_1fr] sm:p-10">
                <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full ring-1 ring-gold/50 ring-offset-8 ring-offset-white">
                  <Image src={d.image} alt={`Portrait of ${d.name}`} fill sizes="192px" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="eyebrow text-[#8a6d3f]">{d.role}</p>
                  <h3 className="mt-2 text-3xl text-ink">{d.name}</h3>
                  <ul className="mt-5 space-y-2 text-sm text-stone">
                    <li>
                      <a href={`tel:${d.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-[#8a6d3f]">
                        <Phone className="size-4 text-gold" aria-hidden="true" /> Contact No: {d.phone}
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${d.email}`} className="inline-flex items-center gap-2 hover:text-[#8a6d3f]">
                        <Mail className="size-4 text-gold" aria-hidden="true" /> E-mail: {d.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Partners />
      <CtaSection />
    </>
  );
}
