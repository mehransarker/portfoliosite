import './About.css';

const skills = [
  'JavaScript', 'React', 'Node.js', 'Python',
  'TypeScript', 'HTML & CSS', 'Git', 'SQL',
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <span className="section-label">About</span>
        <h2 className="section-title">A bit about me</h2>
        <div className="about__grid">
          <div className="about__text">
            <p>
              I'm a passionate software developer who enjoys turning complex
              problems into simple, elegant solutions. With a strong foundation
              in both front-end and back-end technologies, I love building
              products that make a real impact.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open-source projects, or enjoying a good cup of
              coffee while reading about the latest in tech.
            </p>
            <p>
              I'm always open to new opportunities and collaborations. Feel free
              to reach out if you'd like to work together!
            </p>
          </div>
          <div className="about__skills">
            <h3 className="about__skills-title">Technologies I work with</h3>
            <ul className="about__skills-list">
              {skills.map((skill) => (
                <li key={skill} className="about__skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
