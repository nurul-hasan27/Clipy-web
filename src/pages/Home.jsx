import CompareSection from "../components/CompareSection";
import Hero from "../components/Hero";
import HowSection from "../components/HowSection";
import OfflineSection from "../components/OfflineSection";
import PriceSection from "../components/PriceSection";
import PrivacySection from "../components/PrivacySection";

export default function Home() {
  return (
    <>
      <Hero />
      <HowSection />
      <OfflineSection />
      <CompareSection />
      <PrivacySection />
      <PriceSection />
    </>
  );
}
