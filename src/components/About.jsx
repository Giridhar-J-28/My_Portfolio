import { Brain, MessagesSquare, AppWindow, Database } from 'lucide-react';

const focus = [
  { icon: Brain, title: 'Machine learning', text: 'Models and data pipelines in PyTorch and scikit-learn' },
  { icon: MessagesSquare, title: 'RAG and local LLMs', text: 'Retrieval-augmented generation with models run through Ollama' },
  { icon: AppWindow, title: 'Full-stack apps', text: 'Web apps with React and Node.js' },
  { icon: Database, title: 'Databases', text: 'Schema design with MySQL, MongoDB and SQLite' },
];

const education = [
  {
    period: '2026 – present',
    badge: 'UoL',
    degree: 'MSc Advanced Computer Science (Artificial Intelligence)',
    school: 'University of Leeds',
    current: true,
  },
  {
    period: '2022 – 2026',
    badge: 'SFIT',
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
            <p className="about-lead">
              I'm an IT engineer, now studying for an MSc in Advanced Computer Science (Artificial Intelligence) at the University of Leeds.
            </p>
            <p>
              I build machine learning projects end to end, from cleaning the data to training and evaluating the model, and I can build the web app around it. Recent work includes a PyTorch CNN that classifies animal faces with 94.6% test accuracy, and a retrieval-augmented generation system that runs fully offline.
            </p>

            <h3 className="sub-title">What I build</h3>
            <ul className="focus-grid">
              {focus.map(({ icon: Icon, title, text }) => (
                <li key={title} className="focus-card">
                  <span className="focus-icon"><Icon size={20} aria-hidden="true" /></span>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="sub-title">Education</h3>
            {/* career path: newest club first, joined by a touchline */}
            <ol className="edu-path">
              {education.map(({ period, badge, degree, school, note, current }) => (
                <li key={degree} className={`edu-step ${current ? 'is-current' : ''}`}>
                  <span className="edu-badge" aria-hidden="true">{badge}</span>
                  <div className="edu-card">
                    <div className="edu-top">
                      <span className="edu-period">{period}</span>
                      {current && <span className="edu-now">Current club</span>}
                    </div>
                    <strong className="edu-degree">{degree}</strong>
                    <span className="edu-school">{school}</span>
                    {note && <span className="edu-note">{note}</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
