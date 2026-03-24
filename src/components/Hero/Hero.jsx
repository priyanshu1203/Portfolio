import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import styles from './Hero.module.css';
import { FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".orb1", {
        y: "random(-20, 20)",
        x: "random(-20, 20)",
        rotation: 360,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut"
      });
      gsap.to(".orb2", {
        y: "random(-30, 30)",
        x: "random(-30, 30)",
        repeat: -1,
        yoyo: true,
        duration: 5,
        ease: "sine.inOut",
        delay: 1
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.8, ease: "easeOut" }
    })
  };

  const nameString = "Priyanshu Yadav.";
  const nameChars = nameString.split("");
  
  const roleString = "I turn messy data into insights.";
  const roleChars = roleString.split("");

  return (
    <section className={styles.hero} id="home" ref={containerRef}>
      <div className={`${styles.orb} orb1`} style={{ top: '20%', right: '15%', background: 'var(--accent-purple)' }}></div>
      <div className={`${styles.orb} orb2`} style={{ bottom: '10%', left: '10%', background: 'var(--accent-blue)' }}></div>
      
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <motion.p 
            className={styles.greeting}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hi, my name is
          </motion.p>
          
          <h1 className={styles.name}>
            {nameChars.map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, rotateX: 90, y: 40 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.05, type: "spring", stiffness: 100 }}
                style={{ display: "inline-block" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>
          
          <h2 className={styles.role}>
            {roleChars.map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.03 }}
                style={{ display: "inline-block" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h2>
          
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.8, type: "spring" }}
          >
            I'm a Data Science student passionate about turning complex datasets 
            into actionable insights and building solutions that drive real decisions.
          </motion.p>
          
          <motion.div 
            className={styles.cta}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8, type: "spring" }}
          >
            <motion.a 
              href="#projects" 
              className={styles.primaryBtn}
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 240, 255, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Check out my work
            </motion.a>
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
      >
        <span className={styles.scrollText}>Scroll Down</span>
        <FiArrowDown className={styles.scrollIcon} />
      </motion.div>
    </section>
  );
};

export default Hero;
