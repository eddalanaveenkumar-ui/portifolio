import { motion } from 'framer-motion';
import {
  FaPython, FaReact, FaDocker, FaNodeJs, FaGitAlt, FaAws,
} from 'react-icons/fa';
import {
  SiFlask, SiOpenai, SiTensorflow, SiTypescript, SiPostgresql, SiChainlink,
} from 'react-icons/si';
import { techStackMarquee } from '../data/portfolioData';
import './TechMarquee.css';

const iconMap = {
  FaPython, FaReact, FaDocker, FaNodeJs, FaGitAlt, FaAws,
  SiFlask, SiOpenai, SiTensorflow, SiTypescript, SiPostgresql, SiChainlink,
};

export default function TechMarquee() {
  return (
    <section className="tech-marquee-section">
      <div className="container">
        <motion.div
          className="tech-marquee-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="tech-marquee-title">Tech Stack</span>
        </motion.div>
      </div>
      <div className="tech-marquee-track">
        <motion.div
          className="tech-marquee-content"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
        >
          {[...techStackMarquee, ...techStackMarquee].map((tech, i) => {
            const IconComponent = iconMap[tech.icon];
            return (
              <div key={i} className="tech-marquee-item">
                <div className="tech-marquee-icon-wrapper" style={{ borderColor: `${tech.color}33` }}>
                  {IconComponent && <IconComponent className="tech-marquee-icon" style={{ color: tech.color }} />}
                </div>
                <span className="tech-marquee-label">{tech.name}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
