import { useState, useEffect, useRef, useCallback } from 'react';
import { FileDown } from 'lucide-react';
import Football from './Football';
import { contacts } from '../data/contact';

const navItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Roles' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (id === 'home') {
      // fade out, jump to the top while hidden, fade back in: no replaying every scroll effect on the way up
      const root = document.documentElement;
      if (still || window.scrollY === 0) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
      if (root.classList.contains('is-jumping')) return;
      root.classList.add('is-jumping');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        requestAnimationFrame(() => root.classList.remove('is-jumping'));
      }, 220);
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: still ? 'auto' : 'smooth' });
  }
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // the bar firms up (more opaque, tighter) once the page leaves the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    ['home', ...navItems.map(({ id }) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Chalk marker: slides to the hovered link, then back to the current section.
  const deskRef = useRef(null);
  const moveMarker = useCallback((el) => {
    const nav = deskRef.current;
    if (!nav) return;
    nav.style.setProperty('--mx', `${el ? el.offsetLeft : 0}px`);
    nav.style.setProperty('--mw', `${el ? el.offsetWidth : 0}px`);
    nav.classList.toggle('has-marker', Boolean(el));
  }, []);
  const toActive = useCallback(() => {
    moveMarker(deskRef.current?.querySelector('a[aria-current]'));
  }, [moveMarker]);

  useEffect(() => {
    toActive();
    window.addEventListener('resize', toActive);
    return () => window.removeEventListener('resize', toActive);
  }, [activeSection, toActive]);

  const handleNav = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(id);
  };

  const links = (desktop) => navItems.map(({ id, label }, i) => (
    <a
      key={id}
      href={`#${id}`}
      style={{ '--i': i }}
      onClick={(e) => handleNav(e, id)}
      onMouseEnter={desktop ? (e) => moveMarker(e.currentTarget) : undefined}
      onFocus={desktop ? (e) => moveMarker(e.currentTarget) : undefined}
      aria-current={activeSection === id ? 'true' : undefined}
    >
      {label}
    </a>
  ));

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNav(e, 'home')}>
          <Football className="navbar-mark" />
          Giridhar J
          <span className="navbar-no" aria-hidden="true">10</span>
        </a>

        <nav ref={deskRef} className="navbar-links" aria-label="Sections" onMouseLeave={toActive} onBlur={toActive}>
          {links(true)}
          <span className="nav-marker" aria-hidden="true" />
        </nav>

        <a href={contacts.cv.url} download={contacts.cv.download} className="nav-cta">
          <FileDown size={16} aria-hidden="true" />
          <span>{contacts.cv.label}</span>
        </a>

        <button
          className="icon-btn mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span className="burger" aria-hidden="true"><span /><span /></span>
        </button>

        {/* scroll progress: the ball rolls along the bar's bottom edge as you read */}
        <div className="nav-progress" aria-hidden="true">
          <div className="nav-runner"><Football className="nav-ball" /></div>
        </div>
      </div>

      <nav className="mobile-menu" aria-label="Sections" data-open={mobileOpen} inert={!mobileOpen}>
        {links(false)}
      </nav>
    </header>
  );
}
