import { beforeAfterPairs } from "@/data/projects";
import BeforeAfterSlider from "@/components/before-after/BeforeAfterSlider";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function BeforeAfterSection() {
  return (
    <section id="before-after" className="marble-ivory scroll-mt-24 py-24 text-ink sm:py-32 lg:py-40">
      <div className="container-luxe">
        <SectionHeading
          tone="light"
          align="center"
          eyebrow="Before & After"
          title="See the restoration"
          intro="Drag the handle to compare the same marble lobby floor before and after polishing."
        />
        <Reveal className="mx-auto mt-16 max-w-6xl">
          {beforeAfterPairs.map((pair) => (
            <BeforeAfterSlider key={pair.id} pair={pair} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
