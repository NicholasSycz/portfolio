import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { PERSONAL_INFO } from "../constants";
import ResumeDocument, { toolbarButton } from "./ResumeDocument";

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
        <ResumeDocument>
          <Link to="/" className={toolbarButton}>
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
        </ResumeDocument>
      </div>
    </div>
  );
};

export default ResumePage;
