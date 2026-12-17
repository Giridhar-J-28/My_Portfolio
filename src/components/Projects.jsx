import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motionAllowed } from '../hooks/useScrollProgress';
import { projectsData } from '../data/projects';
import CountUp from './CountUp';
import Football from './Football';

// Desktop (wide and tall enough for full cards): the section pins and the team sheet slides sideways as you scroll down.
function useSideways(sectionRef, trackRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const wide = window.matchMedia('(min-width: 900px) and (min-height: 760px)');
    if (!motionAllowed()) return;
    let dist = 0, raf = 0;

    const layout = () => {
      section.classList.toggle('is-sideways', wide.matches);
      section.style.height = '';
      if (!wide.matches) return;
      const box = track.parentElement;
      const cs = getComputedStyle(box);
      const inner = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      dist = Math.max(0, track.scrollWidth - inner);
      section.style.setProperty('--dist', dist);
      section.style.height = `${window.innerHeight - 64 + dist}px`;
    };
    const update = () => {
      raf = 0;
      if (!wide.matches || !dist) return;
      const p = Math.min(1, Math.max(0, (64 - section.getBoundingClientRect().top) / dist));
      section.style.setProperty('--p', p.toFixed(4));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { layout(); update(); };

    onResize();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      section.classList.remove('is-sideways');
      section.style.height = '';
    };
  }, [sectionRef, trackRef]);
}

// Hover tilt: the card leans toward the pointer and a sheen follows it (CSS reads the variables, only on hover).
function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(2)}deg`);
  el.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`);
  el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
  el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
}

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  useSideways(sectionRef, trackRef);

  return (
    <section id="projects" ref={sectionRef} className="section team-section">
      <div className="team-pin">
        <div className="container">
          <header className="section-head">
            <h2 className="section-title">Team sheet</h2>
            <p className="section-note">{projectsData.length} projects, {projectsData.filter((p) => p.github).length} with code on GitHub.</p>
          </header>

          <ol ref={trackRef} className="team-sheet">
            {projectsData.map(({ title, category, tags, description, github, stats }, i) => (
              <li key={title} className="player-card">
                <div className="player-face" onPointerMove={tilt}>
                  <div className="player-top">
                    <span className="squad-no" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                      <Football className="card-ball" />
                    </span>
                    <span className="player-pos">{category}</span>
                  </div>
    
                  <h3 className="player-name">{title}</h3>
    
                  <dl className="player-stats">
                    {stats.map(({ label, value }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd><CountUp value={value} /></dd>
                      </div>
                    ))}
                  </dl>
    
                  <p className="player-desc">{description}</p>
    
                  <ul className="player-tags" aria-label="Tools">
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
    
                  {github && <a href={github} target="_blank" rel="noopener noreferrer" className="player-link">
                    View code on GitHub <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only">: {title}</span>
                  </a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
