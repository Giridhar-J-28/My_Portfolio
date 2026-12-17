import { useRef, useState } from 'react';
import Ball3D from './Ball3D';
import { motionAllowed } from '../hooks/useScrollProgress';

// Footer keepy-uppy: the 3D ball bounces on its own; a tap kicks it higher and counts the touch.
export default function Juggle() {
  const lift = useRef(null);
  const [touches, setTouches] = useState(0);

  const kick = () => {
    setTouches((n) => n + 1);
    lift.current.querySelector('canvas')?.dispatchEvent(new Event('kick'));
    if (!motionAllowed()) return;
    // a higher arc over the idle bounce; the CSS bounce resumes when it lands
    lift.current.animate(
      [
        { transform: 'translateY(0) scale(1.12, 0.86)', easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' },
        { transform: 'translateY(-150%) scale(0.96, 1.04)', offset: 0.45, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
        { transform: 'translateY(0) scale(1.1, 0.9)', offset: 0.9, easing: 'ease-out' },
        { transform: 'translateY(0) scale(1)' },
      ],
      { duration: 1000 }, // linear overall, so each keyframe's own easing shapes the arc
    );
  };

  return (
    <div className="juggle">
      <button type="button" className="juggle-stage" onClick={kick} aria-label="Kick the ball">
        <span className="juggle-shadow" aria-hidden="true" />
        <span className="juggle-bounce">
          <span className="juggle-lift" ref={lift}><Ball3D className="juggle-ball" /></span>
        </span>
      </button>
      <p className="juggle-count" aria-live="polite">
        <span>Keepy-uppies</span>
        <strong>{touches}</strong>
        <span className="juggle-hint">{touches ? (touches >= 10 ? 'Messi-level touch' : 'Keep it up') : 'Tap the ball'}</span>
      </p>
    </div>
  );
}
