const focus = [
  'Machine learning models and data pipelines (PyTorch, scikit-learn)',
  'Retrieval-augmented generation with local LLMs (Ollama)',
  'Full-stack web apps with React and Node.js',
  'Database design with MySQL, MongoDB and SQLite',
];

const education = [
  {
    period: '2026 – present',
    degree: 'MSc Advanced Computer Science (Artificial Intelligence)',
    school: 'University of Leeds',
  },
  {
    period: '2022 – 2026',
    degree: 'B.E. Information Technology',
    school: 'St. Francis Institute of Technology',
    note: 'CGPA 7.35',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section-head">
          <h2 className="section-title">Profile</h2>
          <p className="section-note">IT engineer, now studying AI.</p>
        </header>

        <div className="about-grid">
          <div className="about-bio">
            <p>
              I'm an IT engineer, now studying for an MSc in Advanced Computer Science (Artificial Intelligence) at the University of Leeds. I build machine learning projects end to end, from cleaning the data to training and evaluating the model, and I can build the web app around it.
            </p>
            <p>
              Recent work includes a PyTorch CNN that classifies animal faces with 94.6% test accuracy, and a retrieval-augmented generation system that runs fully offline.
            </p>

            <h3 className="sub-title">What I build</h3>
            <ul className="focus-list">
              {focus.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="sub-title">Education</h3>
            <table className="table">
              <tbody>
                {education.map(({ period, degree, school, note }) => (
                  <tr key={degree}>
                    <td className="table-period">{period}</td>
                    <td>
                      <strong>{degree}</strong>
                      <span className="table-meta">{school}{note && ` · ${note}`}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
