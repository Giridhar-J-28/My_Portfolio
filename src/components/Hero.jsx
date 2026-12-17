import { useRef } from 'react';
import ContactButtons from './ContactButtons';
import useScrollProgress from '../hooks/useScrollProgress';
import CountUp from './CountUp';
import Ball3D from './Ball3D';
import { projectsData } from '../data/projects';

const score = [
  { value: String(projectsData.length), label: 'Projects built' },
  { value: '98.75%', label: 'Best test accuracy' },
  { value: 'MSc', label: 'AI, University of Leeds' },
];

export default function Hero() {
  const ref = useRef(null);
  // camera pulls back from the pitch over the first screen of scrolling
  useScrollProgress(ref, (r, vh) => window.scrollY / (vh * 0.9));

  return (
    <section id="home" ref={ref} className="hero">
      <div className="container">
        <div className="pitch">
          <div className="hero-main">
            <div>
              <h1 className="hero-name">
                <span className="hero-line"><span>Giridhar</span></span>
                <span className="hero-line"><span>Jambunathan</span></span>
              </h1>
              <p className="hero-role">
                AI/ML engineer. MSc Advanced Computer Science (Artificial Intelligence), University of Leeds.
              </p>
            </div>

            <Ball3D className="hero-ball" />

            <dl className="scoreboard">
              {score.map(({ value, label }, i) => (
                <div key={label} className="score-cell">
                  <dt>{label}</dt>
                  <dd><CountUp value={value} delay={450 + i * 120} /></dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="contact-col" aria-labelledby="contact-col-title">
            <h2 id="contact-col-title" className="contact-col-title">Looking for ML/AI internships and graduate roles in the UK</h2>
            <ContactButtons className="contact-buttons-stack" />
            <article className="me-card" aria-label="Player card: Giridhar Jambunathan">
              <div className="me-top">
                <span className="me-badge" aria-hidden="true">GJ</span>
                <span className="me-shirt" aria-hidden="true">10</span>
                <span className="me-pos">AI/ML engineer</span>
              </div>
              <h3 className="me-name">Giridhar J.</h3>
              <dl className="me-stats">
                <div><dt>Club</dt><dd>Leeds</dd></div>
                <div><dt>Stack</dt><dd>PyTorch</dd></div>
                <div><dt>Status</dt><dd>Open</dd></div>
                <div><dt>Idol</dt><dd>Messi</dd></div>
              </dl>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}
