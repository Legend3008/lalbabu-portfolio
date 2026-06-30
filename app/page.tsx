import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Achievements from "@/components/sections/Achievements";
import Blog from "@/components/sections/Blog";
import Resume from "@/components/sections/Resume";
import Testimonials from "@/components/sections/Testimonials";
import Statistics from "@/components/sections/Statistics";
import GitHub from "@/components/sections/GitHub";
import Contact from "@/components/sections/Contact";
import MouseGlow from "@/components/ui/MouseGlow";

export default function Home() {
  return (
    <>
      <MouseGlow />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <TechStack />
      <Statistics />
      <Achievements />
      <Blog />
      <Resume />
      <Testimonials />
      <GitHub />
      <Contact />
    </>
  );
}
