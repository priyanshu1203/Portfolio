import React from 'react';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';
import { FaPython, FaDatabase, FaChartPie, FaFileExcel, FaTable, FaProjectDiagram, FaChartBar, FaLaptopCode, FaChartLine } from 'react-icons/fa';

const Skills = () => {
  const skills = [
    { name: 'Python', icon: <FaPython color="#3776AB" /> },
    { name: 'SQL', icon: <FaDatabase color="#F29111" /> },
    { name: 'Power BI', icon: <FaChartPie color="#F2C811" /> },
    { name: 'Excel', icon: <FaFileExcel color="#217346" /> },
    { name: 'Pandas', icon: <FaTable color="#150458" /> },
    { name: 'TensorFlow', icon: <FaProjectDiagram color="#FF6F00" /> },
    { name: 'Tableau', icon: <FaChartBar color="#E97627" /> },
    { name: 'Jupyter', icon: <FaLaptopCode color="#F37626" /> },
    { name: 'Data Viz', icon: <FaChartLine color="#47A248" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <section className={styles.skills} id="skills">
      <div className={`container ${styles.skillsContainer}`}>
        <motion.div 
          className={styles.heading}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNum}>02.</span>
          <h2>My Skills</h2>
          <div className={styles.line}></div>
        </motion.div>

        <motion.div 
          className={styles.skillsGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              className={styles.skillItem}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(138, 43, 226, 0.15)', borderColor: 'var(--accent-purple)' }}
            >
              <div className={styles.iconWrapper}>
                {skill.icon}
              </div>
              <p className={styles.skillName}>{skill.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
