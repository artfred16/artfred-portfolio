import { Fragment, useEffect, useState } from "react";
import { techGroups, Tech } from "@/data/tech-stack.ts";
import { clearSelectedTech, techKey, techUsage, toggleSelectedTech, useSelectedTech } from "@/lib/tech.ts";

// Renders the remote logo, falling back to the Font Awesome icon if the image fails to load.
function TechIcon({ item, size = "w-6 h-6", text = "text-xl" }: { item: Tech; size?: string; text?: string }) {
  const [failed, setFailed] = useState(false);
  if (item.imageIcon && !failed) {
    return (
      <img
        src={item.imageIcon}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${size} object-contain shrink-0`}
      />
    );
  }
  return <i className={`${item.icon} ${text} ${item.color} shrink-0 w-6 text-center`} aria-hidden="true"></i>;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function SkillChip({ item, selected }: { item: Tech; selected: boolean }) {
  const usage = techUsage(item.name);
  const count = usage.jobs.length + usage.projects.length;
  const base = "inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-sm transition-colors";

  // A skill with no matching role or project has nothing to show, so it keeps linking to its site.
  if (count === 0) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Visit ${item.name}`}
        className={`${base} border-transparent bg-slate-700/20 text-slate-300 hover:border-slate-500 hover:text-slate-100`}
      >
        <TechIcon item={item} size="w-5 h-5" text="text-base" />
        {item.name}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleSelectedTech(item.name)}
      aria-pressed={selected}
      aria-label={`${item.name}: used in ${count} roles and projects`}
      title={`See where I've used ${item.name}`}
      className={`${base} ${
        selected
          ? "border-ocean-primary bg-ocean-primary/15 text-slate-100"
          : "border-transparent bg-slate-700/20 text-slate-300 hover:border-ocean-primary/60 hover:text-slate-100"
      }`}
    >
      <TechIcon item={item} size="w-5 h-5" text="text-base" />
      {item.name}
      <span className={`text-xs font-mono ${selected ? "text-ocean-primary" : "text-slate-500"}`}>{count}</span>
    </button>
  );
}

function SkillPanel({ item }: { item: Tech }) {
  const usage = techUsage(item.name);
  const host = new URL(item.url).hostname.replace(/^www\./, "");
  const summary = [
    usage.since && `Since ${usage.since}`,
    usage.jobs.length && plural(usage.jobs.length, "role"),
    usage.projects.length && plural(usage.projects.length, "project"),
  ].filter(Boolean);

  return (
    <div
      role="region"
      aria-live="polite"
      aria-label={`Where I've used ${item.name}`}
      className="col-span-full rounded-xl border border-ocean-primary/40 bg-ocean-surface p-5 md:p-6 animate-in fade-in slide-in-from-top-2 duration-300"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
        <TechIcon item={item} size="w-9 h-9" text="text-3xl" />
        <div className="mr-auto">
          <h4 className="text-xl font-semibold text-slate-100">{item.name}</h4>
          <p className="text-sm text-slate-400 font-mono">{summary.join(" · ")}</p>
        </div>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-ocean-primary hover:text-ocean-primary/80 transition-colors"
        >
          {host} <i className="fas fa-arrow-up-right-from-square text-xs"></i>
        </a>
        <button
          type="button"
          onClick={clearSelectedTech}
          className="text-slate-400 hover:text-slate-100 transition-colors w-8 h-8 rounded-md hover:bg-slate-700/50"
          aria-label="Close"
        >
          <i className="fas fa-xmark"></i>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {usage.jobs.length > 0 && (
          <div>
            <h5 className="text-xs uppercase tracking-wider text-slate-500 mb-3">Roles</h5>
            <ul className="space-y-2.5">
              {usage.jobs.map((job) => (
                <li key={job.id} className="flex items-start gap-3">
                  <span className={`mt-1 w-6 h-6 shrink-0 rounded-full ${job.color} flex items-center justify-center`}>
                    <i className={`${job.icon} text-white text-[10px]`}></i>
                  </span>
                  <div>
                    <p className="text-slate-200 leading-snug">{job.title}</p>
                    <p className="text-sm text-slate-400">
                      {job.company} · <span className="font-mono">{job.period}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {usage.projects.length > 0 && (
          <div>
            <h5 className="text-xs uppercase tracking-wider text-slate-500 mb-3">Projects</h5>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {usage.projects.map((p) => (
                <li key={p.id}>
                  <a href={`#/projects/${p.slug}`} className="group block">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="w-full aspect-[2.05] object-cover rounded-md border border-ocean-outline group-hover:border-ocean-primary transition-colors"
                    />
                    <span className="block mt-1.5 text-sm text-slate-300 group-hover:text-ocean-primary transition-colors leading-snug">
                      {p.title.split(" — ")[0]}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Skills() {
  const selected = useSelectedTech();

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && clearSelectedTech();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const isSelected = (item: Tech) => !!selected && techKey(selected) === techKey(item.name);

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-slate-400 font-mono">// </span>
            <span className="text-slate-100">Tech Stack</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The technologies and tools I use to bring ideas to life. Pick one to see the roles and projects where
            I've used it.
          </p>
        </div>

        {/* Dense packing puts an open panel on the row right under its card, at any column count. */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-flow-row-dense gap-5">
          {techGroups.map((group) => {
            const open = group.items.find(isSelected);
            return (
              <Fragment key={group.title}>
                <div
                  className={`rounded-xl p-5 border ${
                    group.aiAssisted
                      ? "border-dashed border-ocean-outline bg-transparent"
                      : "border-ocean-outline bg-ocean-surface/40"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <i className={`${group.icon} ${group.aiAssisted ? "text-slate-400" : "text-laravel-red"}`}></i>
                    <h3 className="font-semibold text-slate-100 mr-auto">{group.title}</h3>
                    <span className="text-xs font-mono text-slate-500">{group.items.length}</span>
                  </div>
                  {group.note && <p className="text-sm text-slate-400 -mt-2 mb-4">{group.note}</p>}
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <SkillChip key={item.name} item={item} selected={isSelected(item)} />
                    ))}
                  </div>
                </div>
                {open && <SkillPanel item={open} />}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
