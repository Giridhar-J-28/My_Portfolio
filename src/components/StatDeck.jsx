import { projectsData } from '../data/projects';

const byTitle = (t) => projectsData.find((p) => p.title === t);
const no = (t) => String(projectsData.indexOf(byTitle(t)) + 1).padStart(2, '0');

function ProjectFace({ title, children }) {
  const { category, stats } = byTitle(title);
  return (
    <>
      <div className="deck-top">
        <span className="squad-no">{no(title)}</span>
        <span className="player-pos">{category}</span>
      </div>
      <h3 className="deck-name">{title}</h3>
      <dl className="player-stats">
        {stats.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {children}
    </>
  );
}

// One card per Match stat, showing the project the number comes from.
const faces = [
  <>
    <div className="deck-top">
      <span className="squad-no">{String(projectsData.length).padStart(2, '0')}</span>
      <span className="player-pos">Squad list</span>
    </div>
    <h3 className="deck-name">Team sheet</h3>
    <ol className="deck-list">
      {projectsData.map(({ title }, i) => (
        <li key={title}><span>{String(i + 1).padStart(2, '0')}</span>{title}</li>
      ))}
    </ol>
  </>,
  <ProjectFace title="Rice Type Classification">
    <p className="deck-note">Binary classifier in PyTorch, BCE loss and Adam.</p>
  </ProjectFace>,
  <ProjectFace title="Animal Face Classification">
    <p className="deck-note">Three-block CNN: cat, dog or wild.</p>
  </ProjectFace>,
  <ProjectFace title="Byte Bistro RAG">
    <p className="deck-note">Prompt changes measured, not guessed: 91.5% to 97.9%.</p>
  </ProjectFace>,
  <ProjectFace title="Safekeep">
    <ol className="deck-list">
      {['Extract the text', 'Identify the document', 'Translate it', 'Summarise it'].map((s, i) => (
        <li key={s}><span>{i + 1}</span>{s}</li>
      ))}
    </ol>
  </ProjectFace>,
];

export default function StatDeck({ active }) {
  return (
    <div className="stat-deck" aria-hidden="true">
      {faces.map((face, i) => (
        <div key={i} className="deck-card" style={{ '--k': i - active }} data-state={i === active ? 'on' : i < active ? 'past' : 'next'}>
          {face}
        </div>
      ))}
    </div>
  );
}
