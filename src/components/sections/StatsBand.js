import { company } from "@/data/company";
import Counter from "@/components/ui/Counter";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export default function StatsBand({ tone = "dark" }) {
  return (
    <section aria-label="Company highlights" className={tone === "dark" ? "marble-dark border-y border-line" : "bg-white"}>
      <RevealGroup className="container-luxe grid grid-cols-2 lg:grid-cols-4">
        {company.stats.map((s, i) => (
          <RevealItem
            key={s.label}
            className={`flex flex-col items-center justify-center px-4 py-14 text-center sm:py-20 ${
              i % 2 === 1 ? "border-l border-line" : ""
            } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="font-display text-5xl text-gold-gradient sm:text-6xl lg:text-7xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="eyebrow mt-4 text-ivory/60">{s.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
