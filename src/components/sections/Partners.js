import Image from "next/image";
import { partners } from "@/data/company";

export default function Partners() {
  const loop = [...partners, ...partners];
  return (
    <section aria-labelledby="partners-heading" className="border-y border-line-light bg-ivory py-16 text-ink">
      <div className="container-luxe mb-10 flex items-center gap-6">
        <h2 id="partners-heading" className="eyebrow font-sans text-[#8a6d3f]">Our Partners</h2>
        <span className="h-px flex-1 bg-line-light" aria-hidden="true" />
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-[marquee_40s_linear_infinite] items-center gap-16 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((p, i) => (
            <li key={i} aria-hidden={i >= partners.length ? "true" : undefined} className="flex h-20 w-44 shrink-0 items-center justify-center">
              <Image
                src={p.src}
                alt={i >= partners.length ? "" : p.name}
                width={p.width}
                height={p.height}
                sizes="176px"
                className="max-h-16 w-auto object-contain opacity-80 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
