import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import FeatureSection from "./components/FeatureSection";
import ProductShowcase from "./components/ProductShowcase";
import SearchExperience from "./components/SearchExperience";
import PinningSection from "./components/PinningSection";
import PrivacySection from "./components/PrivacySection";
import UseCases from "./components/UseCases";
import MacFeel from "./components/MacFeel";
import Testimonials from "./components/Testimonials";
import FunnyMoment from "./components/FunnyMoment";
import DownloadCTA from "./components/DownloadCTA";
import Footer from "./components/Footer";

function triggerDownload() {
  // Use an invisible anchor to trigger download without navigation
  const a = document.createElement("a");
  a.href = "/download";
  a.setAttribute("download", "Clipy.dmg");
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Fallback: if download attribute not honored, navigate
  // The server's Content-Disposition will force download anyway
  setTimeout(() => {
    // no-op, just ensure no navigation
  }, 200);
}

export default function App() {
  return (
    <>
      <Navbar onDownload={triggerDownload} />
      <main>
        <Hero onDownload={triggerDownload} />
        <TrustStrip />
        <FeatureSection />
        <ProductShowcase />
        <SearchExperience />
        <PinningSection />
        <PrivacySection />
        <UseCases />
        <MacFeel />
        <Testimonials />
        <FunnyMoment />
        <DownloadCTA onDownload={triggerDownload} />
      </main>
      <Footer />
    </>
  );
}
