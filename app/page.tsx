import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsEducationSection from "@/components/SkillsEducationSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsEducationSection />
      </main>
      <ContactFooter />
    </div>
  );
}
