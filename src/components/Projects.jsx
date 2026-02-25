import './Projects.css';

const projects = [
  {
    num: '001',
    title: 'Market Analytics Platform',
    category: 'Full-Stack / Data',
    image:
      'https://images.unsplash.com/photo-1494809610410-51c3f0d80309?q=80&w=2000&auto=format&fit=crop',
  },
  {
    num: '002',
    title: 'Venture Pipeline Tool',
    category: 'Product / Strategy',
    image:
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop',
  },
  {
    num: '003',
    title: 'Smart Grid Monitor',
    category: 'ECE / IoT',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop',
  },
];

export default function Projects() {
  return (
    <section id="work">
      <div className="section-header">
        <h2 className="section-title">The Work</h2>
        <span className="section-index">01 / PROJECTS</span>
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <article
            key={p.num}
            className={`project-card ${i === 2 ? 'project-card--wide' : ''}`}
          >
            <div className="project-card__scanlines" />
            <img src={p.image} alt={p.title} className="project-card__img" />
            <div className="project-card__info">
              <span className="project-card__num">CASE {p.num}</span>
              <h3 className="project-card__title">{p.title}</h3>
              <span className="project-card__cat">{p.category}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
