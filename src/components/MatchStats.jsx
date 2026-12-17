import { useRef, useState } from 'react';
import useScrollProgress from '../hooks/useScrollProgress';
import { projectsData } from '../data/projects';
import StatDeck from './StatDeck';
import CountUp from './CountUp';

// One stat per project, in team-sheet order, each taken from the project's own write-up; `note` goes on its deck card.
const stats = [
  { tag: 'Squad', value: String(projectsData.length), label: `projects built, ${projectsData.filter((p) => p.github).length} with their code on GitHub` },
  { project: 'Safekeep', value: '4', label: 'steps in Safekeep: extract the text, identify the document, translate it, summarise it' },
  { project: 'Recommendation System', value: 'Content', label: 'based filtering: movie recommendations from real-world datasets with scikit-learn', note: 'Preprocessing, feature extraction and similarity modelling.' },
  { project: 'Rice Type Classification', value: '98.75%', label: 'test accuracy: rice type classifier, PyTorch, 18,000+ samples', note: 'Binary classifier in PyTorch, BCE loss and Adam.' },
  { project: 'Animal Face Classification', value: '94.6%', label: 'test accuracy: animal face CNN on AFHQ, three classes', note: 'Three-block CNN: cat, dog or wild.' },
  { project: 'Byte Bistro RAG', value: '97.9%', label: 'answers correct: Byte Bistro RAG, scored on 47 test questions, fully offline', note: 'Prompt changes measured, not guessed: 91.5% to 97.9%.' },
  { project: 'n8n Weather Bot', value: '8°C', label: 'coat threshold: an n8n workflow checks the Leeds weather every morning and messages my phone on Telegram', note: 'Triggers, REST APIs, expressions and credentials.' },
  { project: 'CV Tailoring Bot', value: '8B', label: 'parameter Qwen3 model, run locally: scores each job out of 10 and drafts a cover letter, my CV never leaves my machine', note: 'Job ad in on Telegram, match score and cover letter out.' },
  { project: 'Ubuntu Home Server', value: '3000', label: 'port: a home Ubuntu server on CasaOS, serving the site from Docker containers', note: 'Services isolated in Docker, managed through CasaOS.' },
].map((s) => ({ ...s, tag: s.tag ?? s.project }));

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
    <section ref={ref} className="match-stats" style={{ '--n': stats.length }} aria-labelledby="match-stats-title">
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
                <span className="pin-value" data-ghost={value} style={{ '--len': value.length }}>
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
          <StatDeck stats={stats} active={active} />
        </div>
      </div>
      {/* one snap point per stat, so a flick of the wheel lands on each project instead of skipping past it */}
      {stats.map(({ label }, i) => <span key={label} className="stat-snap" style={{ '--i': i }} aria-hidden="true" />)}
    </section>
  );
}
