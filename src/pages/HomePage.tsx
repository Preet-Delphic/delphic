import { Hero } from '../components/Hero';
import { MissionSection } from '../components/MissionSection';
import { PeopleSection } from '../components/PeopleSection';
import { ExpertsSection } from '../components/ExpertsSection';
import { StatsSection } from '../components/StatsSection';
import { IndustriesSection } from '../components/IndustriesSection';
import { CaseStudiesSection } from '../components/CaseStudiesSection';
import { GroupSection } from '../components/GroupSection';
import { ExpertiseSection } from '../components/ExpertiseSection';
import { ReasonsIntroSection } from '../components/ReasonsIntroSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { OfficesSection } from '../components/OfficesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  return (
    <div className="page">
      <main>
        <Hero />
        <MissionSection />
        <PeopleSection />
        <ExpertsSection />
        <StatsSection />
        <IndustriesSection />
        <CaseStudiesSection />
        <GroupSection />
        <ExpertiseSection />
        <ReasonsIntroSection />
        <WhyChooseSection />
        <OfficesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
