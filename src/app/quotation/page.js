import { CheckCircle2, Phone } from "lucide-react";
import { about, contact } from "@/data/company";
import { services } from "@/data/services";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import EnquiryForm from "@/components/forms/EnquiryForm";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("quotation");

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Quotation", href: "/quotation/" },
];

export default function QuotationPage() {
  // "complimentary sample cleaning" — quoted from the original About Us page
  const offer = about.paragraphs.find((p) => p.includes("complimentary sample cleaning"));
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Get your free quote" title="Quotation" image={{ src: "/images/services/marble-cut-and-polish.jpeg", alt: "Marble cut and polishing" }} crumbs={crumbs} />
      <section className="marble-dark py-24 sm:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold">Services</p>
              <ul className="mt-6 space-y-4">
                {services.map((s) => (
                  <li key={s.slug} className="flex items-center gap-3 font-display text-2xl text-ivory">
                    <CheckCircle2 className="size-5 text-gold" aria-hidden="true" /> {s.shortTitle ?? s.title}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="mt-12 border-l-2 border-gold pl-6">
              <p className="text-ivory/70 leading-relaxed">{offer}</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-12">
              <a href={contact.phoneHref} className="inline-flex items-center gap-3 border border-ivory/25 px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold hover:text-gold">
                <Phone className="size-4" aria-hidden="true" /> {contact.phone}
              </a>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="border border-line bg-ink-2/80 p-8 backdrop-blur sm:p-12">
              <h2 className="mb-12 text-4xl text-ivory">Quotation</h2>
              <EnquiryForm kind="quotation" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
