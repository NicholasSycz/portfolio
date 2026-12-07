import React, { useState } from "react";
import { PROJECTS, ICONS } from "../constants";
import { Project } from "../types";
import SectionHeader from "./SectionHeader";
import { cssVars } from "./SplitText";

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const descriptionLimit = 120;
  const isLongDescription = project.description.length > descriptionLimit;

  return (
    <article className="card spotlight group flex h-full flex-col">
      {/* Image drifts inside its frame as the card scrolls past */}
      <div data-scroll className="relative h-56 shrink-0 overflow-hidden md:h-64">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="parallax-img h-full w-full object-cover grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/10 to-transparent dark:from-ink dark:via-ink/10" />
        <span className="absolute left-6 top-5 rounded-full bg-paper/80 px-3 py-1 font-mono text-xs tracking-[0.2em] text-stone-700 backdrop-blur dark:bg-ink/70 dark:text-stone-300">
          P/{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-grow flex-col p-8">
        <div className="mb-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400"
            >
              {s}
            </span>
          ))}
        </div>

        <h3 className="mb-3 font-display text-2xl md:text-3xl leading-tight tracking-tight text-stone-900 transition-colors group-hover:text-emerald-700 dark:text-stone-50 dark:group-hover:text-emerald-400">
          {project.title}
        </h3>

        <div className="mb-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {isExpanded || !isLongDescription ? (
            <p>{project.description}</p>
          ) : (
            <p>{project.description.slice(0, descriptionLimit)}...</p>
          )}

          {isLongDescription && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
              className="mt-2 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.15em] text-emerald-700 transition-colors hover:text-emerald-500 dark:text-emerald-400"
            >
              {isExpanded ? "See Less" : "See More"}
              <span className={`inline-block transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>▾</span>
            </button>
          )}
        </div>

        <ul className="mb-8 flex-grow space-y-2">
          {project.contributions.map((c, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-stone-600 dark:text-stone-300">
              <span className="mt-2 h-px w-3 shrink-0 bg-emerald-500" />
              <span>{c}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between border-t border-stone-900/10 pt-5 dark:border-stone-50/10">
          {project.github && !project.isProprietary && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              id={`github-link-${project.id}`}
              aria-label={`${project.title} on GitHub`}
            >
              <ICONS.Github />
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link ml-auto inline-flex items-center gap-2 text-sm font-semibold text-stone-900 transition-colors hover:text-emerald-700 dark:text-stone-50 dark:hover:text-emerald-400"
              id={`project-link-${project.id}`}
            >
              Check it out
              <span className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                <ICONS.External />
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative py-28 md:py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="05"
          label="Projects"
          title="Featured Coding"
          accent="Experience"
          intro="A selection of production and personal projects across e-commerce, internal tools, and the web."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              data-reveal
              style={cssVars({ "--d": (i % 2) * 150 })}
              className={i % 2 === 1 ? "md:mt-24" : ""}
            >
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
