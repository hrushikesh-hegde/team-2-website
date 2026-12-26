import {
  HeroSection,
  ScrollStatementBand,
  MetricsBand,
  ServicesShowcase,
  FannedPlatformsDeck,
} from "@/components/home/HomeSectionsA";
import {
  CaseStudiesPreview,
  InteractiveProcessPreview,
  PartnersSection,
  TechStackSection,
  JourneyAndCtaSection,
} from "@/components/home/HomeSectionsB";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollStatementBand />
      <MetricsBand />
      <ServicesShowcase />
      <FannedPlatformsDeck />
      <CaseStudiesPreview />
      <InteractiveProcessPreview />
      <PartnersSection />
      <TechStackSection />
      <JourneyAndCtaSection />
    </>
  );
}
