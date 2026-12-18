import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { categoryLabel } from "@/data/projects";

export default function ProjectCard({ project, className = "", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", tall = false }) {
  const hasDetail = !!project.detail;
  const Wrapper = hasDetail ? Link : "div";
  const wrapperProps = hasDetail ? { href: `/${project.slug}/` } : {};
  return (
    <Wrapper {...wrapperProps} className={`group relative block overflow-hidden bg-ink-2 ${className}`}>
      <div className={`relative overflow-hidden ${tall ? "aspect-[4/5]" : "aspect-[3/2]"}`}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <p className="eyebrow text-gold">{categoryLabel(project.category)}</p>
        <h3 className="mt-2 text-2xl leading-tight text-ivory sm:text-3xl">{project.name}</h3>
        <div className="mt-3 flex items-center justify-between gap-4">
          {project.location ? (
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ivory/60">
              <MapPin className="size-3.5" aria-hidden="true" /> {project.location}
            </p>
          ) : (
            <span />
          )}
          {hasDetail && (
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">Read case study</span>
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
