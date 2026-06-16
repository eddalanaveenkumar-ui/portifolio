import { motion } from 'framer-motion';
import { timeline } from '../data/portfolioData';
import './Timeline.css';

export default function Timeline() {
  return (
    <section id="timeline" className="section timeline-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>My <span className="gradient-text">Journey</span></h2>
          <p>The path that led me here</p>
        </motion.div>

        <div className="timeline-track">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot-wrapper">
                <div className="timeline-dot">
                  <div className="timeline-dot-inner" />
                </div>
              </div>
              <div className="timeline-content glass">
                <span className="timeline-year gradient-text">{item.year}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
