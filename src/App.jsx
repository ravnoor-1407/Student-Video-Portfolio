import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Expertise from './components/Expertise.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import AmbientMusic from './components/AmbientMusic.jsx';
import { LiveProfileProvider } from './context/LiveProfileContext.jsx';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <LiveProfileProvider>
        <div className="min-h-screen bg-[#c4b5fd] text-[#0b1020]">
          {!loaded && <Preloader onFinish={() => setLoaded(true)} />}
          <Navbar />
          <main>
            <Hero />
            <About />
            <Expertise />
            <Skills />
            <Projects />
            <Certifications />
            <Contact />
          </main>
          <Footer />
          <AmbientMusic />
        </div>
      </LiveProfileProvider>
    </MotionConfig>
  );
}
