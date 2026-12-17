import { useState } from 'react';
import { Copy, Check, ArrowUp } from 'lucide-react';
import ContactButtons from './ContactButtons';
import Goal from './Goal';
import { contacts } from '../data/contact';

const email = contacts.email.url.replace('mailto:', '');
const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Roles' },
  { id: 'certificates', label: 'Certificates' },
];

// Full time: the last screen asks for the one thing the page is for, a message.
export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = contacts.email.url; // no clipboard access: open the mail app instead
    }
  };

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
            <div className="footer-email">
              <a href={contacts.email.url}>{email}</a>
              <button type="button" className="footer-copy" onClick={copy} aria-live="polite">
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
          </div>
          {/* the goal sits right above the buttons: the shot lands where the visitor clicks */}
          <div className="footer-shot">
            <Goal />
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
