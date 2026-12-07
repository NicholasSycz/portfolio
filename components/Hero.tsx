import React, { useState } from "react";
import { PERSONAL_INFO, ICONS } from "../constants";
import SplitText, { cssVars } from "./SplitText";
import ResumeDialog from "./ResumeDialog";

const socialLink =
  "flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-50/15 text-stone-500 dark:text-stone-400 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400";

const Hero: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  // Plain clicks open the popup; ctrl/cmd/shift/middle-click fall through to the #/resume page.
  const openResume = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setResumeOpen(true);
  };

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const lastName = PERSONAL_INFO.name.split(" ").slice(-1)[0];

  return (
    <section
      id="about"
      data-scroll="exit"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32 pb-28"
    >
      {/* Oversized outlined surname that sinks slower than the page scrolls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center"
      >
        <div
          className="parallax font-display font-bold leading-none text-stroke text-stone-900/10 dark:text-stone-50/[0.07] text-[34vw]"
          style={cssVars({ "--speed": 280 })}
        >
          {lastName}
        </div>
      </div>

      <div className="hero-exit relative z-10 mx-auto w-full max-w-7xl">
        <div
          data-reveal
          className="mb-10 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 px-4 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-emerald-700 dark:text-emerald-400"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for new opportunities
        </div>

        <h1 className="max-w-6xl font-display text-[clamp(2.25rem,5.6vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-stone-900 dark:text-stone-50">
          <SplitText className="block" text="Full-stack engineer for the parts that can't break:" />
          <SplitText
            className="block text-emerald-700 dark:text-emerald-400"
            text="payments, security, and the tests that prove it."
            delay={350}
          />
        </h1>

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-end">
          <p
            data-reveal
            style={cssVars({ "--d": 650 })}
            className="md:col-span-6 text-lg md:text-xl leading-relaxed text-stone-600 dark:text-stone-400"
          >
            I'm{" "}
            <span className="font-semibold text-stone-900 dark:text-stone-50">
              {PERSONAL_INFO.name}
            </span>
, a full-stack software engineer with 7+ years shipping web apps that hold
            up in production — like cutting search time in half at Benco and taking a
            ticketing integration from 3 tests to 250.
          </p>

          <div
            data-reveal
            style={cssVars({ "--d": 800 })}
            className="md:col-span-6 flex flex-wrap items-center gap-4 md:justify-end"
          >
            <a
              href="#projects"
              onClick={scrollTo("projects")}
              className="group inline-flex items-center gap-3 rounded-full bg-stone-900 px-7 py-4 font-semibold text-paper transition-all duration-300 hover:bg-emerald-600 dark:bg-emerald-400 dark:text-ink dark:hover:bg-emerald-300"
            >
              View Projects
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#/resume"
              onClick={openResume}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 rounded-full border border-stone-900/20 px-7 py-4 font-semibold text-stone-900 transition-all duration-300 hover:border-emerald-500 hover:text-emerald-700 dark:border-stone-50/20 dark:text-stone-50 dark:hover:text-emerald-400"
              id="resume-link"
            >
              View Resume
            </a>
          </div>
        </div>

        <div
          data-reveal
          style={cssVars({ "--d": 950 })}
          className="mt-16 flex items-center gap-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-stone-500">Find me</span>
          <span className="h-px w-10 bg-stone-900/20 dark:bg-stone-50/20" />
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className={socialLink}
            id="github-link"
            aria-label="GitHub"
          >
            <ICONS.Github />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={socialLink}
            id="linkedin-link"
            aria-label="LinkedIn"
          >
            <ICONS.Linkedin />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className={socialLink}
            id="email-link"
            aria-label="Email"
          >
            <ICONS.Mail />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500 sm:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="scroll-cue-line relative h-14 w-px bg-stone-900/10 dark:bg-stone-50/10 text-emerald-500" />
      </div>
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
};

export default Hero;
