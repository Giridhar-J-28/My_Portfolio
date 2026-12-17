import { Languages, Network, Search, Sparkles } from 'lucide-react';

// Self-assessed level (0–100) shown as a word and four bar segments, never as a percentage.
const levels = ['Familiar', 'Intermediate', 'Proficient', 'Advanced'];
const rank = (level) => (level >= 85 ? 3 : level >= 75 ? 2 : level >= 65 ? 1 : 0);

const skillCategories = [
  {
    title: 'AI & Machine Learning',
    skills: [
      { name: 'PyTorch', level: 78, logo: 'pytorch' },
      { name: 'scikit-learn', level: 78, logo: 'scikitlearn' },
      { name: 'NumPy & Pandas', level: 85, logo: 'numpy' },
      { name: 'NLP', level: 70, Glyph: Languages },
      { name: 'RAG', level: 70, Glyph: Search },
      { name: 'LLMs', level: 70, Glyph: Sparkles },
      { name: 'Matplotlib', level: 80, logo: 'matplotlib.png' },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Python', level: 88, logo: 'python' },
      { name: 'JavaScript (ES6+)', level: 85, logo: 'javascript' },
      { name: 'TypeScript', level: 75, logo: 'typescript' },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'React.js', level: 82, logo: 'react' },
      { name: 'Node.js & Express', level: 80, logo: 'nodejs' },
      { name: 'HTML5 & CSS3', level: 85, logo: 'html-5' },
      { name: 'REST APIs', level: 78, Glyph: Network },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', level: 80, logo: 'mysql' },
      { name: 'MongoDB', level: 75, logo: 'mongodb' },
      { name: 'SQLite', level: 72, logo: 'sqlite' },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub', level: 85, logo: 'git' },
      { name: 'Docker', level: 70, logo: 'docker' },
      { name: 'n8n', level: 75, logo: 'n8n' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <header className="section-head">
          <h2 className="section-title">Skills</h2>
          <p className="section-note">Self-assessed levels.</p>
        </header>

        <div className="skills-grid">
          {skillCategories.map(({ title, skills }) => (
            <article key={title} className="skill-card">
              <header className="skill-card-head">
                <h3>{title}</h3>
                <span>{String(skills.length).padStart(2, '0')}</span>
              </header>
              <ul>
                {skills.map(({ name, level, logo, Glyph }) => (
                  <li key={name} className="skill-row" style={{ '--r': rank(level) + 1 }}>
                    <span className="skill-icon" aria-hidden="true">
                      {logo ? <img src={`/icons/${logo.includes('.') ? logo : `${logo}.svg`}`} alt="" width="22" height="22" loading="lazy" /> : <Glyph size={18} />}
                    </span>
                    <span className="skill-name">{name}</span>
                    <span className="skill-level">{levels[rank(level)]}</span>
                    <span className="skill-bar" aria-hidden="true"><i /></span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
