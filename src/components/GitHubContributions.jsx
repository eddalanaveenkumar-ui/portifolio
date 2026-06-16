import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import './GitHubContributions.css';

export default function GitHubContributions() {
  const [imgError, setImgError] = useState(false);
  const username = personalInfo.github.split('/').pop();

  return (
    <section className="github-contrib-section">
      <div className="container">
        <motion.div
          className="github-contrib-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="github-contrib-header">
            <FaGithub size={24} />
            <h3>
              GitHub <span className="gradient-text">Activity</span>
            </h3>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-contrib-link"
            >
              @{username} →
            </a>
          </div>

          <div className="github-contrib-graph">
            {imgError ? (
              <div className="github-contrib-fallback">
                <p>Contribution graph unavailable</p>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  View on GitHub →
                </a>
              </div>
            ) : (
              <img
                src={`https://ghchart.rshah.org/${username}`}
                alt={`${username}'s GitHub contribution chart`}
                className="github-contrib-img"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            )}
          </div>

          <p className="github-contrib-note">
            My open source contributions and project activity on GitHub
          </p>
        </motion.div>
      </div>
    </section>
  );
}
