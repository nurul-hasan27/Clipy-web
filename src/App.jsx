import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PrivacySection from "./components/PrivacySection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        {/* <ProductShowcase /> */}
        <PrivacySection />
      </main>
      <Footer />
    </>
  );
}
