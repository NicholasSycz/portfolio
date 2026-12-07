import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from './components/Education';
import Footer from "./components/Footer";
import Projects from './components/Projects';
import ScrollEffects from './components/ScrollEffects';
import ResumePage from './components/ResumePage';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);
  return (
    <Router>
      <div className="min-h-screen relative overflow-x-clip">
        {/* Background: editorial column rules, a glow that drifts down the page, film grain */}
        <div aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none overflow-hidden print:hidden">
          <div className="bg-columns absolute inset-y-0 left-1/2 w-full max-w-7xl -translate-x-1/2 opacity-60" />
          <div className="glow-drift absolute -top-[20vh] left-[-15vw] h-[60vh] w-[60vw] rounded-full bg-emerald-500/10 blur-[140px]" />
          <div className="absolute bottom-[-20vh] right-[-10vw] h-[50vh] w-[50vw] rounded-full bg-amber-500/[0.07] blur-[140px]" />
        </div>
        <div aria-hidden="true" className="grain fixed inset-0 z-[60] pointer-events-none print:hidden" />

        {/* The full navbar belongs to the one-page portfolio; the resume page has its own toolbar. */}
        <Routes>
          <Route path="/" element={<Navbar isDark={isDark} toggleTheme={toggleTheme} />} />
          <Route path="*" element={null} />
        </Routes>

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Skills />
                  <Education />
                  <Experience />
                  <Projects />
                </>
              }
            />
            <Route path="/resume" element={<ResumePage />} />
          </Routes>
        </main>

        <Footer />
        <ScrollEffects />
      </div>
    </Router>
  );
};

export default App;
