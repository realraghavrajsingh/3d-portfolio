import React from 'react';
import Navbar from './components/ui/Navbar';
import HeroCanvas from './components/canvas/HeroCanvas';
import HeroOverlay from './components/ui/HeroOverlay';
import Experience from './components/ui/Experience';
import Skills from './components/ui/Skills';
import Projects from './components/ui/Projects';
import Contact from './components/ui/Contact';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <section className="hero" style={{ position: 'relative', width: '100%', height: '100vh' }}>
        <HeroCanvas />
        <HeroOverlay />
      </section>
      
      {/* Scrollable content area */}
      <div style={{ position: 'relative', zIndex: 1, background: 'var(--bg)' }}>
        <main className="main-content">
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
