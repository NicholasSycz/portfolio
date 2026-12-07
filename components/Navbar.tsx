import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "../constants";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("about");

  const nameParts = PERSONAL_INFO.name.split(" ");
  const firstName = nameParts[0] || PERSONAL_INFO.name;
  const lastInitial =
    nameParts.length > 1 ? nameParts[nameParts.length - 1].charAt(0) : "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the link for whichever section crosses the middle of the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "nav-solid py-3" : "py-6"
      }`}
    >
      <div
        aria-hidden="true"
        className="page-progress absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-emerald-400 to-amber-400"
      />
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#about" onClick={scrollTo("about")} className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/20 dark:border-stone-50/20 font-display text-sm font-semibold text-stone-900 dark:text-stone-50 transition-transform duration-700 group-hover:rotate-[360deg]">
            {firstName.charAt(0)}
            {lastInitial}
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="hidden sm:block font-display text-xl tracking-tight text-stone-900 dark:text-stone-50">
            {firstName}
            {lastInitial && ` ${lastInitial}`}
            <span className="text-emerald-500">.</span>
          </span>
        </a>

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="hidden md:flex gap-7 font-mono text-[11px] uppercase tracking-[0.2em]">
            {SECTIONS.map(({ id, label }, i) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={scrollTo(id)}
                aria-current={active === id ? "true" : undefined}
                className={`group relative py-1 transition-colors ${
                  active === id
                    ? "text-stone-900 dark:text-stone-50"
                    : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-50"
                }`}
              >
                <span className="mr-1.5 text-emerald-700 dark:text-emerald-400">0{i + 1}</span>
                {label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-emerald-500 transition-transform duration-500 ${
                    active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </div>

          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/15 dark:border-stone-50/15 text-stone-700 dark:text-amber-300 transition-all duration-500 hover:rotate-45 hover:border-emerald-500"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
