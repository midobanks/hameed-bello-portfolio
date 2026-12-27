import {
  getCaseStudies,
  getMetrics,
  getProfile,
  getServices,
} from "@/lib/repository";
import { faqs, feedShots, processSteps } from "@/lib/site";
import { BuiltList } from "@/components/site/BuiltList";
import { ContactCta } from "@/components/site/ContactCta";
import { EvidenceBoard } from "@/components/site/EvidenceBoard";
import { Faq } from "@/components/site/Faq";
import { Hero } from "@/components/site/Hero";
import { IntroLoader } from "@/components/site/IntroLoader";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { ServicesSection } from "@/components/site/ServicesAccordion";
import { ToolsCloud } from "@/components/site/ToolsCloud";
import { WhyCard } from "@/components/site/WhyCard";
import { WorkCarousel } from "@/components/site/WorkCarousel";

export const revalidate = 60;

export default async function Home() {
  const [caseStudies, metrics, profile, services] = await Promise.all([
    getCaseStudies(),
    getMetrics(),
    getProfile(),
    getServices(),
  ]);

  return (
    <>
      <IntroLoader shots={feedShots} />
      <Hero profile={profile} />
      <WorkCarousel studies={caseStudies} />
      <WhyCard profile={profile} />
      <ServicesSection services={services} />
      <ProcessTimeline steps={processSteps} />
      <ToolsCloud />
      <BuiltList />
      <EvidenceBoard metrics={metrics} />
      <Faq items={faqs} />
      <ContactCta profile={profile} />
    </>
  );
}
