import { useEffect, useState } from "react";
import { useHashLocation } from "wouter/use-hash-location";
import Logo from "@/components/logo";
import { BRAND_GRADIENT, SECTIONS, useGoToSection } from "@/lib/site";

// Home is the logo and Contact is the button, so only these sit in the link row.
const LINKS = [
  { id: "skills", label: "Tech Stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [location] = useHashLocation();
  const goTo = useGoToSection();

  useEffect(() => {
    // Other pages: light up the section they belong to (a project page belongs to Projects).
    if (location !== "/") {
      const first = location.split("/")[1];
      setActive((SECTIONS as readonly string[]).includes(first) ? first : "");
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (location !== "/") return;
      const y = window.scrollY + 120;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActive(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  useEffect(() => setMenuOpen(false), [location]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    goTo(id);
  };

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-ocean-dark/90 border-ocean-outline shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]"
          : "bg-ocean-dark/40 border-transparent"
      }`}
    >
      <div className={`container mx-auto px-6 transition-all duration-300 ${scrolled ? "py-2.5" : "py-4"}`}>
        <div className="flex items-center justify-between gap-6">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-primary"
            aria-label="Home"
          >
            <Logo compact={scrolled} />
          </a>

          {/* Wide screens: links with a gradient underline under the current section, then the button. */}
          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((link) => {
              const on = active === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  aria-current={on ? "location" : undefined}
                  className={`group relative py-1 text-sm font-medium transition-colors ${
                    on ? "text-slate-100" : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full ${BRAND_GRADIENT} origin-left transition-transform duration-300 ${
                      on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 opacity-60"
                    }`}
                  ></span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => go("contact")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white ${BRAND_GRADIENT} shadow-[0_8px_24px_-10px_rgba(109,93,246,0.9)] transition hover:brightness-110 hover:-translate-y-px`}
            >
              Get in touch
              <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden w-10 h-10 -mr-2 rounded-lg text-slate-300 hover:text-slate-100 hover:bg-slate-700/40"
          >
            <i className={`fas ${menuOpen ? "fa-xmark" : "fa-bars"} text-xl`} aria-hidden="true"></i>
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="md:hidden mt-3 pb-3 pt-3 border-t border-ocean-outline animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-2 py-3 text-left transition-colors ${
                    active === link.id ? "text-slate-100" : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-5 w-1 rounded-full ${active === link.id ? BRAND_GRADIENT : "bg-transparent"}`}
                  ></span>
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => go("contact")}
                className={`mt-3 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 font-semibold text-white ${BRAND_GRADIENT}`}
              >
                Get in touch
                <i className="fas fa-arrow-right text-xs" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
