import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-content">
          <motion.div 
            className="contact-info glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's build something amazing together.</h3>
            <p>I am currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <div className="info-items">
              <div className="info-item">
                <Mail className="icon" />
                <a href={`mailto:${resumeData.personalInfo.email}`}>{resumeData.personalInfo.email}</a>
              </div>
              <div className="info-item">
                <Phone className="icon" />
                <span>{resumeData.personalInfo.phone}</span>
              </div>
              <div className="info-item">
                <MapPin className="icon" />
                <span>{resumeData.personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.form 
            className="contact-form glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="input-group">
              <input type="text" placeholder="Name" required />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Email" required />
            </div>
            <div className="input-group">
              <textarea placeholder="Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-primary">Send Message</button>
          </motion.form>
        </div>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Raghav Raj Singh. Built with React Three Fiber.</p>
      </footer>
    </section>
  );
};

export default Contact;
