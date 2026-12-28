import {projects} from "@/data/projects";

export type PortfolioProject = (typeof projects)[number];

const newestFirst = (a: PortfolioProject, b: PortfolioProject) => b.year - a.year || b.id - a.id;

/** Projects in the order the Projects page shows them: client work, then side projects, newest first. */
export function orderedProjects(): PortfolioProject[] {
  const sorted = [...projects].sort(newestFirst);
  return [...sorted.filter((p) => p.kind === "client"), ...sorted.filter((p) => p.kind === "side")];
}

/** The projects before and after this one in that order, wrapping at the ends. */
export function neighbours(slug: string): {prev: PortfolioProject; next: PortfolioProject} | null {
  const list = orderedProjects();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1 || list.length < 2) return null;
  return {prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length]};
}
