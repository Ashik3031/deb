import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CinematicHero } from "@/components/home/CinematicHero";
import { CredibilityStripSection } from "@/components/home/CredibilityStripSection";
import { SupportComparisonSection } from "@/components/home/SupportComparisonSection";
import { SituationFinderSection } from "@/components/home/SituationFinderSection";
import { CoreServicesSection } from "@/components/home/CoreServicesSection";
import { DebZero360Section } from "@/components/home/DebZero360Section";
import { CustomerProtectionSection } from "@/components/home/CustomerProtectionSection";
import { TestimonialsScroll } from "@/components/home/TestimonialSection";
import { FutureSection } from "@/components/home/FutureSection";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* 01 Header */}
      <SiteHeader />
      <main className="flex-1">
        {/* 02 Hero */}
        <CinematicHero />
        {/* 03 Credibility strip */}
        <CredibilityStripSection />
        {/* 04 Support & comparison */}
        <SupportComparisonSection />
        {/* 05 Situation finder */}
        <SituationFinderSection />
        {/* 06 Core services */}
        <CoreServicesSection />
        {/* 07 DebZero 360° */}
        <DebZero360Section />
        {/* 08 Customer protection */}
        <CustomerProtectionSection />
        {/* 09 Sample testimonials */}
        <TestimonialsScroll />
        {/* 10 Final invitation */}
        <FutureSection />
      </main>
      {/* 11 Footer */}
      <SiteFooter />
    </div>
  );
}
