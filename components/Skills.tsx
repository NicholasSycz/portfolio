import React from "react";
import { SKILL_CATEGORIES } from "../constants";
import SectionHeader from "./SectionHeader";
import { cssVars } from "./SplitText";

const ICON_GLYPHS = ["✦", "⚙", "☁", "⚡", "◈"];
const PRINCIPLES = ["Payment Integrations", "Application Security", "Performance Optimization", "Automated Testing", "Production Troubleshooting"];

const MarqueeRow: React.FC<{ direction: "forward" | "backward"; outlined?: boolean }> = ({
  direction,
  outlined,
}) => (
  <div className={`marquee-row ${direction} flex w-max gap-10 py-2`}>
    {[0, 1, 2].map((copy) =>
      PRINCIPLES.map((word) => (
        <span key={`${copy}-${word}`} className="flex items-center gap-10">
          <span
            className={
              outlined
                ? "font-display font-semibold text-[clamp(2.5rem,7vw,6rem)] text-stroke text-stone-900/40 dark:text-stone-50/30"
                : "font-display text-[clamp(2.5rem,7vw,6rem)] text-stone-900 dark:text-stone-50"
            }
          >
            {word}
          </span>
          <span className="text-2xl text-emerald-500">✦</span>
        </span>
      ))
    )}
  </div>
);

const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative overflow-hidden py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          index="02"
          label="Skills"
          title="Tech Stack &"
          accent="Tools"
          intro="What I've used in production across .NET, PHP, and JavaScript stacks."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={category.name} data-reveal style={cssVars({ "--d": idx * 120 })}>
              <article className="card spotlight group h-full p-8 md:p-10">
                <div className="mb-12 flex items-baseline justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-stone-500">
                    {String(idx + 1).padStart(2, "0")} / {String(SKILL_CATEGORIES.length).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-2xl transition-transform duration-700 group-hover:rotate-[360deg] ${
                      idx % 2 === 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {ICON_GLYPHS[idx] ?? "◈"}
                  </span>
                </div>

                <h3 className="mb-8 font-display text-3xl tracking-tight text-stone-900 dark:text-stone-50">
                  {category.name}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <li
                      key={skill.name}
                      style={cssVars({ "--i": i })}
                      className="chip cursor-default rounded-full border border-stone-900/15 px-4 py-1.5 text-sm text-stone-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-stone-50/15 dark:text-stone-300 dark:hover:text-emerald-400"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Two bands of principles that slide in opposite directions as you scroll */}
      <p className="sr-only">Engineering principles: {PRINCIPLES.join(", ")}.</p>
      <div
        data-scroll
        aria-hidden="true"
        className="-mx-[5vw] mt-28 -rotate-2 select-none border-y border-stone-900/10 py-6 dark:border-stone-50/10"
      >
        <div className="space-y-2">
          <MarqueeRow direction="forward" />
          <MarqueeRow direction="backward" outlined />
        </div>
      </div>
    </section>
  );
};

export default Skills;
