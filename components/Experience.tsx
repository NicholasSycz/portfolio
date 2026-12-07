import React from 'react';
import { WORK_HISTORY } from '../constants';
import { WorkExperience } from '../types';
import SectionHeader from './SectionHeader';

const highlightsFor = (job: WorkExperience) =>
  job.siteHighlights ? job.siteHighlights.map((i) => job.achievements[i]) : job.achievements;

const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-28 md:py-40 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="04" label="Experience" title="Professional" accent="Journey" />

        {/* The gradient line fills as the middle of the viewport moves down the timeline */}
        <div data-scroll="center" className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px bg-stone-900/10 dark:bg-stone-50/10 md:left-[calc(10rem+7px)]"
          />
          <div
            aria-hidden="true"
            className="timeline-fill absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-emerald-400 via-emerald-400 to-amber-400 md:left-[calc(10rem+7px)]"
          />

          <ol className="space-y-14 md:space-y-20">
            {WORK_HISTORY.map((job) => (
              <li key={job.id} data-reveal="right" className="relative pl-10 md:grid md:grid-cols-[10rem_1fr] md:pl-0">
                <span
                  aria-hidden="true"
                  className="timeline-dot absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-stone-400 bg-paper dark:border-stone-600 dark:bg-ink md:left-[10rem]"
                />
                <div className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-stone-500 md:mb-0 md:pr-10 md:pt-1 md:text-right">
                  <span>{job.start}</span>
                  <span className="md:hidden"> — </span>
                  <span className="md:mt-1 md:block">{job.end}</span>
                </div>

                <div className="md:pl-12">
                  <article className="card spotlight group p-6 md:p-8">
                    <h3 className="font-display text-2xl md:text-3xl tracking-tight text-stone-900 transition-colors group-hover:text-emerald-700 dark:text-stone-50 dark:group-hover:text-emerald-400">
                      {job.role}
                    </h3>
                    <p className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-medium text-amber-700 dark:text-amber-400">{job.company}</span>
                      {job.location && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-stone-500">
                          {job.location}
                        </span>
                      )}
                    </p>
                    <p className="leading-relaxed text-stone-600 dark:text-stone-400">{job.description}</p>

                    {highlightsFor(job).length > 0 && (
                      <ul className="mt-5 space-y-2.5">
                        {highlightsFor(job).map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                            <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
