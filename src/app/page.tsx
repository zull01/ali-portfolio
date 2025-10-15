"use clinet";
import { HeroSection } from "./(section)/hero.section";
import { AboutSection } from "./(section)/about.section";
import { WorkSection } from "./(section)/work.section";
import { EducationSection } from "./(section)/education.section";
import { HackathonsSection } from "./(section)/hackathons.section";
import { SkillsSection } from "./(section)/skills.section";
import { ProjectSection } from "./(section)/projects.section";
import { ContactSection } from "./(section)/contact.section";
import { HrLine } from "@/components/ui/hr";

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <HeroSection />
      <HrLine />
      <AboutSection />
      <HrLine />
      <WorkSection />
      <HrLine />
      <EducationSection />
      <HrLine />
      <SkillsSection />
      <HrLine />
      <ProjectSection />
      <HrLine />
      <HackathonsSection />
      <HrLine />
      <ContactSection />
    </main>
  );
}
