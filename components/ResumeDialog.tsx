import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import ResumeDocument, { toolbarButton } from "./ResumeDocument";

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
}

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
      aria-labelledby="resume-title"
      className="resume-dialog"
      onClose={onClose}
      onClick={(e) => {
        // A click that lands on the <dialog> itself (not its content) is a click on the backdrop.
        if (e.target === ref.current) onClose();
      }}
    >
      {open && (
        <ResumeDocument>
          <button type="button" onClick={onClose} className={toolbarButton} aria-label="Close resume">
            Close <span aria-hidden="true">✕</span>
          </button>
        </ResumeDocument>
      )}
    </dialog>,
    document.body
  );
};

export default ResumeDialog;
