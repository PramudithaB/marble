import { Award, FlaskConical, Globe2, Sparkles, Users, Building2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

// Every point below is quoted from the original About Us / homepage copy — no new claims.
const reasons = [
  { icon: Award, title: "Since 1996", text: "Founded in 1996 by Mr. Pradeep Senanayake, MARBLEDOCTOR® (PVT) LTD emerged as a visionary endeavor dedicated to providing exceptional marble restoration services." },
  { icon: Building2, title: "Market leader", text: "The company’s remarkable success and unparalleled expertise have propelled it to undertake more marble polishing projects than any other competitor in the industry." },
  { icon: Globe2, title: "Germany & Italy best practices", text: "MARBLEDOCTOR® utilizes advanced chemicals, cutting-edge technology, and best practices sourced from renowned marble-working countries such as Germany and Italy." },
  { icon: Users, title: "Skilled professionals", text: "Central to MARBLEDOCTOR®’s achievements is its team of highly skilled and experienced professionals." },
  { icon: FlaskConical, title: "Our own cleaner range", text: "MARBLE DOCTOR (PVT) LTD has developed full lines of marble, granite, tile & grout cleaners to help keep these beautiful surfaces clean and beautiful year round." },
  { icon: Sparkles, title: "Complimentary sample cleaning", text: "MARBLEDOCTOR® invites first-time clients to experience their capabilities through a complimentary sample cleaning." },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24 text-ink sm:py-32 lg:py-40">
      <div className="container-luxe grid gap-16 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <SectionHeading tone="light" eyebrow="Why choose us" title="Why Choose Marble Doctor?" />
        </div>
        <RevealGroup className="grid gap-px border border-line-light bg-line-light sm:grid-cols-2 lg:col-span-8">
          {reasons.map(({ icon: Icon, title, text }) => (
            <RevealItem key={title} className="group bg-white p-8 transition-colors duration-700 hover:bg-ivory sm:p-10">
              <Icon className="size-7 text-gold transition-transform duration-700 group-hover:-translate-y-1" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="mt-6 text-2xl text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
