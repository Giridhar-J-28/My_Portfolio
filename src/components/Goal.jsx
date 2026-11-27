import { useEffect, useRef, useState } from 'react';
import Football from './Football';

// A chalk goal; the ball flies into the net once when the footer comes into view.
export default function Goal() {
  const ref = useRef(null);
  const [scored, setScored] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setScored(true); observer.disconnect(); }
    }, { threshold: 0.6 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} className={`goal ${scored ? 'is-scored' : ''}`} viewBox="0 0 260 120" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="goal-mesh" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0H10M0 0V10" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        </pattern>
      </defs>
      <g className="goal-net">
        <polygon points="20,12 240,12 216,30 44,30" fill="url(#goal-mesh)" />
        <rect x="44" y="30" width="172" height="80" fill="url(#goal-mesh)" />
        <polygon points="20,12 44,30 44,110 20,110" fill="url(#goal-mesh)" />
        <polygon points="240,12 216,30 216,110 240,110" fill="url(#goal-mesh)" />
        <path d="M44 30H216V110M44 30V110M20 12L44 30M240 12L216 30" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      </g>
      <path d="M20 110V12H240V110" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="square" />
      <path d="M0 110H260" stroke="#fff" strokeWidth="2" />
      <g transform="translate(117 82)">
        <g className="goal-ball"><Football size={26} /></g>
      </g>
    </svg>
  );
}
