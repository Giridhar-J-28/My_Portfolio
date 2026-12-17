import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Statement from './components/Statement';
import MatchStats from './components/MatchStats';
import Timeline from './components/Timeline';
import Certificates from './components/Certificates';
import ContactButtons from './components/ContactButtons';
import Footer from './components/Footer';

export default function App() {
  // The phone bar shows only between the hero's contact column and the footer's own buttons.
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const col = document.querySelector('.contact-col');
    const footer = document.querySelector('.footer-grid');
    if (!col || !footer) return;
    const state = { pastHero: false, footerVisible: false };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === col) state.pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        else state.footerVisible = e.isIntersecting;
      });
      setShowBar(state.pastHero && !state.footerVisible);
    });
    observer.observe(col);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Scroll reveals: content is visible by default; only hidden once this runs and motion is allowed.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll(
      '.section-head, .player-card, .about-grid > *, .skill-card, .role-card, .cert-card, .footer-grid'
    );
    const observer = new IntersectionObserver((entries) => {
      // stagger only what enters together, capped so nothing waits long
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty('--reveal-delay', `${Math.min(i, 4) * 60}ms`);
        e.target.classList.add('is-in');
        observer.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    // anything already on screen (tall monitors) stays put instead of hiding and replaying
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
      else observer.observe(el);
    });
    document.documentElement.classList.add('motion-ok');
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Statement />
        <MatchStats />
        <Projects />
        <About />
        <Skills />
        <Timeline />
        <Certificates />
      </main>

      <Footer />

      {/* Phones: the contact actions stay one tap away */}
      <ContactButtons keys={['email', 'linkedin', 'cv']} className={`phone-bar ${showBar ? 'is-shown' : ''}`} />
    </>
  );
}
