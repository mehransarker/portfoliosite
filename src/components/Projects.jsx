import './Projects.css';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack online store with product management, cart functionality, and secure checkout powered by Stripe.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: '#',
    live: '#',
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative task manager with real-time updates, drag-and-drop boards, and team workspaces.',
    tags: ['TypeScript', 'React', 'Firebase', 'Tailwind'],
    github: '#',
    live: '#',
  },
  {
    title: 'Weather Dashboard',
    description:
      'A clean weather app featuring 7-day forecasts, interactive maps, and location-based alerts.',
    tags: ['React', 'OpenWeather API', 'Chart.js'],
    github: '#',
    live: '#',
  },
  {
    title: 'Portfolio Website',
    description:
      'A personal portfolio site built with modern tooling, smooth animations, and a dark-themed design.',
    tags: ['React', 'Vite', 'CSS'],
    github: '#',
    live: '#',
  },
];

function ExternalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <span className="section-label">Work</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A selection of things I've built. Each project taught me something new.
        </p>
        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <ul className="project-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div className="project-card__links">
                <a href={project.github} aria-label="GitHub" className="project-card__link">
                  <GithubIcon />
                </a>
                <a href={project.live} aria-label="Live demo" className="project-card__link">
                  <ExternalIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
