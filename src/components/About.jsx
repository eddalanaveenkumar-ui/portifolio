import { motion } from 'framer-motion';
import { HiDownload, HiArrowRight } from 'react-icons/hi';
import { personalInfo } from '../data/portfolioData';
import './About.css';

export default function About() {
  const { about } = personalInfo;

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>About <span className="gradient-text">Me</span></h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-image-glow" />
            <div className="about-image-frame">
              <img src={personalInfo.photo} alt={personalInfo.name} className="about-photo" />
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="about-greeting">
              Hi, I'm <span className="gradient-text">{personalInfo.displayName}</span>
            </h3>

            <div className="about-bullets">
              <div className="about-bullet">
                <span className="bullet-icon">🎓</span>
                <span className="bullet-text">{about.education}</span>
              </div>
              <div className="about-bullet">
                <span className="bullet-icon">📍</span>
                <span className="bullet-text">{about.location}</span>
              </div>
              <div className="about-bullet">
                <span className="bullet-icon">💼</span>
                <span className="bullet-text">{about.role}</span>
              </div>
            </div>

            <div className="about-interests">
              <h4 className="interests-title">🤖 Interested in</h4>
              <div className="interests-grid">
                {about.interests.map((interest, i) => (
                  <motion.span
                    key={interest}
                    className="interest-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="about-goal">
              <span className="goal-text">🚀 {about.goal}</span>
            </div>

            <div className="about-cta">
              <a href={personalInfo.resumeUrl} className="btn btn-primary" download>
                <HiDownload size={18} /> Download Resume
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                LinkedIn <HiArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
