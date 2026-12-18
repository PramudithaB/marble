import Link from "next/link";
import { services, groutCleaning } from "@/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "./ServiceCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function ServicesSection() {
  return (
    <section className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="What we do" title="Our Services" intro="Marble & Granite Service, Terrazzo Floor Repair, Wooden Services and Protection Sealer." />
          <Button href="/services/" variant="outline" className="self-start lg:self-auto">All services</Button>
        </div>
        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <RevealItem key={s.slug} className="h-full">
              <ServiceCard service={s} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mt-10 text-sm text-muted">
          Also available:{" "}
          <Link href={`/services/#${groutCleaning.id}`} className="text-gold underline-offset-4 hover:underline">
            {groutCleaning.heading}
          </Link>
        </p>
      </div>
    </section>
  );
}
