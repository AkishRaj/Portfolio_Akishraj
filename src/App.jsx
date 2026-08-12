import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import SignalCursor from './components/SignalCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Marquee from './components/Marquee';
import About from './components/About';
import CyberProjects from './components/CyberProjects';
import WebProjects from './components/WebProjects';
import Services from './components/Services';
import Stats from './components/Stats';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [lenisInstance, setLenisInstance] = useState(null);

  const cyberSkills = [
    'SIEM', 'SOC ANALYST', 'SPLUNK', 'WIRESHARK', 'MITRE ATT&CK',
    'ISOLATION FOREST', 'THREAT DETECTION', 'PYTHON', 'LOG ANALYSIS',
    'CIC-IDS2017', 'SNORT', 'LINUX SECURITY'
  ];

  const webSkills = [
    'HTML5 / CSS3', 'JAVASCRIPT ES6+', 'REACT.JS', 'WORDPRESS',
    'SHOPIFY', 'RESPONSIVE DESIGN', 'GIT', 'TAILWINDCSS',
    'REST APIS', 'GSAP', 'NODE.JS', 'UI/UX DEVELOPMENT'
  ];

  // Initialize Lenis Smooth Inertia Scroll & GSAP ScrollTrigger
  useEffect(() => {
    if (!preloaderDone) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0,
    });

    setLenisInstance(lenis);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Accent Color Dynamic Shift Logic (Cyber #39FF88 vs Web Dev #5B5CFB)
    const updateAccent = (color) => {
      document.documentElement.style.setProperty('--accent-color', color);
    };

    // Trigger for Cybersecurity sections
    ScrollTrigger.create({
      trigger: '#cyber-projects',
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => updateAccent('#39FF88'),
      onEnterBack: () => updateAccent('#39FF88'),
    });

    // Trigger for Web Dev sections
    ScrollTrigger.create({
      trigger: '#web-projects',
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => updateAccent('#5B5CFB'),
      onEnterBack: () => updateAccent('#5B5CFB'),
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [preloaderDone]);

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F0] overflow-x-hidden">
      {/* Boot Preloader Sequence */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Main Portfolio Content */}
      <div className={`transition-opacity duration-700 ${preloaderDone ? 'opacity-100' : 'opacity-0'}`}>
        <SignalCursor />
        <Navbar lenis={lenisInstance} />
        
        <main>
          <Hero />
          <Manifesto />
          <Marquee items={cyberSkills} title="CORE COMPETENCIES // CYBERSECURITY" accentColor="#39FF88" />
          <About />
          <CyberProjects />
          <WebProjects />
          <Marquee items={webSkills} reverse={true} title="CORE COMPETENCIES // WEB DEVELOPMENT" accentColor="#5B5CFB" />
          <Services />
          <Stats />
          <Timeline />
          <Contact />
        </main>

        <Footer lenis={lenisInstance} />
      </div>
    </div>
  );
}
