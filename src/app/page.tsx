import About from "@/components/sections/About";
import AutomationFlow from "@/components/sections/AutomationFlow";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import Skills from "@/components/sections/Skills";
import KintaiSpotlight from "@/components/sections/spotlights/KintaiSpotlight";
import LineFaqSpotlight from "@/components/sections/spotlights/LineFaqSpotlight";
import LogAnalysisSpotlight from "@/components/sections/spotlights/LogAnalysisSpotlight";
import TechMarquee from "@/components/sections/TechMarquee";
import Works from "@/components/sections/Works";

export default function Home() {
  return (
    <main id="top" className="flex flex-col">
      <Hero />
      <TechMarquee />
      <About />
      <AutomationFlow />
      <Impact />
      <LineFaqSpotlight />
      <KintaiSpotlight />
      <LogAnalysisSpotlight />
      <Works />
      <Skills />
      <Contact />
    </main>
  );
}
