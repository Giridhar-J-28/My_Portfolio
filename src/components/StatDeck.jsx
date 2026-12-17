import { projectsData } from '../data/projects';

const byTitle = (t) => projectsData.find((p) => p.title === t);
const no = (t) => String(projectsData.indexOf(byTitle(t)) + 1).padStart(2, '0');
const safekeepSteps = ['Extract the text', 'Identify the document', 'Translate it', 'Summarise it'];

function ProjectFace({ title, note }) {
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
      {title === 'Safekeep' ? (
        <ol className="deck-list">
          {safekeepSteps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
        </ol>
      ) : note && <p className="deck-note">{note}</p>}
    </>
  );
}

const SquadFace = () => (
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
  </>
);

// One card per Match stat, showing the project the number comes from.
export default function StatDeck({ stats, active }) {
  return (
    <div className="stat-deck" aria-hidden="true">
      {stats.map(({ project, note }, i) => (
        <div key={i} className="deck-card" style={{ '--k': i - active }} data-state={i === active ? 'on' : i < active ? 'past' : 'next'}>
          {project ? <ProjectFace title={project} note={note} /> : <SquadFace />}
        </div>
      ))}
    </div>
  );
}
