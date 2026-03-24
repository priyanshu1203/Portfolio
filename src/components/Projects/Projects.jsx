import React from 'react';
import { motion } from 'framer-motion';
import styles from './Projects.module.css';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: 'Loan Approval Dashboard',
      description: 'Built a Power BI dashboard with AI/ML integration for predictive analysis. Preprocessed applicant data, trained Logistic Regression/Decision Tree models, and connected ML output to Power BI for real-time visualization of approval probabilities. Processed 10K+ records achieving ~85% prediction accuracy, reducing manual screening effort by ~40%.',
      tech: ['Power BI', 'Python', 'Machine Learning', 'DAX', 'Predictive Analytics'],
      github: 'https://github.com/priyanshu1203/Loan-Approval-Prediction-Dashboard',
      external: '#'
    },
    {
      title: 'Sales Insights Dashboard',
      description: 'Developed an interactive Excel dashboard using the Sample Superstore dataset to analyze regional sales. Created dynamic pivot tables and KPIs with conditional formatting. Analyzed 9.8K+ transactions to identify high-performing regions and profit-draining products, improving insight delivery speed by ~50%.',
      tech: ['Excel', 'Pivot Tables', 'Data Visualization', 'KPI Metrics', 'Business Analytics'],
      github: 'https://github.com/priyanshu1203/INC-5000-COMPANY-GROWTH-ANALYSIS',
      external: '#'
    },
    {
      title: 'ShopHub E-Commerce Platform',
      description: 'Built a full-stack e-commerce application using the MERN stack. Features secure JWT authentication, responsive React UI, RESTful APIs, cart management, dynamic product search, and an admin dashboard. Optimized state management and backend queries for performance and smooth user experience.',
      tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind', 'JWT'],
      github: 'https://github.com/priyanshu1203/Shop-Hub',
      external: '#'
    }
  ];

  return (
    <section className={styles.projects} id="projects">
      <div className={`container ${styles.projectsContainer}`}>
        <motion.div 
          className={styles.heading}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionNum}>03.</span>
          <h2>Some Things I've Built</h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
