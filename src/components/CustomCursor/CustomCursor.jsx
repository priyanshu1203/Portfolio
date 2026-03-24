import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  
  const cursorXSpringOuter = useSpring(cursorX, { damping: 30, stiffness: 300, mass: 1 });
  const cursorYSpringOuter = useSpring(cursorY, { damping: 30, stiffness: 300, mass: 1 });

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') !== null || 
        target.closest('button') !== null ||
        target.classList.contains('hover-target')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  // Don't render on mobile/touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <motion.div
        className={styles.cursorInner}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{ scale: isHovered ? 2.5 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className={styles.cursorOuter}
        style={{
          x: cursorXSpringOuter,
          y: cursorYSpringOuter,
        }}
        animate={{ 
          scale: isHovered ? 1.5 : 1,
          opacity: isHovered ? 0 : 1 
        }}
        transition={{ duration: 0.3 }}
      />
    </>
  );
};

export default CustomCursor;
