import { useSyncExternalStore } from "react";
import { projects } from "@/data/projects.ts";
import { experiences } from "@/data/experience.ts";

// Different spellings of the same technology across the data files.
const ALIASES: Record<string, string> = {
  tailwind: "tailwindcss",
  html5: "html",
  css3: "css",
  es6: "javascript",
};

/** A comparable key for a technology name: "Vue.js" and "vuejs" match, "Tailwind" matches "TailwindCSS". */
export function techKey(name: string): string {
  const key = name.toLowerCase().replace(/[^a-z0-9+#]/g, "");
  return ALIASES[key] ?? key;
}

const firstYear = (period: string) => Number(period.match(/\d{4}/)?.[0]);

export type TechUsage = {
  jobs: typeof experiences;
  projects: typeof projects;
  /** Earliest year it appears in a job or project, if any. */
  since?: number;
};

/** Where a technology appears in the jobs and projects on this site. */
export function techUsage(name: string): TechUsage {
  const key = techKey(name);
  const uses = (list: string[]) => list.some((t) => techKey(t) === key);
  const jobs = experiences.filter((e) => uses(e.technologies) || uses(e.aiAssisted ?? []));
  // A project counts through its tags or through the tools found in its repo.
  const projectList = projects
    .filter((p) => uses(p.technologies) || uses(p.tools ?? []))
    .sort((a, b) => b.year - a.year || b.id - a.id);
  // Repo tools describe today's code, not when it started, so only tags set the "since" year.
  const years = [
    ...jobs.map((j) => firstYear(j.period)),
    ...projectList.filter((p) => uses(p.technologies)).map((p) => p.year),
  ].filter(Boolean);
  return { jobs, projects: projectList, since: years.length ? Math.min(...years) : undefined };
}

// The skill picked in Tech Stack or on a timeline pill, shared by both sections.
let selected: string | null = null;
const listeners = new Set<() => void>();

/** Select a skill, or clear it when the same skill is picked again. */
export function toggleSelectedTech(name: string) {
  selected = selected && techKey(selected) === techKey(name) ? null : name;
  listeners.forEach((l) => l());
}

export function clearSelectedTech() {
  selected = null;
  listeners.forEach((l) => l());
}

export function useSelectedTech(): string | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => selected,
    () => selected,
  );
}
