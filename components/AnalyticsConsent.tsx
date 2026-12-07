import React, { useEffect, useRef, useState } from 'react';
import {
  analyticsChoiceKey, applyAnalyticsChoice, readAnalyticsChoice, saveAnalyticsChoice,
  type AnalyticsChoice,
} from '../analytics';

const choiceButton = 'min-h-11 flex-1 rounded-lg border border-slate-400 px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-500 dark:hover:bg-slate-800';

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(readAnalyticsChoice);
  const [editing, setEditing] = useState(false);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const visible = choice === null || editing;

  useEffect(() => {
    applyAnalyticsChoice(choice);
  }, [choice]);

  useEffect(() => {
    function syncChoice() {
      setChoice(readAnalyticsChoice());
    }
    function onStorage(event: StorageEvent) {
      if (event.key === analyticsChoiceKey || event.key === null) syncChoice();
    }
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) syncChoice();
    }
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  useEffect(() => {
    if (editing) heading.current?.focus({ preventScroll: true });
  }, [editing]);

  function choose(nextChoice: AnalyticsChoice) {
    saveAnalyticsChoice(nextChoice);
    setChoice(nextChoice);
    setEditing(false);
    if (editing) settingsButton.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button type="button" ref={settingsButton} aria-expanded={visible}
        className="text-sm text-emerald-700 dark:text-emerald-400 underline underline-offset-4"
        onClick={() => setEditing(true)}>
        Analytics settings
      </button>
      {visible && (
        <section aria-labelledby="analytics-title"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-sm rounded-2xl border border-slate-300 bg-white p-4 text-left text-slate-900 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:left-auto sm:right-6 sm:bottom-6">
          <h2 id="analytics-title" ref={heading} tabIndex={-1} className="text-base font-semibold">
            Allow Google Analytics?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            I use analytics cookies to count visits and see how people find my portfolio.{' '}
            <a href="/privacy/" className="underline underline-offset-4">Privacy policy</a>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" className={choiceButton} onClick={() => choose('allowed')}>Allow analytics</button>
            <button type="button" className={choiceButton} onClick={() => choose('declined')}>Decline</button>
          </div>
        </section>
      )}
    </>
  );
}
