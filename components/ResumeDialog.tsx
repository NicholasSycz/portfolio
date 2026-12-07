import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import ResumeDocument from "./ResumeDocument";

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
}

const toolbarButton =
  "inline-flex items-center gap-2 rounded-full border border-stone-900/15 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-stone-50/15 dark:text-stone-100 dark:hover:text-emerald-400";

/** Native <dialog> popup: focus is trapped, Esc closes it, and focus returns to the opener on close. */
const ResumeDialog: React.FC<ResumeDialogProps> = ({ open, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [open]);

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby="resume-dialog-title"
      className="resume-dialog"
      onClose={onClose}
      onClick={(e) => {
        // A click that lands on the <dialog> itself (not its content) is a click on the backdrop.
        if (e.target === ref.current) onClose();
      }}
    >
      {open && (
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl border border-stone-900/10 bg-paper dark:border-stone-50/10 dark:bg-ink">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-900/10 px-4 py-3 dark:border-stone-50/10 sm:px-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">Resume</p>
            <div className="flex items-center gap-2">
              <Link to="/resume" className={toolbarButton} id="resume-open-page">
                Open as page <span aria-hidden="true">↗</span>
              </Link>
              <button type="button" onClick={onClose} className={toolbarButton} aria-label="Close resume">
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>
          </div>
          <div className="overflow-y-auto overscroll-contain p-3 sm:p-6">
            <ResumeDocument headingId="resume-dialog-title" />
          </div>
        </div>
      )}
    </dialog>,
    document.body
  );
};

export default ResumeDialog;
