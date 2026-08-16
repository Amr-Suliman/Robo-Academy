import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import TrackStrip from "@/components/home/TrackStrip";
import AboutPreview from "@/components/home/AboutPreview";
import InstructorsPreview from "@/components/home/InstructorsPreview";
import CoursesPreview from "@/components/home/CoursesPreview";
import CTA from "@/components/home/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrackStrip />
      <AboutPreview />
      <InstructorsPreview />
      <CoursesPreview />
      <CTA />
      <Footer />
    </main>
  );
}