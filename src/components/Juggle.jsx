import { useEffect, useRef, useState } from 'react';
import Ball3D from './Ball3D';

// Footer keepy-uppy with simple physics: gravity pulls the ball down, the ground takes energy out of each
// bounce, and a tap kicks it up (and away from where you tapped). Your streak ends when it touches the ground.
const G = 2600;          // gravity, px/s²
const KICK = 980;        // upward speed of a kick, px/s
const BOUNCE = 0.52;     // share of speed kept after hitting the ground
const REACH = 0.7;       // a kick only connects while the ball is in the lower 70% of the stage
const BEST_KEY = 'keepy-uppy-best';

const readBest = () => {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
};

export default function Juggle() {
  const stage = useRef(null);
  const lift = useRef(null);
  const shadow = useRef(null);
  const sim = useRef({ x: 0, y: 0, vx: 0, vy: 0, squash: 0, raf: 0, last: 0 });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const scoreRef = useRef(0);
  const bestRef = useRef(best);
  const [hint, setHint] = useState('Tap the ball');

  const draw = () => {
    const s = sim.current;
    const sq = s.squash;
    lift.current.style.transform = `translate(${s.x}px, ${-s.y}px) scale(${1 + sq * 0.14}, ${1 - sq * 0.14})`;
    const h = Math.min(1, s.y / 260);
    shadow.current.style.transform = `translateX(${s.x}px) scale(${1 - h * 0.5})`;
    shadow.current.style.opacity = String(1 - h * 0.6);
  };

  const step = (now) => {
    const s = sim.current;
    const dt = Math.min(0.032, Math.max(0.001, (now - s.last) / 1000)); // rAF time can predate the kick
    s.last = now;
    s.vy -= G * dt;
    s.y += s.vy * dt;
    s.x += s.vx * dt;
    s.vx *= 0.985;
    const wall = (stage.current.clientWidth - lift.current.clientWidth) / 2;
    if (Math.abs(s.x) > wall) { s.x = Math.sign(s.x) * wall; s.vx *= -0.6; }
    s.squash = Math.max(0, s.squash - dt * 6);

    if (s.y <= 0) {
      s.y = 0;
      if (s.vy < -40) {
        s.squash = Math.min(1, -s.vy / 1000);
        // the first touch of the ground ends the streak
        if (scoreRef.current > 0) {
          scoreRef.current = 0;
          setScore(0);
          setHint('Dropped it. Tap to go again');
        }
      }
      s.vy = -s.vy * BOUNCE;
      if (s.vy < 60) s.vy = 0;
    }
    draw();
    const resting = s.y === 0 && s.vy === 0 && Math.abs(s.vx) < 5 && s.squash === 0;
    s.raf = resting ? 0 : requestAnimationFrame(step);
  };

  const kick = (clientX) => {
    const s = sim.current;
    const height = stage.current.clientHeight - lift.current.clientHeight;
    if (s.y > height * REACH) return; // too high to reach: wait for it to come down
    const box = lift.current.getBoundingClientRect();
    const off = clientX == null ? 0 : (clientX - (box.left + box.width / 2)) / (box.width / 2);
    s.vy = KICK * (0.92 + Math.random() * 0.12);
    s.vx = -Math.max(-1, Math.min(1, off)) * 220 + (Math.random() - 0.5) * 60; // tap the left side, it goes right
    s.squash = 0.6;
    lift.current.querySelector('canvas')?.dispatchEvent(new Event('kick'));
    const next = ++scoreRef.current;
    setScore(next);
    setHint(next >= 10 ? 'Messi-level touch' : 'Keep it up');
    if (next > bestRef.current) {
      bestRef.current = next;
      setBest(next);
      try { localStorage.setItem(BEST_KEY, String(next)); } catch { /* private mode: the best lasts this visit */ }
    }
    if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(step); }
  };

  useEffect(() => {
    draw();
    const s = sim.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);

  return (
    <div className="juggle">
      <button
        ref={stage}
        type="button"
        className="juggle-stage"
        aria-label="Kick the ball"
        onPointerDown={(e) => kick(e.clientX)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kick(null); } }}
      >
        <span ref={shadow} className="juggle-shadow" aria-hidden="true" />
        <span ref={lift} className="juggle-lift"><Ball3D className="juggle-ball" /></span>
      </button>
      <div className="juggle-board" aria-live="polite">
        <div><span>Keepy-uppies</span><strong>{score}</strong></div>
        <div className="juggle-best"><span>High score</span><strong>{best}</strong></div>
      </div>
      <p className="juggle-hint">{hint}</p>
    </div>
  );
}
