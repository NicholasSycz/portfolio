import React from 'react';
import { PERSONAL_INFO } from '../constants';
import AnalyticsConsent from './AnalyticsConsent';
import SplitText from './SplitText';

const Footer: React.FC = () => {
  return (
    <footer className="relative px-6 pt-24 pb-12 print:hidden border-t border-stone-900/10 dark:border-stone-50/10">
      <div className="max-w-7xl mx-auto">
        <SplitText
          as="p"
          text="Hope to hear from you"
          accent="soon!"
          className="font-display text-[clamp(2.5rem,7vw,6rem)] font-medium leading-none tracking-[-0.03em] text-stone-900 dark:text-stone-50"
        />
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          id="footer-email-link"
          className="group mt-8 mb-16 inline-flex items-center gap-3 text-lg md:text-2xl font-medium text-stone-700 transition-colors hover:text-emerald-700 dark:text-stone-300 dark:hover:text-emerald-400"
        >
          {PERSONAL_INFO.email}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
        <div className="flex flex-col gap-4 border-t border-stone-900/10 pt-8 dark:border-stone-50/10 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React & Tailwind.
          </p>
          <div className="space-y-1 md:text-right">
            <p className="text-sm text-stone-600 dark:text-stone-400">
              This portfolio uses Google Analytics.{' '}
              <a href="/privacy/" className="text-emerald-700 dark:text-emerald-400 underline underline-offset-4">
                Privacy policy
              </a>
            </p>
            <AnalyticsConsent />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
