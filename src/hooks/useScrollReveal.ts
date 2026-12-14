import { useEffect } from 'react';

/** Fades `[data-scroll]` elements in as they enter the viewport. */
export function useScrollReveal(): void {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-scroll]');

    // Without IntersectionObserver, show everything rather than hiding it forever.
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach(el => el.classList.add('in-view'));
      return;
    }

    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );

    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}
