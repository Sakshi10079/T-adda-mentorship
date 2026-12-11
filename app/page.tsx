
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProgramOverview from "./components/ProgramOverview";
import JourneySection from "./components/JourneySection";
import DeliverablesSection from "./components/DeliverablesSection";
import MentorSection from "./components/MentorSection";
import BonusesSection from "./components/BonusesSection";
import PricingSection from "./components/PricingSection";
import WhyTaddaSection from "./components/WhyTaddaSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MentorSection />
      <ProgramOverview />
      <JourneySection />
      <DeliverablesSection />
      <BonusesSection />
      <PricingSection />
      <WhyTaddaSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
