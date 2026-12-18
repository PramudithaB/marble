import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";
import SplitHeading from "./SplitHeading";
import Reveal from "./Reveal";

/** Premium inner-page hero with an original photograph, gradient veil and breadcrumbs. */
export default function PageHero({ eyebrow, title, intro, image, crumbs, children, align = "bottom" }) {
  return (
    <section className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-ink pt-36 pb-16 sm:pb-24">
      {image && (
        <Image
          src={image.src}
          alt={image.alt ?? ""}
          fill
          priority
          sizes="100vw"
          className="-z-20 animate-[kenburns_14s_var(--ease-luxe)_forwards] object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" aria-hidden="true" />
      <div className={`container-luxe ${align === "center" ? "text-center" : ""}`}>
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && (
          <Reveal direction="fade" className="mt-8 mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span className="eyebrow text-gold">{eyebrow}</span>
          </Reveal>
        )}
        <SplitHeading as="h1" immediate text={title} className="max-w-5xl text-5xl leading-[1.02] text-ivory sm:text-6xl lg:text-7xl xl:text-[5.5rem]" />
        {intro && (
          <Reveal delay={0.3} className="mt-7 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
            <p>{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
