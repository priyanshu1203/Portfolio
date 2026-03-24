import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Magnetic from '../Magnetic/Magnetic';
import { FiSun, FiMoon } from 'react-icons/fi';
import resumePDF from '../../assets/Priyanshu_CV_Final intern.pdf';
import styles from './Navbar.module.css';

const Navbar = () => {
  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Contact'];

  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
  };

  return (
    <motion.nav 
      className={styles.navbar}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <Magnetic>
            <motion.span 
              whileHover={{ scale: 1.1, color: 'var(--accent-blue)' }}
            >
              Dev<span className={styles.dot}>.</span>
            </motion.span>
          </Magnetic>
        </div>
        
        <ul className={styles.navLinks}>
          {navLinks.map((link, index) => (
            <motion.li 
              key={link}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
            >
              <Magnetic>
                <a href={`#${link.toLowerCase()}`} className={styles.link}>
                  {link}
                </a>
              </Magnetic>
            </motion.li>
          ))}
        </ul>
        
        <div className={styles.navActions}>
          <Magnetic>
            <motion.button 
              className={styles.themeToggle} 
              onClick={toggleTheme} 
              aria-label="Toggle Theme"
              whileHover={{ scale: 1.1, color: 'var(--accent-blue)' }}
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </motion.button>
          </Magnetic>
          <Magnetic>
            <motion.a 
              href={resumePDF}
              download="Priyanshu_CV.pdf"
              className={styles.resumeBtn}
              whileHover={{ scale: 1.05, backgroundColor: 'var(--accent-blue)', color: 'var(--bg-color)' }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.a>
          </Magnetic>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
