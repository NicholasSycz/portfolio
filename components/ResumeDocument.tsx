import React from "react";
import { PERSONAL_INFO, RESUME, SKILL_CATEGORIES, WORK_HISTORY } from "../constants";

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mt-8">
    <h2 className="resume-keep-with-next mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-700">
      {title}
      <span aria-hidden="true" className="h-px flex-1 bg-stone-200" />
    </h2>
    {children}
  </section>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="resume-bullets mt-2 space-y-1.5">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3 text-[13.5px] leading-relaxed text-stone-700">
        <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 shrink-0 bg-emerald-600" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

/** The combined resume, styled as a white sheet so it reads (and prints) like a document in either theme. */
const ResumeDocument: React.FC<{ headingId?: string }> = ({ headingId }) => (
  <article className="resume-sheet rounded-xl bg-white p-7 text-stone-800 shadow-2xl sm:p-10 md:p-14">
    <header className="border-b border-stone-200 pb-6">
      <h1 id={headingId} className="font-display text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">
        {RESUME.fullName}
      </h1>
      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-700">{RESUME.title}</p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-600">
        <li>
          <a className="hover:text-emerald-700" href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
        </li>
        <li>
          <a className="hover:text-emerald-700" href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">
            {displayUrl(PERSONAL_INFO.linkedin)}
          </a>
        </li>
        <li>
          <a className="hover:text-emerald-700" href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">
            {displayUrl(PERSONAL_INFO.github)}
          </a>
        </li>
      </ul>
    </header>

    <Section title="Summary">
      <p className="text-[13.5px] leading-relaxed text-stone-700">{RESUME.summary}</p>
    </Section>

    <Section title="Technical Skills">
      <dl className="grid gap-x-6 gap-y-2 text-[13.5px] sm:grid-cols-[12rem_1fr]">
        {SKILL_CATEGORIES.map((category) => (
          <React.Fragment key={category.name}>
            <dt className="font-semibold text-stone-900">{category.name}</dt>
            <dd className="mb-2 text-stone-700 sm:mb-0">{category.skills.map((s) => s.name).join(", ")}</dd>
          </React.Fragment>
        ))}
      </dl>
    </Section>

    <Section title="Experience">
      <div className="space-y-7">
        {WORK_HISTORY.map((job) => (
          <div key={job.id}>
            <div className="resume-keep-with-next">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold text-stone-900">{job.role}</h3>
                <span className="font-mono text-xs text-stone-500">
                  {job.start} – {job.end}
                </span>
              </div>
              <p className="text-sm text-stone-600">
                <span className="font-medium text-amber-700">{job.company}</span>
                {job.location && <span> · {job.location}</span>}
              </p>
            </div>
            <Bullets items={job.achievements} />
          </div>
        ))}
      </div>
    </Section>

    <Section title="Projects">
      <div className="space-y-5">
        {RESUME.projects.map((project) => (
          <div key={project.name}>
            <div className="resume-keep-with-next flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold text-stone-900">{project.name}</h3>
              {project.link ? (
                <a
                  className="font-mono text-xs text-stone-500 hover:text-emerald-700"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {displayUrl(project.link)}
                </a>
              ) : (
                <span className="font-mono text-xs text-stone-500">{project.note}</span>
              )}
            </div>
            <Bullets items={project.bullets} />
          </div>
        ))}
      </div>
    </Section>

    <Section title="Education">
      <div className="space-y-2">
        {RESUME.education.map((edu) => (
          <div key={edu.school} className="flex flex-wrap items-baseline justify-between gap-x-4 text-[13.5px]">
            <p className="text-stone-700">
              <span className="font-semibold text-stone-900">{edu.school}</span> · {edu.credential}
            </p>
            <span className="font-mono text-xs text-stone-500">{edu.date}</span>
          </div>
        ))}
      </div>
    </Section>
  </article>
);

export default ResumeDocument;
