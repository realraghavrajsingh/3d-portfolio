import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          Career Journey
        </motion.h2>

        <div className="timeline">
          {resumeData.experience.map((exp, index) => (
            <motion.div 
              key={exp.id}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="timeline-content glass-card">
                <span className="duration">{exp.duration}</span>
                <h3 className="role">{exp.role}</h3>
                <div className="company-wrapper">
                  <img src={exp.logo} alt={`${exp.company} logo`} className="company-logo" onError={(e) => { e.target.style.display = 'none' }} />
                  <h4 className="company">
                    <span className="company-name">{exp.company}</span>
                    <span className="location">| {exp.location}</span>
                  </h4>
                </div>
                <p className="description">{exp.description}</p>
                <div className="tech-stack">
                  {exp.technologies.map(tech => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
