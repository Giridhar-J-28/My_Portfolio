import { Check } from 'lucide-react';

// `badge` is the society's short name; `lead` marks a head role, shown with a captain's armband.
const experienceData = [
  {
    role: 'Marketing Joint Head',
    badge: 'ISTE',
    lead: true,
    months: 9,
    company: 'Indian Society of Technical Education (ISTE)',
    location: 'Mumbai, India',
    period: 'July 2024 – March 2025',
    description:
      'Led marketing and sponsorship initiatives for the college chapter, ensuring successful execution of technical and cultural events.',
    bullets: [
      'Collected funds and resources for organizing college events successfully.',
      'Coordinated with team members and sponsors to ensure seamless event planning and execution.',
    ],
  },
  {
    role: 'Logistics Executive',
    badge: 'ITSA',
    months: 9,
    company: 'Information Technology Student Association (ITSA)',
    location: 'Mumbai, India',
    period: 'July 2023 – March 2024',
    description:
      'Managed logistical operations for student events, ensuring smooth execution and preparation.',
    bullets: [
      'Ensured smooth execution of ongoing college events.',
      'Managed preparations and logistics before and during events.',
    ],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <header className="section-head">
          <h2 className="section-title">Co-curricular roles</h2>
          <p className="section-note">Student societies, Mumbai.</p>
        </header>

        <ol className="roles-grid">
          {experienceData.map(({ role, badge, lead, months, company, location, period, description, bullets }) => (
            <li key={role} className="role-card">
              <div className="role-top">
                <span className="role-badge" aria-hidden="true">{badge}</span>
                <div className="role-when">
                  <span>{period}</span>
                  <span className="role-months">{months} months</span>
                </div>
              </div>
              <h3 className="role-name">
                {role}
                {lead && <><span className="role-armband" title="Head role" aria-hidden="true">C</span><span className="sr-only"> (head role)</span></>}
              </h3>
              <p className="role-org">{company} · {location}</p>
              <p className="role-desc">{description}</p>
              <ul className="role-bullets">
                {bullets.map((b) => <li key={b}><Check size={16} aria-hidden="true" />{b}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
