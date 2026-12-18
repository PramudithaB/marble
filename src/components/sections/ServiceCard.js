import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ service, index }) {
  return (
    <Link href={`/${service.slug}/`} className="group relative flex h-full flex-col overflow-hidden border border-line bg-ink-2 transition-colors duration-700 hover:border-gold/60">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.card.src}
          alt={service.card.alt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" />
        <span className="absolute top-5 left-5 font-display text-sm text-ivory/80">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="flex flex-1 flex-col p-7 pt-5">
        <h3 className="text-[1.75rem] leading-tight text-ivory transition-colors duration-500 group-hover:text-gold-light">
          {service.shortTitle ?? service.title}
        </h3>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{service.summary}</p>
        <span className="mt-7 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-gold">
          View details
          <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
    </Link>
  );
}
