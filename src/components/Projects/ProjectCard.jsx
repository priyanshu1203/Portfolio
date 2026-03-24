import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import styles from './Projects.module.css';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.1, type: "spring" }}
      className={styles.cardContainer}
    >
      <motion.div
        className={styles.projectCard}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ scale: 1.05 }}
      >
        <div className={styles.cardHeader} style={{ transform: "translateZ(80px)" }}>
          <div className={styles.folderIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="feather feather-folder"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <div className={styles.cardLinks}>
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Link" style={{ position: 'relative', zIndex: 10, cursor: 'pointer' }}><FiGithub /></a>
            {project.external && project.external !== '#' && (
              <a href={project.external} target="_blank" rel="noopener noreferrer" aria-label="External Link" style={{ position: 'relative', zIndex: 10, cursor: 'pointer' }}><FiExternalLink /></a>
            )}
          </div>
        </div>
        
        <h3 className={styles.projectTitle} style={{ transform: "translateZ(60px)" }}>{project.title}</h3>
        <p className={styles.projectDescription} style={{ transform: "translateZ(40px)" }}>{project.description}</p>
        
        <ul className={styles.projectTech} style={{ transform: "translateZ(20px)" }}>
          {project.tech.map((tech, i) => (
            <li key={i}>{tech}</li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
