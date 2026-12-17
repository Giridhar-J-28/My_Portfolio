import { ArrowUp, MapPin, Briefcase, Brain } from 'lucide-react';
import ContactButtons from './ContactButtons';
import Juggle from './Juggle';

// what a recruiter checks before writing: where, what kind of role, what kind of work
const facts = [
  { icon: MapPin, label: 'Based in', value: 'Leeds, UK' },
  { icon: Briefcase, label: 'Looking for', value: 'Internships & graduate roles' },
  { icon: Brain, label: 'Focus', value: 'Machine learning & AI' },
];
const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Roles' },
  { id: 'certificates', label: 'Certificates' },
];

// Full time: the last screen asks for the one thing the page is for, a message.
export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <span className="footer-kicker"><i aria-hidden="true" />Full time</span>
            <h2 className="footer-title">Get in touch</h2>
            <p className="footer-text">
              Hiring for an ML/AI internship or graduate role? Email me or message me on LinkedIn.
            </p>
            <dl className="footer-facts">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt><Icon size={16} aria-hidden="true" />{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {/* the ball keeps bouncing right above the buttons; a tap kicks it */}
          <div className="footer-shot">
            <Juggle />
            <ContactButtons />
          </div>
        </div>

        <div className="footer-base">
          <nav className="footer-links" aria-label="Footer">
            {links.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <p className="footer-legal">© 2026 Giridhar Jambunathan · Product names and logos are trademarks of their owners</p>
          <a href="#home" className="footer-top">
            <ArrowUp size={16} aria-hidden="true" />
            <span>Back to kick-off</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
