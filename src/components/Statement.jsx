import { useRef } from 'react';
import useScrollProgress from '../hooks/useScrollProgress';

const words = 'I build machine learning projects end to end: from cleaning the data to training, testing and shipping the model.'.split(' ');

// Each word brightens as the statement scrolls through the viewport.
export default function Statement() {
  const ref = useRef(null);
  useScrollProgress(ref, (r, vh) => (vh * 0.85 - r.top) / (r.height + vh * 0.2));

  return (
    <section ref={ref} className="statement" aria-label="Summary">
      <div className="container">
        <p className="statement-text" style={{ '--n': words.length }}>
          {words.map((w, i) => (
            <span key={i} style={{ '--i': i }}>{w} </span>
          ))}
        </p>
      </div>
    </section>
  );
}
