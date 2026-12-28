import ProjectCard from "@/components/project-card";
import {ScrollToTop} from "@/components/helpers/scroller.tsx";
import {Fragment} from "react";
import {orderedProjects, type PortfolioProject} from "@/lib/project-order";

const ordered = orderedProjects();
const sideProjects = ordered.filter((p) => p.kind === "side");
const clientWork = ordered.filter((p) => p.kind === "client");

function ProjectGroup({id, icon, title, intro, items, link}: {
  id: string;
  icon: string;
  title: string;
  intro: string;
  items: PortfolioProject[];
  link?: { href: string; label: string };
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="flex items-center mb-3">
        <i className={`${icon} text-laravel-red text-xl mr-3`}></i>
        <h3 className="text-2xl font-semibold">{title}</h3>
      </div>
      <p className="text-slate-400 mb-8 max-w-3xl">
        {intro}
        {link && (
          <>
            {" "}
            <a href={link.href} target="_blank" rel="noopener noreferrer"
               className="text-ocean-primary hover:text-ocean-primary/80 transition-colors whitespace-nowrap">
              {link.label}
            </a>
          </>
        )}
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((project) => (
          <ProjectCard key={project.id} project={project} showTech={project.kind === "client"}/>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {

  return (
    <Fragment>
      <ScrollToTop/>
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-slate-400 font-mono">// </span>
              <span className="text-slate-100">Featured Projects</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Work for companies and clients, and my own apps made outside work
            </p>
          </div>

          <div className="space-y-20">
            <ProjectGroup
              id="client-work"
              icon="fas fa-briefcase"
              title="Client Work"
              intro="Production systems I've worked on for companies and clients."
              items={clientWork}
            />
            <ProjectGroup
              id="side-projects"
              icon="fas fa-rocket"
              title="Side Projects"
              intro="My own apps, made outside work from idea to release with AI-assisted development."
              items={sideProjects}
              link={{href: "https://artfred16.github.io/releases/", label: "Downloads and release notes →"}}
            />
          </div>
        </div>
      </section>
    </Fragment>
  );
}
