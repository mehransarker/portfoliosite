import './About.css';

export default function About() {
  return (
    <section className="about">
      <div className="about__aside">
        <span className="about__label">The Approach</span>
      </div>
      <div className="about__content">
        <p className="about__lead">
          Great work lives at the intersection of disciplines. With dual degrees
          in Business Honors and ECE Honors at UT Austin, I approach every
          challenge through the lens of both{' '}
          <span className="about__highlight">strategic thinking</span> and
          technical precision.
        </p>
        <p className="about__lead">
          From venture capital diligence to deep-tech incubation, I've learned
          that the best solutions come from understanding both the market and the
          machine. I don't just build products — I build{' '}
          <span className="about__highlight">legacies</span>.
        </p>
        <p className="about__meta">
          Based in Austin, TX. Originally from Houston. Always building.
        </p>
      </div>
    </section>
  );
}
