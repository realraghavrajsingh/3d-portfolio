import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import './Projects.css';

const projectsList = [
  {
    title: "High-Throughput Microservices",
    description: "Designed and developed scalable Java/Spring Boot microservices architecture capable of handling intensive RESTful API traffic with optimized query execution.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Kubernetes"],
    github: "#",
    live: "#"
  },
  {
    title: "E-commerce Event Pipeline",
    description: "Built an event-driven data pipeline using Google Cloud Pub/Sub and Apache Kafka for reliable, asynchronous inter-service communication.",
    tech: ["Kafka", "GCP Pub/Sub", "Spring Boot", "ElasticSearch"],
    github: "#",
    live: "#"
  },
  {
    title: "Real-time Data Streaming",
    description: "Developed Scala/Spark data processing pipelines integrated with Kafka for streaming and processing large-scale datasets with sub-second retrieval.",
    tech: ["Scala", "Apache Spark", "Kafka", "ELK Stack"],
    github: "#",
    live: "#"
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      className="project-card glass-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tech">
          {project.tech.map(t => <span key={t}>{t}</span>)}
        </div>
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer"><Github size={20} /></a>
          <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={20} /></a>
        </div>
      </div>
      <div className="project-decoration" />
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="projects" className="section projects-section" ref={ref}>
      <div className="container">
        <motion.h2 
          className="section-title"
          style={{ y }}
        >
          Selected Projects
        </motion.h2>
        
        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
