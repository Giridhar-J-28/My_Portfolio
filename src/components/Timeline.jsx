const experienceData = [
  {
    role: 'Marketing Joint Head',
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

        <table className="table roles-table">
          <tbody>
            {experienceData.map(({ role, company, location, period, description, bullets }) => (
              <tr key={role}>
                <td className="table-period">{period}</td>
                <td>
                  <strong className="role-name">{role}</strong>
                  <span className="table-meta">{company} · {location}</span>
                </td>
                <td>
                  <p className="role-desc">{description}</p>
                  <ul className="role-bullets">
                    {bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
