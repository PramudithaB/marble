import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { company, contact, social, footer } from "@/data/company";
import { footerNav } from "@/data/navigation";
import { services } from "@/data/services";
import Year from "./Year";

export default function Footer() {
  return (
    <footer className="marble-dark relative overflow-hidden border-t border-line text-ivory">
      <div className="hairline absolute inset-x-0 top-0 opacity-60" aria-hidden="true" />
      <div className="container-luxe pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src={company.logo.light} alt={`${company.legalName} logo`} width={1035} height={241} className="h-12 w-auto" />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-muted">{company.intro.paragraphs[0]}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-line px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.18em] text-ivory/70 transition-colors duration-500 hover:border-gold hover:text-gold"
                  >
                    {s.name} <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            {[footerNav.quickLinks, footerNav.usefulLinks].map((col) => (
              <div key={col.title}>
                <h2 className="eyebrow font-sans text-gold">{col.title}</h2>
                <ul className="mt-6 space-y-3.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-ivory/75 transition-colors hover:text-gold">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow font-sans text-gold">Services</h2>
              <ul className="mt-6 space-y-3.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${s.slug}/`} className="text-sm text-ivory/75 transition-colors hover:text-gold">
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services/#marble-grout-cleaning" className="text-sm text-ivory/75 transition-colors hover:text-gold">
                    Marble &amp; Grout Cleaning
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow font-sans text-gold">Contact</h2>
            <address className="mt-6 space-y-4 text-sm not-italic text-ivory/75">
              <a href={contact.phoneHref} className="flex gap-3 transition-colors hover:text-gold">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex gap-3 transition-colors hover:text-gold">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {contact.email}
              </a>
              <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition-colors hover:text-gold">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {contact.address}
              </a>
              <p className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" /> {contact.hours}
              </p>
            </address>
            <div className="mt-8 border-t border-line pt-6">
              <p className="eyebrow text-ivory/50">{footer.securedHeading}</p>
              <p className="mt-2 text-xs text-muted">{footer.securedText}</p>
            </div>
          </div>
        </div>

        <div className="mt-20 select-none text-center font-display text-[13vw] leading-none tracking-tight text-ivory/[0.035] lg:text-[11rem]" aria-hidden="true">
          Marble Doctor
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>
            Copyrights © <Year /> {footer.copyright}. {company.tagline}.
          </p>
          <Link href="/privacy-policy/" className="hover:text-gold">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
