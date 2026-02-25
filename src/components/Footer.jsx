import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <span className="footer__brand">
            MS<span className="footer__dot">.</span>
          </span>
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Mehran Sarker. All rights reserved.
          </p>
        </div>
        <div className="footer__links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:hello@example.com">Email</a>
        </div>
      </div>
    </footer>
  );
}
