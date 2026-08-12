import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';

export default function Footer({ lenis }) {
  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full py-12 px-6 md:px-16 bg-[#080808] border-t border-[#1C1C1C] font-mono text-xs text-[#8E8E93] select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Info */}
        <div className="flex flex-col space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 text-[#F5F5F0] font-bold tracking-wider">
            <Terminal size={14} className="text-[var(--accent-color)]" />
            <span>AKISH RAJ</span>
            <span className="text-[#333]">|</span>
            <span className="text-[var(--accent-color)] text-[10px]">— SECURE & CREATIVE</span>
          </div>
          <span className="text-[11px]">
            © {new Date().getFullYear()} AKISH RAJ. ALL RIGHTS RESERVED.
          </span>
        </div>

        {/* Center Operational Status */}
         <div className="text-center">
            <p className="mono mb-0" style={{ fontSize: '0.9rem', color: 'var(--accent-color)' }}>
              "ENGINEERING TRUST. DESIGNING EXPERIENCES."
            </p>
          </div>

        {/* Right Back To Top */}
        <button
          onClick={scrollToTop}
          className="group flex items-center space-x-2 px-4 py-2 rounded bg-[#121212] border border-[#222] hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-colors"
          data-cursor="TOP"
        >
          <span>BACK TO TOP</span>
          <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
