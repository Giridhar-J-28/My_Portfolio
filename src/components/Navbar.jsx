import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Football from './Football';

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
    const offset = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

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

  const handleNav = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(id);
  };

  const links = navItems.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={(e) => handleNav(e, id)}
      aria-current={activeSection === id ? 'true' : undefined}
    >
      {label}
    </a>
  ));

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNav(e, 'home')}>
          <span className="navbar-mark" aria-hidden="true">GJ</span>
          Giridhar J
        </a>

        <nav className="navbar-links" aria-label="Sections">{links}</nav>

        <button
          className="icon-btn mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* scroll progress: the ball rolls along the touchline as you read */}
      <div className="nav-progress" aria-hidden="true">
        <div className="nav-runner"><Football className="nav-ball" /></div>
      </div>

      {mobileOpen && <nav className="mobile-menu" aria-label="Sections">{links}</nav>}
    </header>
  );
}
