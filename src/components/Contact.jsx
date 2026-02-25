import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="cta-text">Let's Connect</div>

      <div className="contact__details">
        <div className="contact__item">
          <span className="contact__label">Email</span>
          <a href="mailto:mehran.sarker@utexas.edu" className="contact__value">
            mehran.sarker@utexas.edu
          </a>
        </div>
        <div className="contact__item">
          <span className="contact__label">Phone</span>
          <a href="tel:+17138172196" className="contact__value">
            (713) 817-2196
          </a>
        </div>
        <div className="contact__item">
          <span className="contact__label">LinkedIn</span>
          <a
            href="https://linkedin.com/in/mehran-sarker"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__value"
          >
            linkedin.com/in/mehran-sarker
          </a>
        </div>
      </div>

      <p className="contact__copy">
        &copy; {new Date().getFullYear()} Mehran Sarker
      </p>
    </section>
  );
}
