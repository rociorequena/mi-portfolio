import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSkillsSection } from "@/components/sections/AboutSkillsSection";
import { ProjectsBentoSection } from "@/components/sections/ProjectsBentoSection";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { ContactSection } from "@/components/sections/ContactSection";

// pagina principal del portfolio, aqui solo junto los 5 bloques en orden
// todos los textos y datos vienen de los archivos de src/data para no ensuciar esta pagina
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSkillsSection />
      <ProjectsBentoSection />
      <ExperienceEducationSection />
      <ContactSection />
    </>
  );
}
