// Self-assessed level (0–100) shown as a word and four chalk marks, never as a percentage.
const levels = ['Familiar', 'Intermediate', 'Proficient', 'Advanced'];
const rank = (level) => (level >= 85 ? 3 : level >= 75 ? 2 : level >= 65 ? 1 : 0);

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'TypeScript', level: 75 },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'React.js', level: 82 },
      { name: 'Node.js & Express', level: 80 },
      { name: 'HTML5 & CSS3', level: 85 },
      { name: 'REST APIs', level: 78 },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 75 },
      { name: 'SQLite', level: 72 },
    ],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      { name: 'PyTorch', level: 78 },
      { name: 'scikit-learn', level: 78 },
      { name: 'NumPy & Pandas', level: 85 },
      { name: 'NLP', level: 70 },
      { name: 'RAG', level: 70 },
      { name: 'LLMs', level: 70 },
      { name: 'Matplotlib', level: 80 },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Docker', level: 70 },
      { name: 'n8n', level: 50 },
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
            <table key={title} className="table skill-table">
              <caption>{title}</caption>
              <tbody>
                {skills.map(({ name, level }) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td className="skill-pips" aria-hidden="true">
                      {levels.map((l, i) => <span key={l} className={i <= rank(level) ? 'on' : ''} />)}
                    </td>
                    <td className="skill-level">{levels[rank(level)]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </div>
    </section>
  );
}
