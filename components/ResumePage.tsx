import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { PERSONAL_INFO } from "../constants";
import ResumeDocument from "./ResumeDocument";

const toolbarButton =
  "inline-flex items-center gap-2 rounded-full border border-stone-900/15 px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-stone-50/15 dark:text-stone-100 dark:hover:text-emerald-400";

const ResumePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = `Resume | ${PERSONAL_INFO.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="px-4 pb-16 pt-8 md:pt-12 print:p-0">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link to="/" className={toolbarButton}>
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
          <button type="button" onClick={() => window.print()} className={toolbarButton} id="resume-print">
            Print / Save as PDF
          </button>
        </div>
        <ResumeDocument />
      </div>
    </div>
  );
};

export default ResumePage;
