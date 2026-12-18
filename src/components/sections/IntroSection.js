import Image from "next/image";
import { company } from "@/data/company";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import Button from "@/components/ui/Button";

export default function IntroSection() {
  const { intro } = company;
  return (
    <section className="marble-ivory relative overflow-hidden py-24 text-ink sm:py-32 lg:py-40">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal direction="left" className="relative lg:col-span-6">
          <div className="relative aspect-[680/453] overflow-hidden">
            <Image src={intro.image.src} alt={intro.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -right-4 -bottom-4 -z-0 hidden h-full w-full border border-gold/60 lg:block" aria-hidden="true" />
          <div className="absolute -bottom-10 left-6 bg-ink px-7 py-6 text-ivory shadow-2xl sm:left-10">
            <p className="font-display text-5xl text-gold-gradient">{company.founded}</p>
            <p className="eyebrow mt-1 text-ivory/70">Founded</p>
          </div>
        </Reveal>
        <div className="lg:col-span-6">
          <Reveal direction="fade" className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span className="eyebrow text-[#8a6d3f]">About {company.name}</span>
          </Reveal>
          <SplitHeading text={intro.heading} className="text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-[3.4rem]" />
          {intro.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1} className="mt-6 text-base leading-[1.85] text-stone sm:text-lg">
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.3} className="mt-10">
            <Button href="/about-us/" variant="outline-dark">Read More</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
