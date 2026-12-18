import { Clock, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { company, contact, social, about } from "@/data/company";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import EnquiryForm from "@/components/forms/EnquiryForm";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("contact");

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call", value: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Mail, label: "Sales", value: contact.salesEmail, href: `mailto:${contact.salesEmail}` },
    { icon: MapPin, label: contact.addressLabel, value: contact.address, href: contact.mapHref },
    { icon: Clock, label: "Hours", value: contact.hours },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow={contact.customerService.heading}
        title="Contact Us"
        intro={contact.customerService.text}
        image={{ src: "/images/services/hotel-lobby-marble.jpg", alt: "Hotel lobby with polished marble floor" }}
        crumbs={crumbs}
      />
      <section className="marble-dark py-24 sm:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold">{company.schemaName}</p>
              <h2 className="mt-4 text-4xl text-ivory sm:text-5xl">{contact.customerService.heading}</h2>
              <p className="mt-5 text-ivory/65">{contact.customerService.text}</p>
            </Reveal>
            <ul className="mt-12 divide-y divide-line border-y border-line">
              {cards.map(({ icon: Icon, label, value, href }, i) => {
                const inner = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="flex-1">
                      <span className="eyebrow block text-ivory/50">{label}</span>
                      <span className="mt-1 block font-display text-xl text-ivory">{value}</span>
                    </span>
                    {href && <ArrowUpRight className="size-4 text-ivory/30 transition-colors group-hover:text-gold" aria-hidden="true" />}
                  </>
                );
                return (
                  <Reveal as="li" key={label} delay={i * 0.05}>
                    {href ? (
                      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-5 py-5">
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-5 py-5">{inner}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
            <Reveal className="mt-10">
              <p className="eyebrow text-ivory/50">Directors</p>
              <ul className="mt-4 space-y-3 text-sm text-ivory/75">
                {about.directors.map((d) => (
                  <li key={d.email}>
                    {d.name} —{" "}
                    <a href={`mailto:${d.email}`} className="text-gold hover:text-gold-light">
                      {d.email}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mt-10 flex flex-wrap gap-2">
              {social.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="border border-line px-4 py-2.5 text-[0.68rem] uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:border-gold hover:text-gold">
                  {s.name}
                </a>
              ))}
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="border border-line bg-ink-2/80 p-8 backdrop-blur sm:p-12">
              <p className="eyebrow text-gold">Contact Us</p>
              <h2 className="mt-4 mb-12 text-4xl text-ivory">Contact Form</h2>
              <EnquiryForm kind="contact" />
            </div>
          </Reveal>
        </div>
      </section>
      <section aria-label="Location" className="relative h-[26rem] overflow-hidden border-t border-line bg-ink-2">
        <iframe
          title={`Map: ${contact.address}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent("Kelaniya, Kandy - Colombo Rd, 11600, Sri Lanka")}&output=embed`}
          className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180 contrast-[0.9]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="absolute bottom-6 left-6 inline-flex items-center gap-2 bg-gold px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink">
          Open in Google Maps <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </section>
    </>
  );
}
