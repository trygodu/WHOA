import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import HowItWorks from "@/components/HowItWorks";
import TiersSection from "@/components/TiersSection";
import FaqSection from "@/components/FaqSection";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <HowItWorks />
      <TiersSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
