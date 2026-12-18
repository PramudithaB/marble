import Reveal from "./Reveal";
import SplitHeading from "./SplitHeading";

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", as = "h2", className = "" }) {
  const center = align === "center";
  const muted = tone === "dark" ? "text-muted" : "text-stone";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal direction="fade" className={`mb-5 flex items-center gap-4 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <span className="eyebrow text-gold">{eyebrow}</span>
          {center && <span className="h-px w-10 bg-gold" aria-hidden="true" />}
        </Reveal>
      )}
      <SplitHeading
        as={as}
        text={title}
        className={`text-4xl leading-[1.05] sm:text-5xl lg:text-[3.6rem] ${tone === "dark" ? "text-ivory" : "text-ink"}`}
      />
      {intro && (
        <Reveal delay={0.15} className={`mt-6 text-base leading-relaxed sm:text-lg ${muted}`}>
          <p>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
