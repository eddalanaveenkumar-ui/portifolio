import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPaperAirplane, HiArrowRight } from 'react-icons/hi';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.name + ' <' + formData.email + '>')}`;
    window.open(mailtoLink, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>
            Let's Build Something <span className="gradient-text">Great</span>
          </h2>
          <p>{personalInfo.responseTime}</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="contact-info-title">Get in Touch</h3>
            <p className="contact-info-text">
              I'm always open to discussing new projects, creative ideas, or opportunities to
              be part of your vision.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <HiMail size={20} />
                </div>
                <div>
                  <span className="contact-detail-label">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-detail-value">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrapper linkedin">
                  <FaLinkedin size={18} />
                </div>
                <div>
                  <span className="contact-detail-label">LinkedIn</span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-detail-value"
                  >
                    Connect with me
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrapper github">
                  <FaGithub size={18} />
                </div>
                <div>
                  <span className="contact-detail-label">GitHub</span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-detail-value"
                  >
                    View my repos
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-availability">
              <span className="availability-dot" />
              Available for freelance & full-time opportunities
            </div>

            <div className="contact-availability-tags">
              <span className="availability-tag">✓ Internships</span>
              <span className="availability-tag">✓ Freelance</span>
              <span className="availability-tag">✓ AI Projects</span>
              <span className="availability-tag">✓ Full-Time Roles</span>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">✓</div>
                <h3>Message Sent!</h3>
                <p>Thank you! I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-submit">
                  Send Message <HiPaperAirplane size={18} />
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
