import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

// Editorial asymmetric grid of the projects featured on the original homepage
export default function FeaturedProjects() {
  const order = ["kingsbury-hotel", "amaya-hills-kandy", "marino-beach-hotel", "cinnamon-life-hotel", "itc-hotel-colombo", "taj-samudra-hotel", "sheraton-kosgoda"];
  const list = order.map((slug) => projects.find((p) => p.slug === slug));
  const [a, b, c, d, e, f, g] = list;
  return (
    <section className="bg-ink py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Selected work" title="Our Projects" intro="Hotels, offices and landmark buildings across Sri Lanka — from first cut to monthly maintenance." />
          <Button href="/works/" variant="outline" className="self-start lg:self-auto">View More</Button>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><ProjectCard project={a} sizes="(min-width: 1024px) 58vw, 100vw" /></Reveal>
          <Reveal delay={0.1} className="lg:col-span-5"><ProjectCard project={b} tall sizes="(min-width: 1024px) 42vw, 100vw" className="lg:h-full [&>div]:lg:h-full [&>div]:lg:aspect-auto" /></Reveal>
          <Reveal className="lg:col-span-4"><ProjectCard project={c} tall /></Reveal>
          <Reveal delay={0.1} className="lg:col-span-4"><ProjectCard project={d} tall /></Reveal>
          <Reveal delay={0.2} className="lg:col-span-4"><ProjectCard project={e} tall /></Reveal>
          <Reveal className="lg:col-span-6"><ProjectCard project={f} sizes="(min-width: 1024px) 50vw, 100vw" /></Reveal>
          <Reveal delay={0.1} className="lg:col-span-6"><ProjectCard project={g} sizes="(min-width: 1024px) 50vw, 100vw" /></Reveal>
        </div>
      </div>
    </section>
  );
}
