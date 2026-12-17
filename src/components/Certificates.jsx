import { useState, useEffect, useRef } from 'react';
import { X, ExternalLink, Maximize2, Trophy, GraduationCap, BadgeCheck } from 'lucide-react';

// Award first. `file` opens in the viewer (PDF in a frame, image as is); `preview` is the card's picture.
const certificatesData = [
  {
    kind: 'award',
    badge: '1st prize',
    title: 'Certificate of Excellence: First Prize, Software Category',
    issuer: "Colloquium'25, Department of Information Technology, St. Francis Institute of Technology",
    platform: "Colloquium'25",
    date: 'April 2025',
    skills: ['Safekeep', 'Software category', 'Project competition'],
    description:
      "Won first prize in the software category at Colloquium'25 (IT for Good Governance) for Safekeep, my AI-powered digital document repository.",
    file: '/certificates/colloquium-25-first-prize.jpg',
    preview: '/certificates/colloquium-25-first-prize.jpg',
  },
  {
    kind: 'course',
    badge: 'Course',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford Online',
    platform: 'Coursera',
    date: 'September 2026',
    skills: ['Machine Learning', 'Regression', 'Classification', 'Python', 'scikit-learn'],
    description:
      "Completed the foundational course in Andrew Ng's Machine Learning Specialization, covering supervised learning, linear & logistic regression, gradient descent, and regularization techniques.",
    file: '/Supervised Machine Learning Certificate.pdf',
    preview: '/certificates/supervised-ml-preview.jpg',
    verify: 'https://coursera.org/verify/U0N7LZPP0YH8',
  },
];

function CertModal({ cert, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    // Prevent body scroll while modal is open
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="cert-modal-overlay" onClick={onClose}>
      <div
        className="cert-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cert-modal-header">
          <div>
            <h3 id="cert-modal-title" className="cert-modal-title">{cert.title}</h3>
            <p className="table-meta">{cert.issuer} · {cert.platform} · {cert.date}</p>
          </div>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close certificate viewer">
            <X size={20} />
          </button>
        </div>

        {cert.file.endsWith('.pdf') ? (
          <iframe src={cert.file + '#toolbar=0&navpanes=0&view=FitH'} title={cert.title} className="cert-modal-pdf" />
        ) : (
          <div className="cert-modal-pdf cert-modal-img"><img src={cert.file} alt={cert.title} /></div>
        )}

        <div className="cert-modal-footer">
          <a href={cert.file} target="_blank" rel="noopener noreferrer" className="btn">
            <ExternalLink size={16} />
            <span>Open in new tab</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <>
      <section id="certificates" className="section">
        <div className="container">
          <header className="section-head">
            <h2 className="section-title">Certificates</h2>
          </header>

          <div className="cert-grid">
            {certificatesData.map((cert) => {
              const { kind, badge, title, issuer, platform, date, skills, description, preview, verify } = cert;
              const Icon = kind === 'award' ? Trophy : GraduationCap;
              return (
                <article key={title} className={`cert-card is-${kind}`}>
                  <button className="cert-preview" onClick={() => setActiveCert(cert)} aria-label={`View certificate: ${title}`}>
                    <img src={preview} alt="" loading="lazy" width="1400" height="1000" />
                    <span className="cert-zoom" aria-hidden="true"><Maximize2 size={18} /></span>
                  </button>
                  <div className="cert-body">
                    <div className="cert-meta">
                      <span className="cert-badge"><Icon size={14} aria-hidden="true" />{badge}</span>
                      <span>{platform} · {date}</span>
                    </div>
                    <h3 className="cert-title">{title}</h3>
                    <p className="cert-issuer">{issuer}</p>
                    <p className="cert-desc">{description}</p>
                    <ul className="player-tags" aria-label="Topics">
                      {skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                    <div className="cert-actions">
                      <button className="btn btn-primary" onClick={() => setActiveCert(cert)}>
                        <Maximize2 size={18} aria-hidden="true" />
                        <span>View certificate</span>
                      </button>
                      {verify && (
                        <a className="btn" href={verify} target="_blank" rel="noopener noreferrer">
                          <BadgeCheck size={18} aria-hidden="true" />
                          <span>Verify on Coursera</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {activeCert && (
        <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
      )}
    </>
  );
}
