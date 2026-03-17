import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [glassStyle, setGlassStyle] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 50) {
      setGlassStyle(true);
    } else {
      setGlassStyle(false);
    }
  });

  return (
    <motion.header 
      className={`navbar ${glassStyle ? 'glass' : ''}`}
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <div className="nav-brand">
        <span className="logo-text">RRS.</span>
      </div>

      <nav className="nav-links">
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </nav>

      <div className="nav-socials">
        <a href="https://github.com/realraghavrajsingh" target="_blank" rel="noreferrer"><Github size={20} /></a>
        <a href="https://linkedin.com/in/raghavrajsingh" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
        <a href="mailto:raghav.raj.singh30@gmail.com"><Mail size={20} /></a>
      </div>
    </motion.header>
  );
};

export default Navbar;
