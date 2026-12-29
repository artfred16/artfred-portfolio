import { useHashLocation } from "wouter/use-hash-location";

/** Full name, for the footer and copyright line. */
export const SITE_NAME = "Artfred Dela Cruz";

/** Short name beside the logo in the header. Swap for a domain name once one is owned. */
export const SHORT_NAME = "Artfred";

/** The site's signature gradient, shared by the header button, logo tile, footer line and contact band. */
export const BRAND_GRADIENT = "bg-[linear-gradient(135deg,#0ea5e9_0%,#6d5df6_55%,#c0398f_100%)]";

export const RELEASES_URL = "https://artfred16.github.io/releases/";

/** Section ids on the home page, top to bottom. */
export const SECTIONS = ["home", "skills", "experience", "projects", "contact"] as const;

const HEADER_OFFSET = 72;

function scrollToId(id: string) {
  if (id === "home") return window.scrollTo({ top: 0, behavior: "smooth" });
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: "smooth" });
}

/** Returns a function that scrolls to a home-page section, going home first from any other page. */
export function useGoToSection() {
  const [location, navigate] = useHashLocation();
  return (id: string) => {
    if (location === "/") return scrollToId(id);
    navigate("/");
    if (id === "home") return;
    // Home scrolls itself to the top when it mounts; wait for the section to exist, then scroll past that.
    let tries = 0;
    const wait = () => {
      if (document.getElementById(id)) setTimeout(() => scrollToId(id), 60);
      else if (++tries < 60) requestAnimationFrame(wait);
    };
    requestAnimationFrame(wait);
  };
}
