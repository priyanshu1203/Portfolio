import React from 'react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';
import { FiGithub, FiLinkedin, FiInstagram, FiMail } from 'react-icons/fi';

const Contact = () => {
  return (
    <section className={styles.contact} id="contact">
      <div className={`container ${styles.contactContainer}`}>
        <motion.div 
          className={styles.heading}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNum}>06.</span>
          <h2>What's Next?</h2>
          <div className={styles.line}></div>
        </motion.div>

        <motion.div 
          className={styles.contactContent}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className={styles.title}>Get In Touch</h1>
          <p className={styles.description}>
            Although I'm not currently looking for any new opportunities, my inbox is always open. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <input type="text" id="name" required placeholder=" " />
              <label htmlFor="name">Name</label>
            </div>
            <div className={styles.inputGroup}>
              <input type="email" id="email" required placeholder=" " />
              <label htmlFor="email">Email</label>
            </div>
            <div className={styles.inputGroup}>
              <textarea id="message" required rows="5" placeholder=" "></textarea>
              <label htmlFor="message">Message</label>
            </div>
            <motion.button 
              type="submit" 
              className={styles.submitBtn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Say Hello
            </motion.button>
          </form>

          <div className={styles.socials}>
            <a href="https://github.com/priyanshu1203" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href="https://www.linkedin.com/in/priyanshu-yadav12/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="https://www.instagram.com/iampriyanshuyadav_12/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FiInstagram /></a>
            <a href="mailto:py1028691@gmail.com"><FiMail /></a>
          </div>
        </motion.div>
      </div>

      <footer className={styles.footer}>
        <p>Built with React & Framer Motion</p>
        <p className={styles.designer}>Designed & Developed by Priyanshu Yadav</p>
      </footer>
    </section>
  );
};

export default Contact;
