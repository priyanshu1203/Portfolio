import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Loader.module.css';

const Loader = ({ onLoadingComplete }) => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadingComplete(), 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 1;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <motion.div 
      className={styles.loaderContainer}
      initial={{ y: 0 }}
      exit={{ y: "-100vh", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
    >
      <motion.div 
        className={styles.counter}
        animate={{ filter: `hue-rotate(${counter * 3.6}deg)` }}
      >
        {Math.min(counter, 100)}%
      </motion.div>
      <motion.div 
        className={styles.presents}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, scale: [1, 1.1, 1], filter: `hue-rotate(${counter * 2}deg)` }}
        transition={{ duration: 0.8, repeat: Infinity }}
      >
        Loading Awesomeness...
      </motion.div>
      
      <motion.div 
        className={styles.progressBar}
        style={{ width: `${Math.min(counter, 100)}%` }}
      />
    </motion.div>
  );
};

export default Loader;
