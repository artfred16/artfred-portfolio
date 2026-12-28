import { ContactInfo } from "@/lib/types";
import { Fragment, useState } from "react";
import { ScrollToTop } from "@/components/helpers/scroller.tsx";

const contactInfo: ContactInfo = {
  email: "artfred16delacruz@gmail.com",
  phone: "+639154563216",
  linkedin: "https://www.linkedin.com/in/artfred-dela-cruz-983437177",
  github: "https://github.com/artfred16",
};

const phoneShown = "+63 915 456 3216";

const linkButton =
  "flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold text-white transition hover:bg-white/20";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard access (old browser or blocked): the address is on screen and the Email button still works.
    }
  };

  return (
    <Fragment>
      <ScrollToTop />
      <section id="contact" className="px-6 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="relative grid items-center gap-10 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0ea5e9_0%,#6d5df6_55%,#c0398f_100%)] px-6 py-12 sm:px-12 md:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:px-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_0%_0%,rgba(255,255,255,0.22),transparent_60%)]" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-sm font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_0_4px_rgba(74,222,128,0.25)]" />
                Open to new opportunities
              </span>
              <h2 className="mb-5 mt-4 text-5xl font-extrabold leading-none tracking-tight text-white md:text-6xl">
                Let's build
                <br />
                something.
              </h2>
              <p className="max-w-lg text-lg leading-relaxed text-white/90">
                Need a Laravel and Vue.js developer for your team, or have a project in mind? Send me a message and I'll
                get back to you.
              </p>
            </div>

            <div className="relative rounded-2xl border border-white/20 bg-slate-950/55 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-white/65">Email me</p>
              <div className="mb-5 mt-2 flex flex-wrap items-center justify-between gap-3">
                <a href={`mailto:${contactInfo.email}`} className="font-mono text-sm font-semibold text-white [overflow-wrap:anywhere] hover:underline sm:text-base">
                  {contactInfo.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="whitespace-nowrap rounded-lg bg-white px-3 py-2 text-sm font-bold text-slate-900 transition hover:bg-white/90"
                >
                  <i className={`${copied ? "fas fa-check" : "far fa-copy"} mr-1.5`} />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a href={`mailto:${contactInfo.email}`} className={linkButton}>
                  <i className="fas fa-envelope" />
                  Email
                </a>
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className={linkButton}>
                  <i className="fab fa-linkedin" />
                  LinkedIn
                </a>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className={linkButton}>
                  <i className="fab fa-github" />
                  GitHub
                </a>
              </div>
              <a href={`tel:${contactInfo.phone}`} className="mt-4 inline-block text-sm text-white/65 hover:text-white">
                <i className="fas fa-phone mr-2" />
                {phoneShown}
              </a>
              <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
}
