import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CinematicHero } from "@/components/home/CinematicHero";
import { ChallengeSection } from "@/components/home/ChallengeSection";
import { SolutionSection } from "@/components/home/SolutionSection";
import { StrategySection } from "@/components/home/StrategySection";
import { TrustSection } from "@/components/home/TrustSection";
import { FutureSection } from "@/components/home/FutureSection";
import { FinalTrustStripSection } from "@/components/home/FinalTrustStripSection";
import { TestimonialsScroll } from "@/components/home/TestimonialSection";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CinematicHero />
        <ChallengeSection />
        <SolutionSection />
        <StrategySection />
        <TrustSection />
        <TestimonialsScroll />
        <FinalTrustStripSection />
        <FutureSection />

      </main>
      <SiteFooter />
    </div>
  );
}
