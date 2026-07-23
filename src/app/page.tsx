import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import ParticleBackground from "@/components/ui/ParticleBackground";
import InteractiveGrid from "@/components/ui/InteractiveGrid";
import FloatingTech from "@/components/ui/FloatingTech";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* 3D Particle Constellation Background (Canvas) */}
      <ParticleBackground />
      
      {/* Vercel Grid mouse-glow spotlight overlay */}
      <InteractiveGrid />

      {/* Floating abstract code and cybersecurity icons */}
      <FloatingTech />

      {/* Structured Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
    </div>
  );
}
