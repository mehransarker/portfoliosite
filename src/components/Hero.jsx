import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__title-wrap">
        <h1 className="hero__title">
          Mehran
          <br />
          <span className="hero__red">Sarker.</span>
        </h1>
      </div>
      <div className="hero__subtitle">
        <div className="hero__line-deco" />
        <span>Business &amp; Engineering — UT Austin '27</span>
      </div>
    </section>
  );
}
