import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Conundrums from "@/components/Conundrums";
import JourneyGallery from "@/components/JourneyGallery";
import ForSchools from "@/components/ForSchools";
import FAQ from "@/components/FAQ";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <HowItWorks />
        <Conundrums />
        <JourneyGallery />
        <ForSchools />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
