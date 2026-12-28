import { Fragment, useEffect, useRef, useState } from "react";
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
const MAX_PILLS = 6;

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

/** "May 2023 - Present" → ["2023", "Present"]; "October 2022 - April 2023" → ["2022", "2023"]; one-year roles get no end. */
function yearSpan(period: string): [string, string | undefined] {
  const [from, to] = period.split(/\s+-\s+/);
  const year = (part?: string) => part?.match(/\d{4}/)?.[0] ?? part?.trim();
  const start = year(from) ?? period;
  const end = year(to);
  return [start, end === start ? undefined : end];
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
  const [allPills, setAllPills] = useState(false);
  const related = (experience.projects ?? [])
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => !!p);
  const shown = related.slice(0, MAX_PROJECTS);
  const highlighted = !!selectedTech && !dimmed;
  const [from, to] = yearSpan(experience.period);
  const isActive = (tech: string) => !!selectedTech && techKey(tech) === techKey(selectedTech);

  // The first few pills, plus the highlighted one if it would otherwise be hidden.
  const techs = experience.technologies;
  const pills = allPills ? techs : techs.filter((t, i) => i < MAX_PILLS || isActive(t));
  const hidden = techs.length - pills.length;
  const ai = experience.aiAssisted ?? [];

  return (
    <div
      ref={ref}
      className={`relative md:grid md:grid-cols-[7rem_1fr] md:gap-10 transition-[opacity,transform] duration-700 ease-out ${
        revealed ? "opacity-100 translate-y-0" : "motion-safe:opacity-0 motion-safe:translate-y-6"
      }`}
    >
      {/* Year rail: beside the card on wide screens, above it on phones. */}
      <div
        className={`relative flex items-baseline gap-2 mb-2 md:mb-0 md:block md:text-right md:pt-6 transition-opacity duration-300 ${
          dimmed ? "opacity-40" : ""
        }`}
      >
        <p className="text-2xl font-bold text-slate-100 leading-none">{from}</p>
        {to && <p className="text-sm font-mono text-slate-400 md:mt-1.5">→ {to}</p>}
        <span
          aria-hidden="true"
          className={`hidden md:block absolute top-7 -right-5 translate-x-1/2 w-3.5 h-3.5 rounded-full ring-4 ring-[var(--ocean-dark)] ${experience.color}`}
        ></span>
      </div>

      <div
        className={`bg-ocean-surface rounded-xl p-6 md:p-7 border transition-all duration-300 ${
          highlighted
            ? "border-ocean-primary shadow-[0_0_0_1px_var(--ocean-primary)]"
            : "border-ocean-outline hover:border-slate-600"
        } ${dimmed ? "opacity-40 hover:opacity-80" : ""}`}
      >
        <h3 className="text-xl font-semibold text-slate-100">{experience.title}</h3>
        <p className="mt-1 mb-4">
          <span className="text-ocean-primary font-medium">{experience.company}</span>
          <span className="text-slate-400"> · {experience.period}</span>
        </p>
        <p className="text-slate-300 leading-relaxed mb-5">{experience.description}</p>

        <div className="flex flex-wrap gap-2">
          {pills.map((tech) => {
            const active = isActive(tech);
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
          {techs.length > MAX_PILLS && (hidden > 0 || allPills) && (
            <button
              type="button"
              onClick={() => setAllPills((v) => !v)}
              aria-expanded={allPills}
              className="px-3 py-1 rounded-full text-sm border border-dashed border-slate-600 text-slate-400 hover:text-slate-100 hover:border-slate-400 transition-colors"
            >
              {allPills ? "Show less" : `+${hidden} more`}
            </button>
          )}
        </div>

        {/* Tech from apps built mostly with AI: listed for honesty, kept apart from the skill pills. */}
        {ai.length > 0 && (
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            <i className="fas fa-robot mr-1.5 text-slate-500" aria-hidden="true"></i>
            Built with AI assistance:{" "}
            {ai.map((tech, i) => {
              const active = isActive(tech);
              return (
                <Fragment key={tech}>
                  {i > 0 && <span className="text-slate-600"> · </span>}
                  <button
                    type="button"
                    onClick={() => toggleSelectedTech(tech)}
                    aria-pressed={active}
                    title={active ? "Clear highlight" : `Highlight ${tech}`}
                    className={`hover:text-slate-100 transition-colors ${
                      active ? "text-ocean-primary underline underline-offset-4" : ""
                    }`}
                  >
                    {tech}
                  </button>
                </Fragment>
              );
            })}
          </p>
        )}

        {shown.length > 0 && (
          <div className="mt-6">
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {shown.map((p) => (
                <li key={p.slug}>
                  <a href={`#/projects/${p.slug}`} className="group block">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="w-full aspect-[2.05] object-cover rounded-md border border-ocean-outline group-hover:border-ocean-primary transition-colors"
                    />
                    <span className="block mt-1.5 text-xs text-slate-400 group-hover:text-ocean-primary transition-colors leading-snug">
                      {p.title.split(" — ")[0]}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {related.length > shown.length && (
              <button
                type="button"
                onClick={() => {
                  const group = related.every((p) => p.kind === "side") ? "side-projects" : "client-work";
                  const el = document.getElementById(group);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else window.location.href = "#/projects";
                }}
                className="mt-3 text-sm text-ocean-primary hover:text-ocean-primary/80"
              >
                +{related.length - shown.length} more projects →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
