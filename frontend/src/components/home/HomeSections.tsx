import { CredibilityStripSection } from "./CredibilityStripSection";
import { SupportComparisonSection } from "./SupportComparisonSection";
import { SituationFinderSection } from "./SituationFinderSection";
import { CoreServicesSection } from "./CoreServicesSection";
import { DebZero360Section } from "./DebZero360Section";
import { CustomerProtectionSection } from "./CustomerProtectionSection";
import { TestimonialsScroll } from "./TestimonialSection";
import { FutureSection } from "./FutureSection";

export {
  CredibilityStripSection,
  SupportComparisonSection,
  SituationFinderSection,
  CoreServicesSection,
  DebZero360Section,
  CustomerProtectionSection,
  TestimonialsScroll,
  FutureSection,
};

export function HomeSections() {
  return (
    <>
      <CredibilityStripSection />
      <SupportComparisonSection />
      <SituationFinderSection />
      <CoreServicesSection />
      <DebZero360Section />
      <CustomerProtectionSection />
      <TestimonialsScroll />
      <FutureSection />
    </>
  );
}
