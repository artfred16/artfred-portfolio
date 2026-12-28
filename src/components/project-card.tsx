import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  /** Show the technology tags and the whole description. Side projects keep both for their own page, to keep the cards short. */
  showTech?: boolean;
}

export default function ProjectCard({ project, showTech = true }: ProjectCardProps) {
  return (
    <div className="project-card group relative cursor-pointer">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 text-slate-400 hover:text-code-blue transition-colors"
            >
              <i className="fas fa-external-link-alt"></i>
            </a>
          )}
        </div>
        <p className={`text-slate-300 mb-4 ${showTech ? "" : "line-clamp-3"}`} title={showTech ? undefined : project.description}>{project.description}</p>
        {showTech && <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className={`px-2 py-1 rounded text-sm ${
                tech === 'Laravel' ? 'bg-laravel-red/20 text-laravel-red' :
                tech === 'Vue.js' ? 'bg-code-green/20 text-code-green' :
                tech === 'MySQL' ? 'bg-code-blue/20 text-code-blue' :
                tech === 'Stripe' ? 'bg-code-purple/20 text-code-purple' :
                tech === 'WebSocket' ? 'bg-code-yellow/20 text-code-yellow' :
                tech === 'Redis' ? 'bg-code-purple/20 text-code-purple' :
                tech === 'Sanctum' ? 'bg-code-blue/20 text-code-blue' :
                tech === 'OpenAPI' ? 'bg-code-green/20 text-code-green' :
                tech === 'PostgreSQL' ? 'bg-code-purple/20 text-code-purple' :
                tech === 'Pusher' ? 'bg-code-yellow/20 text-code-yellow' :
                tech === 'Socket.io' ? 'bg-code-purple/20 text-code-purple' :
                tech === 'Spatie' ? 'bg-code-blue/20 text-code-blue' :
                tech === 'Filament' ? 'bg-code-green/20 text-code-green' :
                tech === 'Elasticsearch' ? 'bg-code-purple/20 text-code-purple' :
                tech === 'Chart.js' ? 'bg-code-blue/20 text-code-blue' :
                tech === 'MongoDB' ? 'bg-code-green/20 text-code-green' :
                'bg-code-blue/20 text-code-blue'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>}
        <div className="flex items-center justify-between">
          <div className="flex space-x-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 text-slate-400 hover:text-code-blue transition-colors"
              >
                <i className="fab fa-github"></i>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 text-slate-400 hover:text-code-blue transition-colors"
              >
                <i className="fas fa-globe"></i>
              </a>
            )}
          </div>
          {/* Stretched over the whole card, so clicking anywhere opens the project. */}
          <a
            href={`#/projects/${project.slug}`}
            className="text-ocean-primary group-hover:text-ocean-primary/80 transition-colors text-sm font-medium after:absolute after:inset-0 after:content-['']"
          >
            View Details →
          </a>
        </div>
      </div>
    </div>
  );
}
