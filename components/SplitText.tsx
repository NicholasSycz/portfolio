import React from "react";

/** Lets CSS custom properties (e.g. `--d` for reveal delay) be passed through `style`. */
export const cssVars = (vars: Record<string, string | number>) => vars as React.CSSProperties;

interface SplitTextProps {
  text: string;
  /** Words appended after `text` in the accent colour. */
  accent?: string;
  className?: string;
  accentClassName?: string;
  /** Extra delay in ms before the first word animates. */
  delay?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}

/** Renders text whose words slide up out of a mask, one after another, when revealed. */
const SplitText: React.FC<SplitTextProps> = ({
  text,
  accent,
  className = "",
  accentClassName = "text-emerald-700 dark:text-emerald-400",
  delay = 0,
  as: Tag = "span",
}) => {
  const words = text.split(" ").map((w) => ({ w, accent: false }));
  if (accent) words.push(...accent.split(" ").map((w) => ({ w, accent: true })));

  return (
    <Tag data-reveal="split" className={className} style={cssVars({ "--d": delay })}>
      <span className="sr-only">{accent ? `${text} ${accent}` : text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <React.Fragment key={i}>
            <span className="split-word">
              <span className={word.accent ? accentClassName : undefined} style={cssVars({ "--i": i })}>
                {word.w}
              </span>
            </span>
            {i < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
};

export default SplitText;
