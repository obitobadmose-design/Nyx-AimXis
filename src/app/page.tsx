import Navigation from "./components/Navigation";
import ScrollProgress from "./components/ScrollProgress";
import ParticleBackground from "./components/ParticleBackground";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import ComparisonTable from "./components/ComparisonTable";
import PerformanceResults from "./components/PerformanceResults";
import Testimonials from "./components/Testimonials";
import DiscordSection from "./components/DiscordSection";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import GuaranteeSection from "./components/GuaranteeSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ParticleBackground />
      <Navigation />
      <main className="relative">
        <Hero />
        <Services />
        <Pricing />
        <ComparisonTable />
        <PerformanceResults />
        <Testimonials />
        <DiscordSection />
        <Contact />
        <FAQ />
        <GuaranteeSection />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
