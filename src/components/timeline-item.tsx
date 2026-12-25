import { useEffect, useRef, useState } from "react";
import { Experience } from "@/lib/types";
import { projects } from "@/data/projects.ts";
import { techKey, toggleSelectedTech } from "@/lib/tech.ts";

interface TimelineItemProps {
  experience: Experience;
  /** The skill highlighted in Tech Stack or on a pill, if any. */
  selectedTech?: string | null;
  /** True when a skill is highlighted and this role didn't use it. */
  dimmed?: boolean;
}

const MAX_PROJECTS = 4;

function pillColor(tech: string) {
  switch (tech) {
    case "Laravel": return "bg-red-500/15 text-laravel-red";
    case "Vue.js": return "bg-ocean-success/20 text-ocean-success";
    case "MySQL": return "bg-ocean-primary/20 text-ocean-primary";
    case "PHP": return "bg-ocean-secondary/20 text-ocean-secondary";
    case "JavaScript": return "bg-ocean-warning/20 text-ocean-warning";
    case "Analytics": return "bg-ocean-tertiary/20 text-ocean-tertiary";
    case "Ionic": return "bg-cyan-500/20 text-cyan-500";
    case "GraphQL": return "bg-pink-500/20 text-pink-500";
    case "C/C++": return "bg-blue-600/20 text-blue-600";
    case "Java": return "bg-orange-500/20 text-orange-500";
    case "Groovy": return "bg-indigo-500/20 text-indigo-500";
    default: return "bg-ocean-primary/20 text-ocean-primary";
  }
}

/** Fades the entry in the first time it scrolls into view. */
function useRevealed<T extends Element>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setRevealed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, revealed] as const;
}

export default function TimelineItem({ experience, selectedTech, dimmed }: TimelineItemProps) {
  const [ref, revealed] = useRevealed<HTMLDivElement>();
  const related = (experience.projects ?? [])
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => !!p);
  const shown = related.slice(0, MAX_PROJECTS);
  const highlighted = !!selectedTech && !dimmed;

  return (
    <div
      ref={ref}
      className={`relative flex items-start transition-[opacity,transform] duration-700 ease-out ${
        revealed ? "opacity-100 translate-y-0" : "motion-safe:opacity-0 motion-safe:translate-y-6"
      }`}
    >
      <div
        className={`flex-shrink-0 w-16 h-16 rounded-full md:flex md:items-center justify-center border-4 border-ocean-dark ${experience.color} hidden transition-opacity duration-300 ${
          dimmed ? "opacity-30" : ""
        }`}
      >
        <i className={`${experience.icon} text-white`}></i>
      </div>
      <div
        className={`md:ml-8 bg-ocean-surface rounded-lg p-6 border flex-1 transition-all duration-300 ${
          highlighted
            ? "border-ocean-primary shadow-[0_0_0_1px_var(--ocean-primary)]"
            : "border-ocean-outline hover:border-slate-600"
        } ${dimmed ? "opacity-40 hover:opacity-80" : ""}`}
      >
        <div className="flex md:flex-row flex-col items-center md:justify-between mb-2">
          <h3 className="text-xl font-semibold md:text-left text-center">{experience.title}</h3>
          <span className="text-sm text-slate-400 font-mono">{experience.period}</span>
        </div>
        <p className="text-ocean-primary font-medium mb-3 md:text-left text-center">{experience.company}</p>
        <p className="text-slate-300 mb-4">{experience.description}</p>
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => {
            const active = !!selectedTech && techKey(tech) === techKey(selectedTech);
            return (
              <button
                key={tech}
                type="button"
                onClick={() => toggleSelectedTech(tech)}
                aria-pressed={active}
                title={active ? "Clear highlight" : `Highlight every role that used ${tech}`}
                className={`px-3 py-1 rounded-full text-sm transition-all ${pillColor(tech)} ${
                  active ? "ring-2 ring-ocean-primary ring-offset-2 ring-offset-ocean-surface" : "hover:brightness-125"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {shown.length > 0 && (
          <div className="mt-5 pt-4 border-t border-ocean-outline/60">
            <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
              {related.length === 1 ? "Project" : "Projects"}
            </p>
            <div className="flex flex-wrap gap-3">
              {shown.map((p) => (
                <a
                  key={p.slug}
                  href={`#/projects/${p.slug}`}
                  className="group flex items-center gap-2.5 rounded-lg border border-ocean-outline bg-ocean-dark/40 pr-3 hover:border-ocean-primary transition-colors"
                >
                  <img src={p.image} alt="" loading="lazy" className="w-16 h-9 object-cover rounded-l-lg" />
                  <span className="text-sm text-slate-300 group-hover:text-ocean-primary transition-colors">
                    {p.title.split(" — ")[0]}
                  </span>
                </a>
              ))}
              {related.length > shown.length && (
                <button
                  type="button"
                  onClick={() => {
                    const group = related.every((p) => p.kind === "side") ? "side-projects" : "client-work";
                    const el = document.getElementById(group);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    else window.location.href = "#/projects";
                  }}
                  className="text-sm text-ocean-primary hover:text-ocean-primary/80 px-2"
                >
                  +{related.length - shown.length} more →
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
