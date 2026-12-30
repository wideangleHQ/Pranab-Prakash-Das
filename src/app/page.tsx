import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AdministrativeExperienceSection } from "@/components/sections/AdministrativeExperienceSection";
import { BeyondPositionSection } from "@/components/sections/BeyondPositionSection";
import { CareerAtGlanceSection } from "@/components/sections/CareerAtGlanceSection";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { ContributionsSection } from "@/components/sections/ContributionsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LeadershipJourneySection } from "@/components/sections/LeadershipJourneySection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { OdishaSection } from "@/components/sections/OdishaSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <BeyondPositionSection />
        <CareerAtGlanceSection />
        <LeadershipJourneySection />
        <AdministrativeExperienceSection />
        <ContributionsSection />
        <LeadershipSection />
        {/* These two fill one screen below the navigation; taller content grows. */}
        <div className="flex min-h-[calc(100svh-var(--header-height))] flex-col bg-white">
          <OdishaSection />
          <ClosingSection />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
