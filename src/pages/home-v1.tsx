import HeroV1 from "@/components/v1/hero-v1";
import ContactV1 from "@/components/v1/contact-v1";
import Skills from "@/components/skills";
import ExperiencePage from "@/pages/experience";
import Projects from "@/pages/projects";

/** The homepage as it was before the December 2026 hero and contact redesign, kept at #/v1. */
export default function HomeV1() {
  return (
    <div>
      <HeroV1 />
      <Skills />
      <ExperiencePage />
      <Projects />
      <ContactV1 />
    </div>
  );
}
