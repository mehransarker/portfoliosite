import './CV.css';

const education = [
  {
    degree: 'Bachelor of Business Administration, Canfield Business Honors',
    school: 'The University of Texas at Austin',
    period: 'Aug 2023 – May 2027',
  },
  {
    degree: 'Bachelor of Science, Electrical & Computer Engineering Honors',
    school: 'The University of Texas at Austin',
    period: 'Aug 2023 – May 2027',
  },
];

const experience = [
  {
    role: 'Incoming Summer Business Analyst',
    company: 'McKinsey & Company',
    location: 'Austin, TX',
    period: 'Starting June 2026',
    bullets: [],
  },
  {
    role: 'Student Associate',
    company: 'Austin Technology Incubator',
    location: 'Austin, TX',
    period: 'Sep 2024 – Aug 2025',
    bullets: [
      'Provided mentorship, resources, and access to funding and networks to 10+ portfolio companies within the deep tech space',
      'Analyzed 3+ startup applications weekly and conducted due diligence on staffed company to determine portfolio admission',
      'Responsible for development of assigned portfolio company (GS Vortex) through conducting market research and fund sourcing',
    ],
  },
  {
    role: 'Summer Intern',
    company: 'Spherion',
    location: 'Houston, TX',
    period: 'Jun 2024 – Aug 2024',
    bullets: [
      'Analyzed sales opportunities through researching potential clients, leading to 200+ new clients in Spherion database',
      'Developed cold-calling scripts to build relationships with customers and conducted 25+ informal interviews for job placement',
      'Presented research project on impacts of weather to specific region (Galveston), providing solutions to current city\'s infrastructure',
    ],
  },
  {
    role: 'Women\'s Tennis Manager',
    company: 'Texas Athletics',
    location: 'Austin, TX',
    period: 'Aug 2023 – Jun 2024',
    bullets: [
      'Engaged in practices and hitting sessions 5 days a week to enhance the performance of 11 team players throughout the season',
      'Organized targeted hitting and footwork drills to improve player coordination, balance, and overall athletic capabilities',
      'Coordinated team meetings and events once a month, effectively fostering team cohesion and a top-10 NCAA ranking',
    ],
  },
];

const leadership = [
  {
    role: 'Service Chair',
    org: 'Texas Roundtable',
    period: 'Jan 2025 – Jun 2025',
    bullets: [
      'Revamped organization of selected representatives of various social, spirit and honorary student organizations at UT Austin',
      'Fostered partnerships with service organizations to drive community engagement and support for underserved students',
      'Co-led the planning and execution of Pancakes for a Purpose, a campus-wide fundraising event that raised $2k+ for UT Outpost',
    ],
  },
  {
    role: 'Associate',
    org: 'Texas Venture Group',
    period: 'Jan 2025 – Present',
    bullets: [
      'Selected as one of 10 from 200+ applicant pool (<5% acceptance rate)',
      'Source, due diligence, and market research through 10-week intensive venture capital curriculum',
      'Compose weekly market updates highlighting alternative investment trends and market insights for club deliverables',
    ],
  },
  {
    role: 'Treasurer → Alumni Liaison',
    org: 'Texas Wranglers',
    period: 'Sep 2023 – Present',
    bullets: [
      'Served as two-time treasurer and executive board member to run service, social, recruitment, and alumni events',
      'Oversee $100k budget for non-profit service and spirit organization with over 100+ members',
      'Manage bookkeeping and tax filing processes to comply with 501(c)(3) regulations',
      'Volunteer 100+ hours and fundraise $15k+ yearly for Easterseals Lonestar, a rehabilitation center for disabled people',
    ],
  },
  {
    role: 'Recruitment Ambassador',
    org: 'Canfield Business Honors Program',
    period: 'May 2024 – Dec 2024',
    bullets: [
      'Orchestrate monthly recruitment activities such as campus tours for incoming students interested in CBHP',
      'Present slides about CBHP during orientations and recruiting events biweekly; highlight application process and program benefits',
      'Created new initiative of tabling at local, underprivileged high schools to spread awareness about CBHP',
    ],
  },
];

const honors = [
  'University Honors (3×) — Fall 2023 – Present',
  'Salutatorian, Clear Lake High School — Fall 2023',
  'National Merit Semifinalist — Fall 2023',
];

const skills = [
  { label: 'Technical', value: 'Word, Excel, PowerPoint, C, Java, Assembly, R Studio, Intuit QuickBooks' },
  { label: 'Languages', value: 'Advanced Bengali, Limited Working Proficiency in Spanish' },
  { label: 'Interests', value: 'International Travel, Hiking, Tennis, Golf, Poker, Austin Restaurants, Comedy Shows, Podcasts' },
];

function EntryCard({ title, subtitle, period, bullets }) {
  return (
    <div className="cv-entry">
      <div className="cv-entry__header">
        <div>
          <h4 className="cv-entry__title">{title}</h4>
          <p className="cv-entry__subtitle">{subtitle}</p>
        </div>
        <span className="cv-entry__period">{period}</span>
      </div>
      {bullets && bullets.length > 0 && (
        <ul className="cv-entry__bullets">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function CV() {
  return (
    <section id="resume">
      {/* Education */}
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <span className="section-index">02 / RESUME</span>
      </div>
      <div className="cv-block">
        <div className="cv-edu-highlight">
          <h3 className="cv-edu-highlight__school">
            The University of Texas at Austin
          </h3>
          <div className="cv-edu-highlight__degrees">
            {education.map((e) => (
              <p key={e.degree} className="cv-edu-highlight__degree">
                {e.degree}
              </p>
            ))}
          </div>
          <div className="cv-edu-highlight__stats">
            <span>GPA: <strong>3.81 / 4.00</strong></span>
            <span className="cv-edu-highlight__divider">|</span>
            <span>SAT: <strong>1570 / 1600</strong></span>
            <span className="cv-edu-highlight__divider">|</span>
            <span>May 2027</span>
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="section-header">
        <h2 className="section-title">Experience</h2>
        <span className="section-index">03 / CAREER</span>
      </div>
      <div className="cv-block">
        {experience.map((e) => (
          <EntryCard
            key={e.role + e.company}
            title={e.role}
            subtitle={`${e.company} — ${e.location}`}
            period={e.period}
            bullets={e.bullets}
          />
        ))}
      </div>

      {/* Leadership */}
      <div className="section-header">
        <h2 className="section-title">Leadership</h2>
        <span className="section-index">04 / INVOLVEMENT</span>
      </div>
      <div className="cv-block">
        {leadership.map((l) => (
          <EntryCard
            key={l.role + l.org}
            title={l.role}
            subtitle={l.org}
            period={l.period}
            bullets={l.bullets}
          />
        ))}
      </div>

      {/* Honors */}
      <div className="section-header">
        <h2 className="section-title">Honors</h2>
        <span className="section-index">05 / RECOGNITION</span>
      </div>
      <div className="cv-block">
        <ul className="cv-honors">
          {honors.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>

      {/* Skills & Interests */}
      <div className="section-header">
        <h2 className="section-title">Additional</h2>
        <span className="section-index">06 / INFO</span>
      </div>
      <div className="cv-block">
        <div className="cv-skills-grid">
          {skills.map((s) => (
            <div key={s.label} className="cv-skill-row">
              <span className="cv-skill-row__label">{s.label}</span>
              <span className="cv-skill-row__value">{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
