import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { HiMail, HiArrowUp, HiHeart } from 'react-icons/hi';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="logo-icon">NK</span>
            <span className="logo-text">
              Naveen<span className="gradient-text">.dev</span>
            </span>
          </div>

          <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
            <HiArrowUp size={20} />
          </button>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>

          <div className="footer-social">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="social-icon"
              aria-label="Email"
            >
              <HiMail size={20} />
            </a>
          </div>
        </div>

        <div className="footer-meta">
          <span className="footer-built-with">
            Built with <HiHeart size={14} className="footer-heart" /> using React + Framer Motion
          </span>
          <a
            href="https://github.com/eddalanaveenkumar-ui/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-source"
          >
            <FaGithub size={14} /> View Source Code
          </a>
        </div>
      </div>
    </footer>
  );
}
