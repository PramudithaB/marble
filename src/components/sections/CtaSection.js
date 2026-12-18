import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { contact } from "@/data/company";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import Magnetic from "@/components/ui/Magnetic";

export default function CtaSection({ title = "Request A Quote", text }) {
  return (
    <section className="grain relative overflow-hidden bg-ink py-28 sm:py-36">
      <div aria-hidden="true" className="absolute -top-1/2 left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(197,164,109,0.16),transparent_60%)]" />
      <div className="container-luxe relative text-center">
        <Reveal direction="fade" className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <span className="eyebrow text-gold">{contact.customerService.heading}</span>
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
        </Reveal>
        <SplitHeading text={title} className="mx-auto max-w-4xl text-5xl leading-[1.02] text-ivory sm:text-6xl lg:text-7xl" />
        <Reveal delay={0.15} className="mx-auto mt-7 max-w-xl text-base text-ivory/65 sm:text-lg">
          <p>{text ?? contact.customerService.text}</p>
        </Reveal>
        <Reveal delay={0.25} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <Link href="/quotation/" className="group inline-flex items-center gap-3 bg-gold px-9 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-gold-light">
              Get a free quote <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Magnetic>
          <a href={contact.phoneHref} className="inline-flex items-center gap-3 border border-ivory/25 px-9 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-500 hover:border-gold hover:text-gold">
            <Phone className="size-4" aria-hidden="true" /> {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 border border-ivory/25 px-9 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-500 hover:border-gold hover:text-gold">
            <Mail className="size-4" aria-hidden="true" /> {contact.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
