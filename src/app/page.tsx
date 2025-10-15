"use clinet";
import { HeroSection } from "./(section)/hero.section";
import { AboutSection } from "./(section)/about.section";
import { WorkSection } from "./(section)/work.section";
import { EducationSection } from "./(section)/education.section";
import { HackathonsSection } from "./(section)/hackathons.section";
import { SkillsSection } from "./(section)/skills.section";
import { ProjectSection } from "./(section)/projects.section";
import { ContactSection } from "./(section)/contact.section";

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <HeroSection />
      <hr className="w-11/12 mx-auto" />
      <AboutSection />
      <hr className="w-11/12 mx-auto" />
      <WorkSection />
      <hr className="w-11/12 mx-auto" />
      <EducationSection />
      <hr className="w-11/12 mx-auto" />
      <SkillsSection />
      <hr className="w-11/12 mx-auto" />
      <ProjectSection />
      <hr className="w-11/12 mx-auto" />
      <HackathonsSection />
      <hr className="w-11/12 mx-auto" />
      <ContactSection />
    </main>
  );
}
