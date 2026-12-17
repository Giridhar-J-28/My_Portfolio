import { useEffect, useRef, useState } from 'react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts a plain number ("6", "98.75%", "18,000+") up from zero the first time it scrolls into view.
// Anything else ("MSc", "128×128") renders as is.
export default function CountUp({ value, delay = 0, duration = 900 }) {
  const match = /^([\d,]+(?:\.\d+)?)([%+]?)$/.exec(value);
  const ref = useRef(null);
  const [shown, setShown] = useState(() => (match && !reduced() ? 0 : null));

  useEffect(() => {
    if (!match || reduced()) return;
    const target = parseFloat(match[1].replace(/,/g, ''));
    let raf, timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = setTimeout(() => {
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(Math.max(0, (now - start) / duration), 1);
          setShown(target * (1 - Math.pow(1 - t, 4)));
          if (t < 1) raf = requestAnimationFrame(tick);
          else setShown(null);
        };
        raf = requestAnimationFrame(tick);
      }, delay);
    }, { threshold: 0.6 });
    // wait for the loader to lift, so the count runs where the visitor can see it
    const el = ref.current;
    const start = () => observer.observe(el);
    if (document.documentElement.classList.contains('is-loading')) window.addEventListener('app:ready', start, { once: true });
    else observer.observe(el);
    return () => { window.removeEventListener('app:ready', start); observer.disconnect(); clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match || shown === null) return <span ref={ref}>{value}</span>;

  const decimals = (match[1].split('.')[1] || '').length;
  const text = shown.toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: match[1].includes(','),
  }) + match[2];
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
