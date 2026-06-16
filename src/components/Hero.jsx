import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight, HiPlay } from 'react-icons/hi';
import { personalInfo, floatingTechIcons } from '../data/portfolioData';
import './Hero.css';

function TypeWriter({ words }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <span className="typewriter">
      {words[wordIndex].slice(0, charIndex)}
      <span className="typewriter-cursor">|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="badge-dot" />
            Available for Projects
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hi, I'm{' '}
            <span className="gradient-text">{personalInfo.displayName}</span>
          </motion.h1>

          <motion.div
            className="hero-typed-line"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <TypeWriter words={personalInfo.typedRoles} />
          </motion.div>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {personalInfo.headline}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a href="#contact" className="btn btn-primary btn-lg">
              Hire Me <HiArrowRight size={20} />
            </a>
            <a href="#projects" className="btn btn-secondary btn-lg">
              <HiPlay size={20} /> View Work
            </a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {personalInfo.stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-value gradient-text">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="hero-image-wrapper">
            {/* Floating Tech Icons */}
            {floatingTechIcons.map((icon) => (
              <motion.div
                key={icon.label}
                className="floating-tech-icon"
                style={{ left: icon.x, top: icon.y }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + icon.delay }}
                whileHover={{ scale: 1.15 }}
              >
                <motion.span
                  className="tech-icon-label"
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3 + icon.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: icon.delay,
                  }}
                >
                  {icon.label}
                </motion.span>
              </motion.div>
            ))}

            <div className="hero-image-glow" />
            <div className="hero-image-frame">
              <img src={personalInfo.photo} alt={personalInfo.name} className="hero-photo" />
            </div>
            <div className="floating-card card-1">
              <div className="card-dot" style={{ background: '#22C55E' }} />
              AI Powered
            </div>
            <div className="floating-card card-2">
              <div className="card-dot" style={{ background: '#3B82F6' }} />
              React + Python
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
