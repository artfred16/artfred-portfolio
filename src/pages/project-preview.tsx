import {useLocation} from "wouter";
import {CSSProperties, Fragment, useCallback, useEffect, useState} from "react";
import {projects} from "@/data/projects";
import {neighbours, type PortfolioProject} from "@/lib/project-order";
import {ImageViewer} from "@/components/image-viewer";
import {ScrollToTop} from "@/components/helpers/scroller.tsx";

/** The site's own blue, for a project without brand colors. */
const FALLBACK: [string, string] = ["hsl(199, 89%, 60%)", "hsl(220, 24%, 11%)"];

const solidButton = "rounded-lg bg-white px-5 py-2.5 font-bold text-slate-900 shadow-lg transition hover:bg-white/90";
const outlineButton = "rounded-lg border border-white/60 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10";

export default function ProjectPreview() {
  const [location, navigate] = useLocation();
  const slug = location.split("/").pop() || "";
  const project = projects.find((p) => p.slug === slug || p.oldSlugs?.includes(slug) || p.id === parseInt(slug));
  const [viewing, setViewing] = useState<number | null>(null);
  const close = useCallback(() => setViewing(null), []);

  // Previous and Next keep this page mounted, so a viewer left open would carry over.
  useEffect(() => setViewing(null), [slug]);

  useEffect(() => {
    if (!project) navigate("/404");
  }, [project, navigate]);
  if (!project) return null;

  const [from, to] = project.brand ?? FALLBACK;
  const accentStyle = {"--accent": `color-mix(in oklab, ${from} 70%, white)`} as CSSProperties;
  const heroIndex = project.gallery.length > 1 ? 1 : 0;
  const heroImage = project.gallery[heroIndex] ?? project.image;
  const around = project.slug ? neighbours(project.slug) : null;

  return (
    <Fragment>
      <ScrollToTop/>
      <div className="min-h-screen bg-ocean-dark pt-[61px] text-slate-100" style={accentStyle}>
        {/* Hero, in the project's own colors */}
        <header className="relative overflow-hidden" style={{background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`}}>
          {/* Keeps white text readable on light brands (amber, orange): even on phones, darker on the text side on desktop. */}
          <div className="pointer-events-none absolute inset-0 bg-black/30 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/50 lg:via-black/25 lg:to-transparent"/>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-70% to-black/25"/>
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div className="min-w-0">
              <nav className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-white/75">
                <a href="/" className="hover:text-white">Home</a>
                <span>/</span>
                <a href="/#projects" className="hover:text-white">Projects</a>
                <span>/</span>
                <span className="text-white">{shortTitle(project.title)}</span>
              </nav>
              <span className="mb-4 inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">
                {project.kind === "client" ? "Client work" : "Side project"}
              </span>
              <h1 className="mb-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl [overflow-wrap:anywhere]">
                {project.title}
              </h1>
              <p className="mb-6 text-lg leading-relaxed text-white/85">{project.description}</p>
              <dl className="mb-5 flex flex-wrap gap-x-8 gap-y-3">
                <Fact label="Role" value={project.role}/>
                {project.duration && <Fact label={project.duration.includes("-") ? "Duration" : "Year"} value={project.duration}/>}
              </dl>
              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-sm font-semibold text-white">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={solidButton}>
                    <i className="fas fa-arrow-up-right-from-square mr-2"/>Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                    <i className="fab fa-github mr-2"/>View Code
                  </a>
                )}
                {!(project.liveUrl && project.githubUrl) && (
                  <a href="/#contact" className={project.liveUrl ? outlineButton : solidButton}>
                    <i className="fas fa-envelope mr-2"/>Discuss this project
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setViewing(heroIndex)}
              aria-label="View this image full size"
              className="block overflow-hidden rounded-2xl bg-white/95 shadow-[0_30px_70px_rgba(0,0,0,0.45)] ring-1 ring-white/20 motion-safe:transition-transform motion-safe:duration-500 lg:[transform:perspective(1400px)_rotateY(-6deg)] lg:hover:[transform:perspective(1400px)_rotateY(0deg)]"
            >
              <img src={heroImage} alt={`${project.title} screenshot`} className="mx-auto max-h-[420px] w-full object-contain"/>
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-6 pb-16 pt-10">
          {/* Every image, shown whole */}
          <div className="mb-12 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {project.gallery.map((image, i) => (
              <button
                key={image}
                type="button"
                onClick={() => setViewing(i)}
                aria-label={`View image ${i + 1} of ${project.gallery.length}`}
                className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-ocean-outline bg-ocean-surface transition hover:border-[color:var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]"
              >
                <img src={image} alt="" loading="lazy" className="max-h-full max-w-full object-contain"/>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 [overflow-wrap:anywhere]">
            <div className="lg:col-span-2">
              <Label>Overview</Label>
              <p className="mb-12 text-[17px] leading-relaxed text-slate-300">{project.longDescription}</p>

              {project.sister && <Sister app={project.sister}/>}

              <Label>Key features</Label>
              <div className="mb-12 grid gap-3 md:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 rounded-xl border border-ocean-outline bg-ocean-surface px-4 py-3.5 text-slate-200">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[color:color-mix(in_srgb,var(--accent)_16%,transparent)] text-[color:var(--accent)]">
                      <i className="fas fa-check text-sm"/>
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Label>Technical challenges</Label>
              <ol>
                {project.challenges.map((challenge, i) => (
                  <li key={challenge} className="flex items-start gap-5 border-t border-ocean-outline py-4 text-slate-300">
                    <span className="min-w-[2.25rem] font-mono text-2xl font-bold leading-none text-[color:var(--accent)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-0.5">{challenge}</span>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="self-start rounded-2xl border border-ocean-outline bg-ocean-surface p-6 lg:sticky lg:top-24">
              {project.tools && project.tools.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.1em] text-slate-400">Tools &amp; infrastructure</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="rounded-full bg-slate-700/50 px-3 py-1 text-sm text-slate-300">{tool}</span>
                    ))}
                  </div>
                </div>
              )}
              <a href="/#contact" className="block rounded-lg bg-[color:var(--accent)] px-4 py-3 text-center font-bold text-slate-950 transition hover:opacity-90">
                <i className="fas fa-envelope mr-2"/>Discuss this project
              </a>
            </aside>
          </div>

          {around && (
            <nav aria-label="More projects" className="mt-16 grid gap-4 md:grid-cols-2">
              <Neighbour project={around.prev} direction="prev"/>
              <Neighbour project={around.next} direction="next"/>
            </nav>
          )}
        </div>
      </div>

      <ImageViewer images={project.gallery} index={viewing} title={project.title} onClose={close} onIndex={setViewing}/>
    </Fragment>
  );
}

/** "Catsnip — Screenshot & Annotate" → "Catsnip", for the breadcrumb and the Previous/Next cards. */
function shortTitle(title: string) {
  return title.split(" — ")[0];
}

function Fact({label, value}: {label: string; value: string}) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.08em] text-white/65">{label}</dt>
      <dd className="mt-0.5 font-semibold text-white">{value}</dd>
    </div>
  );
}

function Label({children}: {children: string}) {
  return <h2 className="mb-3 text-[13px] font-bold uppercase tracking-[0.12em] text-[color:var(--accent)]">{children}</h2>;
}

/** Another app that belongs to this project, with its own page to visit. */
function Sister({app}: {app: NonNullable<PortfolioProject["sister"]>}) {
  return (
    <section className="mb-12 overflow-hidden rounded-2xl border border-ocean-outline bg-ocean-surface">
      <img src={app.image} alt={app.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover"/>
      <div className="p-6">
        <Label>Also in the browser</Label>
        <h3 className="text-2xl font-bold text-white">{app.name}</h3>
        <p className="mb-4 mt-1 text-slate-400">{app.tagline}</p>
        <p className="mb-5 leading-relaxed text-slate-300">{app.description}</p>
        <ul className="mb-5 grid gap-x-6 gap-y-2 md:grid-cols-2">
          {app.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-slate-200">
              <i className="fas fa-check mt-1 text-sm text-[color:var(--accent)]"/>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mb-6 flex flex-wrap gap-2">
          {app.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-slate-700/50 px-3 py-1 text-sm text-slate-300">{tech}</span>
          ))}
        </div>
        <a href={app.url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-[color:var(--accent)] px-5 py-3 font-bold text-slate-950 transition hover:opacity-90">
          <i className="fas fa-arrow-up-right-from-square mr-2"/>See {app.name}
        </a>
      </div>
    </section>
  );
}

/** A link to the project before or after, in that project's colors over one of its screenshots. */
function Neighbour({project, direction}: {project: PortfolioProject; direction: "prev" | "next"}) {
  const next = direction === "next";
  const [from, to] = project.brand ?? FALLBACK;
  // A screenshot, not the cover: the cover's own title would show through behind the label.
  const picture = project.gallery[1] ?? project.image;
  return (
    <a href={`#/projects/${project.slug}`} className="group relative block h-40 overflow-hidden rounded-2xl border border-ocean-outline">
      <img src={picture} alt="" loading="lazy" className={`absolute inset-y-0 h-full w-2/3 object-cover transition duration-300 group-hover:scale-105 ${next ? "left-0" : "right-0"}`}/>
      <div className="absolute inset-0" style={{background: `linear-gradient(${next ? "270deg" : "90deg"}, ${to} 0%, ${to} 30%, color-mix(in srgb, ${from} 55%, transparent) 70%, transparent 100%)`}}/>
      <div className={`relative flex h-full flex-col justify-end p-5 ${next ? "items-end text-right" : ""}`}>
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/90">
          {next ? <>Next <i className="fas fa-arrow-right ml-1"/></> : <><i className="fas fa-arrow-left mr-1"/> Previous</>}
        </span>
        <span className="text-xl font-bold text-white">{shortTitle(project.title)}</span>
      </div>
    </a>
  );
}
