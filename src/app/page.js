import HomeHero from "@/components/hero/HomeHero";
import IntroSection from "@/components/sections/IntroSection";
import StatsBand from "@/components/sections/StatsBand";
import ServicesSection from "@/components/sections/ServicesSection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Partners from "@/components/sections/Partners";
import CtaSection from "@/components/sections/CtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("home");

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsBand />
      <IntroSection />
      <ServicesSection />
      <BeforeAfterSection />
      <FeaturedProjects />
      <WhyChooseUs />
      <Partners />
      <CtaSection />
    </>
  );
}
