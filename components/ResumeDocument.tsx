import React, { useEffect, useState } from "react";
import { getResumeUrl } from "../resume";

export const toolbarButton =
  "inline-flex items-center gap-2 rounded-full border border-stone-900/15 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-stone-50/15 dark:text-stone-100 dark:hover:text-emerald-400";

const ResumeDocument: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getResumeUrl().then((selected) => {
      if (active) setUrl(selected);
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl border border-stone-900/10 bg-paper dark:border-stone-50/10 dark:bg-ink">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-900/10 px-4 py-3 dark:border-stone-50/10 sm:px-6">
        <h1 id="resume-title" className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">Resume</h1>
        <div className="flex flex-wrap items-center gap-2">
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className={toolbarButton}>
              Open PDF <span aria-hidden="true">↗</span>
            </a>
          )}
          {children}
        </div>
      </div>
      {url ? (
        <object data={url} type="application/pdf" aria-label="Nicholas Sycz’s resume" className="block h-[75dvh] min-h-0 w-full">
          <p className="p-6">Use Open PDF to view or save the resume.</p>
        </object>
      ) : (
        <p role="status" className="p-6">Loading resume…</p>
      )}
    </div>
  );
};

export default ResumeDocument;
