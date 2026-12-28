import TimelineItem from "@/components/timeline-item";
import {ScrollToTop} from "@/components/helpers/scroller.tsx";
import {Fragment} from "react";
import {experiences} from "@/data/experience.ts";
import {clearSelectedTech, techKey, useSelectedTech} from "@/lib/tech.ts";

export default function ExperiencePage() {
  const selected = useSelectedTech();
  const usesSelected = (technologies: string[]) =>
    !selected || technologies.some((t) => techKey(t) === techKey(selected));
  const roleUses = (e: (typeof experiences)[number]) => usesSelected([...e.technologies, ...(e.aiAssisted ?? [])]);
  const matchCount = experiences.filter(roleUses).length;

  return (
    <Fragment>
      <ScrollToTop/>
      <section id="experience" className="py-20 px-6 bg-ocean-surface/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-slate-400 font-mono">// </span>
              <span className="text-slate-100">Experience Timeline</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              My journey as a developer and the milestones I've achieved. Tap a technology to highlight every role
              that used it.
            </p>
          </div>

          {/* Shows which skill is highlighted; stays in view while scrolling the timeline. */}
          <div className="sticky top-20 z-20 mb-8 min-h-[3rem]" aria-live="polite">
            {selected && (
              <div className="mx-auto w-fit flex items-center gap-3 rounded-full border border-ocean-primary/50 bg-ocean-dark/90 backdrop-blur px-4 py-2 text-sm shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                <i className="fas fa-filter text-ocean-primary"></i>
                <span className="text-slate-300">
                  <span className="text-slate-100 font-medium">{selected}</span> in {matchCount} of{" "}
                  {experiences.length} roles
                </span>
                <button
                  type="button"
                  onClick={clearSelectedTech}
                  className="text-ocean-primary hover:text-ocean-primary/80 font-medium"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute md:block hidden left-[8.25rem] -translate-x-1/2 top-2 bottom-2 w-0.5 timeline-line"></div>

            {/* Timeline Items */}
            <div className="space-y-10">
              {experiences.map((experience) => (
                  <TimelineItem
                    key={experience.id}
                    experience={experience}
                    selectedTech={selected}
                    dimmed={!roleUses(experience)}
                  />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
}
