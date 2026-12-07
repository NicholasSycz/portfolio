import React from 'react';
import { EDUCATION_HISTORY, ICONS } from '../constants';
import SectionHeader from './SectionHeader';
import { cssVars } from './SplitText';

const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-28 md:py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          index="03"
          label="Education"
          title="Academic"
          accent="Foundation"
          intro="Computer science, plus a criminology background that taught me to work from evidence."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_HISTORY.map((edu, i) => {
            const isHigher = edu.level === 'higher';
            return (
              <div
                key={edu.id}
                data-reveal={i % 2 === 0 ? 'left' : 'right'}
                style={cssVars({ '--d': (i % 2) * 120 })}
              >
                <article
                  className={`card spotlight group flex h-full flex-col p-8 md:p-10 ${
                    isHigher ? '' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="mb-10 flex items-center justify-between gap-4">
                    <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                          isHigher
                            ? 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
                            : 'border-stone-900/15 text-stone-500 dark:border-stone-50/15'
                        }`}
                      >
                        <ICONS.Academic />
                      </span>
                      {edu.period}
                    </span>
                    {isHigher && (
                      <span className="rounded-full border border-emerald-500/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
                        Collegiate
                      </span>
                    )}
                  </div>

                  <h3 className="mb-2 font-display text-2xl md:text-3xl leading-tight tracking-tight text-stone-900 dark:text-stone-50">
                    {edu.school}
                  </h3>
                  <p
                    className={`mb-6 font-medium ${
                      isHigher ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
                    {edu.degree}
                  </p>

                  <p className="mb-8 flex-grow leading-relaxed text-stone-600 dark:text-stone-400">
                    {edu.description}
                  </p>

                  {edu.highlights && (
                    <ul className="mt-auto flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, h) => (
                        <li
                          key={h}
                          style={cssVars({ '--i': h })}
                          className="chip rounded-full border border-stone-900/15 px-3 py-1 text-xs text-stone-700 dark:border-stone-50/15 dark:text-stone-300"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
