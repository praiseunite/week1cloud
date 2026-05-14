import Hero from "@/components/Hero";
import StatsBanner from "@/components/StatsBanner";
import ValueProp from "@/components/ValueProp";
import FeaturesGrid from "@/components/FeaturesGrid";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBanner />
      <ValueProp />
      <FeaturesGrid />
      <Pricing />
      <Footer />
    </>
  );
}
