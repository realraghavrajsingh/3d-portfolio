import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import './HeroOverlay.css';

const HeroOverlay = () => {
  const { personalInfo } = resumeData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0, 
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 10,
        mass: 1 
      } 
    }
  };

  return (
    <div className="hero-overlay">
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="greeting" variants={itemVariants}>
          Hi, I am
        </motion.p>
        <motion.h1 className="name" variants={itemVariants}>
          {personalInfo.name}
        </motion.h1>
        <motion.h2 className="role" variants={itemVariants}>
          {personalInfo.role}
        </motion.h2>
        
        <motion.p className="summary" variants={itemVariants}>
          {personalInfo.summary}
        </motion.p>

        <motion.div className="cta-group" variants={itemVariants}>
          <a href="#projects" className="btn-primary">View Work</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
        </motion.div>
      </motion.div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </div>
  );
};

export default HeroOverlay;
