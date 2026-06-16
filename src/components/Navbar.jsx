import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { navLinks } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = navLinks.map((link) => link.href.slice(1));
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const menuVariants = {
    open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    closed: { x: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
  };

  const renderNavLinks = () =>
    navLinks.map((link) => (
      <a
        key={link.href}
        href={link.href}
        className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          handleNavClick(link.href);
        }}
      >
        {link.label}
      </a>
    ));

  const renderHireMe = () => (
    <a
      href="#contact"
      className="btn btn-primary nav-cta"
      onClick={(e) => {
        e.preventDefault();
        handleNavClick('#contact');
      }}
    >
      Hire Me
    </a>
  );

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      <motion.nav
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="navbar-container container">
          <a href="#hero" className="navbar-logo" onClick={() => handleNavClick('#hero')}>
            <span className="logo-icon">NK</span>
            <span className="logo-text">
              Naveen<span className="gradient-text">.dev</span>
            </span>
          </a>

          <div className="navbar-links">
            {renderNavLinks()}
            {renderHireMe()}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="mobile-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.aside
              className="mobile-menu-panel"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {renderNavLinks()}
              {renderHireMe()}
            </motion.aside>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
