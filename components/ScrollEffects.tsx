import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Drives every scroll animation on the page from one place:
 * - [data-reveal] elements get `.is-visible` the first time they enter the viewport.
 * - [data-scroll] elements get a `--p` CSS variable (0 → 1) describing scroll progress:
 *     "through" (default): from entering the bottom of the viewport to leaving the top
 *     "center":            as the viewport's middle passes from its top to its bottom
 *     "exit":              from the page at rest to the element scrolled fully away
 * - The root gets `--page-progress` (0 → 1) for the progress bar.
 * - `.spotlight` cards get `--mx` / `--my` for the cursor-following light.
 * The CSS for all of it lives in index.html, including the reduced-motion fallbacks.
 */
const ScrollEffects: React.FC = () => {
  // Re-scan on route change, since each route renders a different set of animated elements.
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | null = null;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        // The huge top margin counts anything already scrolled past as seen, so jumping
        // straight to a section (anchor link, reload mid-page) never leaves content hidden.
        { rootMargin: "100000px 0px -8% 0px", threshold: 0 }
      );
      revealEls.forEach((el) => observer!.observe(el));
    }

    const tracked = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--page-progress", max > 0 ? clamp(window.scrollY / max).toFixed(4) : "0");

      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // far off screen
        let p: number;
        switch (el.dataset.scroll) {
          case "exit":
            p = -r.top / r.height;
            break;
          case "center":
            p = (vh * 0.55 - r.top) / r.height;
            break;
          default:
            p = (vh - r.top) / (vh + r.height);
        }
        el.style.setProperty("--p", clamp(p).toFixed(4));
      }
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onPointerMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [pathname]);

  return null;
};

export default ScrollEffects;
