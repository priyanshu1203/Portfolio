import React from 'react';
import { motion } from 'framer-motion';
import styles from './CV.module.css';
import { FiDownload } from 'react-icons/fi';
import resumePDF from '../../assets/Priyanshu_CV_Final intern.pdf';

const CV = () => {
  const education = [
    {
      degree: 'Bachelor of Technology - Computer Science and Engineering',
      institution: 'Lovely Professional University Phagwara, Punjab',
      period: 'Aug’ 23 - Present',
      description: ''
    },
    {
      degree: 'Intermediate',
      institution: 'Kendriya Vidyalaya AMC Cantonment, Lucknow',
      period: 'Apr’ 21 – Mar’ 22',
      description: 'Percentage: 74.8'
    },
    {
      degree: 'Matriculation',
      institution: 'Kendriya Vidyalaya AMC Cantonment, Lucknow',
      period: 'Apr’ 19 – Mar’ 20',
      description: 'Percentage: 78.2'
    }
  ];

  return (
    <section className={styles.cv} id="cv">
      <div className={`container ${styles.cvContainer}`}>
        <motion.div 
          className={styles.heading}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNum}>05.</span>
          <h2>Education</h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.timeline}>
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3 className={styles.role}>{edu.degree} <span>@ {edu.institution}</span></h3>
                <p className={styles.period}>{edu.period}</p>
                {edu.description && <p className={styles.description}>{edu.description}</p>}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className={styles.downloadWrapper}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.a 
            href={resumePDF}
            download="Priyanshu_CV.pdf" 
            className={styles.downloadBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiDownload className={styles.downloadIcon} />
            <span>Download Full Resume</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CV;
