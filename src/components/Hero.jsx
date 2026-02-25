import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <p className="hero__greeting">Hi, I'm</p>
        <h1 className="hero__name">
          Mehran Sarker<span className="hero__dot">.</span>
        </h1>
        <p className="hero__tagline">
          Software Developer &amp; Creative Problem Solver
        </p>
        <p className="hero__description">
          I build thoughtful, performant digital experiences. Currently focused
          on full-stack development and always looking for the next interesting
          challenge.
        </p>
        <div className="hero__cta">
          <a href="#projects" className="btn btn--primary">
            View Projects
          </a>
          <a href="#cv" className="btn btn--outline">
            My CV
          </a>
        </div>
      </div>
    </section>
  );
}
