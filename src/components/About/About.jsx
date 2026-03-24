import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={styles.about} id="about">
      <div className={`container ${styles.aboutContainer}`}>
        <motion.div 
          className={styles.heading}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNum}>01.</span>
          <h2>About Me</h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.content}>
          <motion.div 
            className={styles.textContent}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Data tells stories—I focus on finding the ones that matter.
            </p>
            <p>
              I’m a Data Science student who enjoys turning messy data into clear insights. Whether it’s analyzing loan approvals or uncovering sales trends, I focus on building solutions that drive decisions, not just visuals.
            </p>
            <p>
              I work with Python, SQL, Power BI, and Excel, but what really defines my approach is curiosity—asking better questions, digging deeper, and making data actually useful.
            </p>
            <p>
              Still learning, still building, and always aiming to create work that makes an impact.
            </p>
          </motion.div>

          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className={styles.imageBlock}>
               <img 
                 src="https://media.licdn.com/dms/image/v2/D5603AQG23yRR4qkO2g/profile-displayphoto-scale_400_400/B56ZrAkDxDG4Ag-/0/1764167270714?e=1775692800&v=beta&t=zXy5VZRSLiTjaxBZvt9OzcweeCEn3NMhvvfkDWvdUW8" 
                 alt="Priyanshu Yadav" 
                 className={styles.profileImage} 
               />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
