import { useEffect } from 'react';

export const motionAllowed = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Writes scroll progress (0–1, from `compute`) to the element's --p variable, once per frame.
// Under reduced motion it never runs, so the CSS falls back to its static layout.
export default function useScrollProgress(ref, compute, onProgress) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, compute(el.getBoundingClientRect(), window.innerHeight, el) || 0));
      el.style.setProperty('--p', p.toFixed(4));
      onProgress?.(p);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
