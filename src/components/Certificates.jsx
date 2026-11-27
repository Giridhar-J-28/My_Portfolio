import { useState, useEffect, useRef } from 'react';
import { X, ExternalLink, FileText } from 'lucide-react';

const certificatesData = [
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford University',
    platform: 'Coursera',
    date: '2025',
    skills: ['Machine Learning', 'Regression', 'Classification', 'Python', 'scikit-learn'],
    description:
      "Completed the foundational course in Andrew Ng's Machine Learning Specialization, covering supervised learning, linear & logistic regression, gradient descent, and regularization techniques.",
    pdfUrl: '/Supervised Machine Learning Certificate.pdf',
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

        <iframe
          src={cert.pdfUrl + '#toolbar=0&navpanes=0&view=FitH'}
          title={cert.title}
          className="cert-modal-pdf"
        />

        <div className="cert-modal-footer">
          <a href={cert.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn">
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

          {certificatesData.map((cert) => {
            const { title, issuer, platform, date, skills, description } = cert;
            return (
              <article key={title} className="ticket">
                <div className="ticket-stub">
                  <span className="ticket-stub-label">Issued</span>
                  <span className="ticket-stub-value">{date}</span>
                  <span className="ticket-stub-label">Via</span>
                  <span className="ticket-stub-value">{platform}</span>
                </div>

                <div className="ticket-body">
                  <h3 className="ticket-title">{title}</h3>
                  <p className="table-meta">{issuer}</p>
                  <p className="ticket-desc">{description}</p>
                  <ul className="player-tags" aria-label="Topics">
                    {skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                  <button className="btn btn-primary" onClick={() => setActiveCert(cert)}>
                    <FileText size={18} />
                    <span>View certificate</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {activeCert && (
        <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
      )}
    </>
  );
}
