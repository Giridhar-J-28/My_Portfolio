import { useRef, useState } from 'react';
import useScrollProgress from '../hooks/useScrollProgress';
import { projectsData } from '../data/projects';
import StatDeck from './StatDeck';
import CountUp from './CountUp';

const stats = [
  { tag: 'Squad', value: String(projectsData.length), label: `projects built, ${projectsData.filter((p) => p.github).length} with their code on GitHub` },
  { tag: 'Rice Type Classification', value: '98.75%', label: 'test accuracy: rice type classifier, PyTorch, 18,000+ samples' },
  { tag: 'Animal Face Classification', value: '94.6%', label: 'test accuracy: animal face CNN on AFHQ, three classes' },
  { tag: 'Byte Bistro RAG', value: '97.9%', label: 'answers correct: Byte Bistro RAG, scored on 47 test questions, fully offline' },
  { tag: 'Safekeep', value: '4', label: 'steps in Safekeep: extract the text, identify the document, translate it, summarise it' },
];

// Pinned while you scroll: one real number at a time, like the stadium board changing.
export default function MatchStats() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useScrollProgress(
    ref,
    (r, vh) => (64 - r.top) / (r.height - (vh - 64)),
    (p) => setActive(Math.min(stats.length - 1, Math.floor(p * stats.length))),
  );

  return (
    <section ref={ref} className="match-stats" aria-labelledby="match-stats-title">
      <div className="stats-pin">
        <div className="container">
          <header className="stats-head">
            <h2 id="match-stats-title" className="section-title">Match stats</h2>
            <span className="stats-live" aria-hidden="true">
              <i /> Live · {String(active + 1).padStart(2, '0')} / {String(stats.length).padStart(2, '0')}
            </span>
          </header>
          <ol className="pin-stats">
            {stats.map(({ tag, value, label }, i) => (
              <li key={label} className="pin-stat" data-state={i === active ? 'on' : i < active ? 'past' : 'next'}>
                <span className="pin-tag">{tag}</span>
                {/* the ghost copy sits behind the number for depth; the active number counts up each time it comes on */}
                <span className="pin-value" data-ghost={value}>
                  <span className="pin-num">{i === active ? <CountUp key={active} value={value} duration={700} /> : value}</span>
                </span>
                <span className="pin-label">{label}</span>
              </li>
            ))}
          </ol>
          <div className="pin-ticks" aria-hidden="true">
            {stats.map(({ label }, i) => (
              <span key={label} className={i === active ? 'on' : i < active ? 'done' : ''}>{String(i + 1).padStart(2, '0')}</span>
            ))}
          </div>
          <StatDeck active={active} />
        </div>
      </div>
    </section>
  );
}
