import { projects } from "@/data/projects.ts";
import { experiences } from "@/data/experience";
import { orderedProjects, type PortfolioProject } from "@/lib/project-order";

const thisYear = new Date().getFullYear();
const firstYear = Math.min(...experiences.map((e) => parseInt(e.period.match(/\d{4}/)?.[0] ?? `${thisYear}`)));
/** Rounded down to five, so the number stays honest between birthdays: "10+" from 10 to 14 years. */
const yearsBuilding = Math.max(1, Math.floor((thisYear - firstYear) / 5) * 5);
const companies = new Set(experiences.filter((e) => !e.company.startsWith("Side projects")).map((e) => e.company)).size;
const sideProjectCount = projects.filter((p) => p.kind === "side").length;

const stats = [
  { value: `${yearsBuilding}+`, label: "years building" },
  { value: `${companies}`, label: "companies" },
  { value: `${projects.length}`, label: "projects" },
  { value: `${sideProjectCount}`, label: "apps of my own" },
];

// Every cover, split into two columns that drift in opposite directions.
const covers = orderedProjects();
const columns = [covers.filter((_, i) => i % 2 === 0), covers.filter((_, i) => i % 2 === 1)];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Cover({ project, className = "" }: { project: PortfolioProject; className?: string }) {
  return (
    <a
      href={`#/projects/${project.slug}`}
      className={`block overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/10 transition hover:ring-2 hover:ring-white/60 ${className}`}
      aria-label={project.title}
      tabIndex={-1}
    >
      <img src={project.image} alt="" loading="lazy" className="block w-full" />
    </a>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_500px_at_10%_90%,rgba(167,139,250,0.14),transparent_60%)]" />

      {/* The wall of covers, on large screens. Decorative: the same projects are listed further down. */}
      <div aria-hidden="true" className="absolute -right-32 -top-24 hidden h-[130%] w-[780px] rotate-[-12deg] grid-cols-2 gap-5 lg:grid">
        {columns.map((list, c) => (
          <div key={c} className="group overflow-hidden">
            <div
              className={`flex flex-col gap-5 motion-reduce:animate-none group-hover:[animation-play-state:paused] ${c === 0 ? "animate-wall-up" : "-mt-32 animate-wall-down"}`}
            >
              {[...list, ...list].map((p, i) => (
                <Cover key={`${p.slug}-${i}`} project={p} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,var(--ocean-dark)_0%,var(--ocean-dark)_40%,color-mix(in_srgb,var(--ocean-dark)_60%,transparent)_55%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 lg:block bg-gradient-to-b from-ocean-dark to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 lg:block bg-gradient-to-t from-ocean-dark to-transparent" />

      <div className="container relative z-10 mx-auto max-w-6xl px-6 py-12">
        <div className="max-w-xl">
          <p className="mb-5 flex items-center gap-3 font-mono text-sm text-ocean-primary">
            <span className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.2)]" />
            Full Stack Developer · Laravel &amp; Vue.js · Philippines
          </p>
          <p className="mb-3 text-xl font-semibold text-slate-400">Hi, I'm Artfred Dela Cruz</p>
          <h1 className="mb-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-6xl">
            I build the web apps that{" "}
            <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              run real businesses.
            </span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-300">
            Laravel and Vue.js developer behind online stores, ERPs, payment platforms and admin tools. Outside work, I make
            and release my own apps for desktop, mobile and Chrome.
          </p>

          <dl className="mb-9 grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:flex-wrap">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-extrabold tracking-tight text-white">{s.value}</dd>
                <dd className="text-sm text-slate-400" aria-hidden="true">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => scrollTo("projects")} className="btn-primary">
              See my work
            </button>
            <button onClick={() => scrollTo("contact")} className="btn-secondary">
              Get in touch
            </button>
            <div className="ml-2 flex gap-5 text-xl text-slate-400">
              <a href="https://github.com/artfred16" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
                <i className="fab fa-github" />
              </a>
              <a href="https://www.linkedin.com/in/artfred-dela-cruz-983437177" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
                <i className="fab fa-linkedin" />
              </a>
              <a href="mailto:artfred16delacruz@gmail.com" aria-label="Email" className="hover:text-white">
                <i className="fas fa-envelope" />
              </a>
            </div>
          </div>
        </div>

        {/* On phones and tablets, the covers scroll sideways under the text. */}
        <div aria-hidden="true" className="-mx-6 mt-12 overflow-hidden lg:hidden">
          <div className="flex w-max gap-4 px-6 animate-marquee motion-reduce:animate-none">
            {[...covers, ...covers].map((p, i) => (
              <Cover key={`${p.slug}-${i}`} project={p} className="w-64 flex-shrink-0 sm:w-80" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
