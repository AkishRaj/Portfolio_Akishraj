import React, { useState, useEffect } from 'react';
import { Shield, Code, Terminal, Menu, X } from 'lucide-react';

export default function Navbar({ lenis }) {
  const [currentTime, setCurrentTime] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Chennai, India Time (IST)
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
      setCurrentTime(now.toLocaleTimeString('en-US', options) + ' IST');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      if (lenis) {
        lenis.scrollTo(element);
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { label: ' MANIFESTO', target: 'manifesto' },
    { label: ' CYBER_SOC', target: 'cyber-projects' },
    { label: ' WEB_DEV', target: 'web-projects' },
    { label: ' SERVICES', target: 'services' },
    { label: ' TIMELINE', target: 'timeline' },
    { label: ' CONTACT', target: 'contact' },
  ];

}
