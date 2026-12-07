
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import AnalyticsConsent from './AnalyticsConsent';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex justify-center items-center">
        <div className="space-y-2 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React & Tailwind.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            This portfolio uses Google Analytics.{' '}
            <a href="/privacy/" className="text-emerald-700 dark:text-emerald-400 underline underline-offset-4">
              Privacy policy
            </a>
          </p>
          <AnalyticsConsent />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
