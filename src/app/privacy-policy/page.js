import { contact, company } from "@/data/company";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("privacy");

// The original /privacy-policy/ page was published with no content (see docs/CONTENT_AUDIT.md).
// No legal text has been invented; the client must supply the policy.
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow={company.legalName}
        title="Privacy Policy"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
        ]}
      />
      <section className="marble-ivory py-24 text-ink sm:py-32">
        <div className="container-luxe max-w-3xl">
          <p className="text-lg leading-relaxed text-stone">
            We care about you and the safety of your details! For any question about how your information is handled, please contact us at{" "}
            <a href={`mailto:${contact.email}`} className="text-[#8a6d3f] underline underline-offset-4">
              {contact.email}
            </a>{" "}
            or{" "}
            <a href={contact.phoneHref} className="text-[#8a6d3f] underline underline-offset-4">
              {contact.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
