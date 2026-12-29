import Logo from "@/components/logo";
import { BRAND_GRADIENT, RELEASES_URL, SITE_NAME, useGoToSection } from "@/lib/site";

const SECTION_LINKS = [
  { id: "skills", label: "Tech Stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { label: "Email", href: "mailto:artfred16delacruz@gmail.com", icon: "fas fa-envelope" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/artfred-dela-cruz-983437177", icon: "fab fa-linkedin-in" },
  { label: "GitHub", href: "https://github.com/artfred16", icon: "fab fa-github" },
];

// The contact band sits right above this, so the footer stays small: who, where to go, and back to top.
export default function Footer() {
  const goTo = useGoToSection();

  return (
    <footer className="relative bg-ocean-dark px-6 pt-12 pb-8">
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-px ${BRAND_GRADIENT} opacity-70`}></div>
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_auto] md:items-start">
          <div>
            <Logo full />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Full stack developer in the Philippines, building Laravel and Vue.js apps for real businesses, and my
              own apps on the side.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
              {SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => goTo(link.id)}
                    className="text-slate-400 hover:text-slate-100 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-slate-100 transition-colors"
                >
                  My apps <i className="fas fa-arrow-up-right-from-square text-[10px] ml-0.5" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid w-10 h-10 place-items-center rounded-full border border-ocean-outline text-slate-400 transition hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-100"
                >
                  <i className={s.icon} aria-hidden="true"></i>
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-100 transition-colors"
            >
              Back to top <i className="fas fa-arrow-up text-xs" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ocean-outline/60 pt-6 text-xs text-slate-500 font-mono sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SITE_NAME}
          </span>
          <span>Built with React, TypeScript and Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
