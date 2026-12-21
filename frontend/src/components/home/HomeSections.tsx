import { ChallengeSection } from "./ChallengeSection";
import { SolutionSection } from "./SolutionSection";
import { StrategySection } from "./StrategySection";
import { TrustSection } from "./TrustSection";
import { FutureSection } from "./FutureSection";
import { FinalTrustStripSection } from "./FinalTrustStripSection";
import { TestimonialsScroll } from "./TestimonialSection";

export {
  ChallengeSection,
  SolutionSection,
  StrategySection,
  TrustSection,
  FutureSection,
  FinalTrustStripSection,
};

export function HomeSections() {
  return (
    <>
      <ChallengeSection />
      <SolutionSection />
      <StrategySection />
      <TrustSection />
      <TestimonialsScroll />
      <FutureSection />
      <FinalTrustStripSection />
    </>
  );
}
