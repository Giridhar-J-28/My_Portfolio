import { useRef, useState } from 'react';
import useScrollProgress from '../hooks/useScrollProgress';
import { projectsData } from '../data/projects';
import StatDeck from './StatDeck';
import CountUp from './CountUp';

// One stat per project, in team-sheet order, each taken from the project's own write-up; `note` goes on its deck card.
const stats = [
  { tag: 'Squad', value: String(projectsData.length), label: `projects built, ${projectsData.filter((p) => p.github).length} with their code on GitHub` },
  { project: 'Safekeep', value: 'Qwen 14B', label: 'Qwen 2.5 model, run locally through Ollama: Safekeep reads every bill or notice you upload, classifies it, pulls out dates, amounts and deadlines, and tells you what to do next', note: 'OCR in English, Hindi and Marathi; every file encrypted and fingerprinted on Ethereum.' },
  { project: 'Recommendation System', value: '5', label: 'signals per film (genres, keywords, cast, crew, plot) matched by cosine similarity on the TMDB dataset, served through a FastAPI API', note: 'Type Avatar, get Interstellar, Star Wars and The Matrix back.' },
  { project: 'Rice Type Classification', value: '98.75%', label: 'test accuracy: rice type classifier, PyTorch, 18,000+ samples', note: 'Binary classifier in PyTorch, BCE loss and Adam.' },
  { project: 'Animal Face Classification', value: '94.6%', label: 'test accuracy: animal face CNN on AFHQ, three classes', note: 'Three-block CNN: cat, dog or wild.' },
  { project: 'Byte Bistro RAG', value: '97.9%', label: 'answers correct: Byte Bistro RAG, scored on 47 test questions, fully offline', note: 'Prompt changes measured, not guessed: 91.5% to 97.9%.' },
  { project: 'n8n Weather Bot', value: 'n8n', label: 'workflow, self-hosted: every morning at 8:00 it pulls live Leeds weather and tells me on Telegram if I need a coat', note: 'Live Open-Meteo data, a below-8°C branch, a Telegram message.' },
  { project: 'CV Tailoring Bot', value: 'n8n', label: 'workflow with Qwen3 8B running on my own Mac: scores each job out of 10 and drafts a 120–160 word cover letter, with no cloud AI calls', note: 'Send a job link on Telegram; get the match score, gaps and keywords back.' },
  { project: 'Ubuntu Home Server', value: 'Docker', label: 'isolation for every service: a self-hosted Ubuntu server on CasaOS that serves this portfolio across my home network', note: 'Each service in its own container, managed through CasaOS.' },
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
