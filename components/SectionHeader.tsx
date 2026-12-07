import React from "react";
import SplitText, { cssVars } from "./SplitText";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  accent?: string;
  intro?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ index, label, title, accent, intro }) => (
  <header className="mb-16 md:mb-24 grid gap-8 md:grid-cols-12 md:items-end">
    <div className="md:col-span-8">
      <div
        data-reveal
        className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-stone-500 dark:text-stone-400"
      >
        <span className="text-emerald-700 dark:text-emerald-400">{index}</span>
        <span data-reveal="line" className="h-px w-12 bg-current" style={cssVars({ "--d": 200 })} />
        <span>{label}</span>
      </div>
      <SplitText
        as="h2"
        text={title}
        accent={accent}
        className="font-display text-[clamp(2.25rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.02em] text-stone-900 dark:text-stone-50"
      />
    </div>
    {intro && (
      <p
        data-reveal
        style={cssVars({ "--d": 300 })}
        className="md:col-span-4 leading-relaxed text-stone-600 dark:text-stone-400"
      >
        {intro}
      </p>
    )}
  </header>
);

export default SectionHeader;
