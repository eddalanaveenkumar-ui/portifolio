import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiArrowRight, HiExternalLink } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="project-not-found">
        <h1>Project not found</h1>
        <Link to="/" className="btn btn-primary">
          <HiArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="project-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="project-detail-header">
        <div className="container">
          <Link to="/" className="back-link">
            <HiArrowLeft size={18} /> Back to Portfolio
          </Link>

          <motion.div
            className="project-detail-intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="project-detail-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
          </motion.div>

          <motion.div
            className="project-detail-meta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="meta-item">
              <span className="meta-label">Role</span>
              <span className="meta-value">{project.role}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Duration</span>
              <span className="meta-value">{project.duration}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Client</span>
              <span className="meta-value">{project.client}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Industry</span>
              <span className="meta-value">{project.industry}</span>
            </div>
          </motion.div>

          {/* Links */}
          {(project.liveUrl || project.githubUrl) && (
            <motion.div
              className="project-detail-links"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <HiExternalLink size={18} /> Visit Live Site
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <FaGithub size={18} /> View Source
                </a>
              )}
            </motion.div>
          )}
        </div>
      </div>

      <div className="container project-detail-body">
        {/* Problem */}
        <motion.section
          className="detail-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-label">The Problem</h2>
          <p className="detail-text">{project.problem}</p>
        </motion.section>

        {/* Process */}
        <motion.section
          className="detail-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="section-label">The Process</h2>
          <div className="process-grid">
            {project.process.map((step, index) => (
              <div key={index} className="process-step">
                <div className="process-number">{String(index + 1).padStart(2, '0')}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Results */}
        <motion.section
          className="detail-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="section-label">The Results</h2>
          <div className="results-grid">
            {project.outcome.metrics.map((metric, index) => (
              <div key={index} className="result-card">
                <span className="result-value gradient-text">{metric.value}</span>
                <span className="result-label">{metric.label}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Navigation */}
        <div className="project-nav">
          <Link to="/" className="btn btn-secondary">
            <HiArrowLeft size={18} /> Back to Portfolio
          </Link>
          <a href="#contact" className="btn btn-primary">
            Start a Similar Project <HiArrowRight size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
