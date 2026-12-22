import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Footer } from "@/components/sections/footer/Footer";
import { Hero } from "@/components/sections/hero/Hero";
import { Intro } from "@/components/sections/Intro";
import { Pricing } from "@/components/sections/Pricing";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/services/Services";
import { WorkStrip } from "@/components/sections/WorkStrip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* The hero stays pinned inside this box while the intro slides over it. */}
        <div id="top" className="relative">
          <Hero />
          <Intro />
        </div>
        <WorkStrip />
        <Projects />
        <Services />
        <Pricing />
        <About />
      </main>
      <Footer />
    </>
  );
}
