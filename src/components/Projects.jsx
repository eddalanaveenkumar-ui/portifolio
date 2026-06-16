import { motion } from 'framer-motion';
import { HiArrowRight, HiExternalLink } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { projects } from '../data/portfolioData';
import './Projects.css';

const statusLabels = {
  Live: '● Live',
  'Open Source': '● Open Source',
  Production: '● Production',
};

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Featured <span className="gradient-text">Projects</span></h2>
          <p>Real projects with measurable impact — built with AI and modern technologies</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-tag">{project.tags[0]}</span>
                  <span className="project-tag">{project.tags[1]}</span>
                  <span className="project-tag">{project.tags[2]}</span>
                </div>
              </div>

              <div className="project-info">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  {project.status && (
                    <span
                      className="project-status-badge"
                      style={{ color: project.statusColor, borderColor: `${project.statusColor}44`, background: `${project.statusColor}11` }}
                    >
                      {statusLabels[project.status] || project.status}
                    </span>
                  )}
                </div>
                <p className="project-description">{project.shortDescription}</p>

                <div className="project-metrics">
                  {project.outcome.metrics.map((metric, i) => (
                    <div key={i} className="metric">
                      <span className="metric-value gradient-text">{metric.value}</span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="project-links">
                  <Link to={`/project/${project.id}`} className="project-link">
                    Case Study <HiArrowRight size={16} />
                  </Link>
                  <div className="project-link-icons">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-icon-link" title="View on GitHub">
                        <FaGithub size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-icon-link" title="Live site">
                        <HiExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
