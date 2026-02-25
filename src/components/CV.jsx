import './CV.css';

const experience = [
  {
    role: 'Software Developer',
    company: 'Tech Company',
    period: '2023 – Present',
    bullets: [
      'Built and maintained full-stack web applications serving thousands of users.',
      'Collaborated with cross-functional teams to deliver features on tight timelines.',
      'Improved application performance by optimizing database queries and caching strategies.',
    ],
  },
  {
    role: 'Junior Developer',
    company: 'Startup Inc.',
    period: '2021 – 2023',
    bullets: [
      'Developed responsive front-end interfaces using React and TypeScript.',
      'Integrated RESTful APIs and third-party services into existing platforms.',
      'Wrote unit and integration tests, increasing code coverage to 85%.',
    ],
  },
];

const education = [
  {
    degree: 'B.Sc. in Computer Science',
    school: 'University Name',
    period: '2017 – 2021',
  },
];

export default function CV() {
  return (
    <section id="cv" className="cv">
      <div className="container">
        <span className="section-label">Resume</span>
        <h2 className="section-title">Curriculum Vitae</h2>
        <p className="section-subtitle">
          A summary of my professional experience and education.
        </p>

        <div className="cv__block">
          <h3 className="cv__block-title">Experience</h3>
          <div className="cv__timeline">
            {experience.map((item) => (
              <div key={item.role + item.company} className="cv__item">
                <div className="cv__item-header">
                  <div>
                    <h4 className="cv__item-role">{item.role}</h4>
                    <p className="cv__item-company">{item.company}</p>
                  </div>
                  <span className="cv__item-period">{item.period}</span>
                </div>
                <ul className="cv__item-bullets">
                  {item.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="cv__block">
          <h3 className="cv__block-title">Education</h3>
          <div className="cv__timeline">
            {education.map((item) => (
              <div key={item.degree} className="cv__item">
                <div className="cv__item-header">
                  <div>
                    <h4 className="cv__item-role">{item.degree}</h4>
                    <p className="cv__item-company">{item.school}</p>
                  </div>
                  <span className="cv__item-period">{item.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
