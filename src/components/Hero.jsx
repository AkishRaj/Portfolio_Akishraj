import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, Shield, Code2, Terminal } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef(null);
  const wordmarkRef = useRef(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const [typedRole, setTypedRole] = useState('');
  const fullRoleText = 'Cybersecurity Analyst — Web Developer';

  const titleChars = 'AKISH RAJ'.split('');
  const glyphPool = '0123456789ABCDEF!@#$%^&*()_+-=[]{}|;:,.<>?/~';

  // Array to track state of each character in "AKISH RAJ"
  const [charStates, setCharStates] = useState(
    titleChars.map((char) => ({
      targetChar: char,
      currentChar: char === ' ' ? ' ' : glyphPool[Math.floor(Math.random() * glyphPool.length)],
      isDecrypted: false,
    }))
  );

  // Typewriter effect for role line
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullRoleText.length) {
        setTypedRole(fullRoleText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  // Decryption Beam & Canvas 2D Log Matrix
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Generate terminal log data
    const logLines = [
      '0x7FFD9B4A: [SOC_ALERT] Anomaly score 0.89 detected on subnet 192.168.1.0/24',
      '0x414B4953: IsolationForest(contamination=0.05, n_estimators=100).fit(X_train)',
      '0x52414A00: Splunk SPL: index=security sourcetype=dns_query | stats count by query',
      '0x8899AABB: import { useState, useEffect, useRef } from "react"; // React DOM',
      '0xCCDDEEFF: GSAP.to(".card", { clipPath: "polygon(0 0, 100% 0, 100% 100%)" });',
      '0x12345678: [MITRE ATT&CK] Technique T1059.001 - PowerShell Command Execution',
      '0x90ABCDEF: Wireshark: TCP SYN Flood flag detected from source 10.0.0.145',
      '0x00112233: CompTIA Security+ SY0-701 & ISC2 CC Verification Hash [VALID]',
      '0x44556677: const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });',
      '0x88993311: SRIHER B.Tech Cybersecurity CGPA: 8.00 // June 2026 Grad',
    ];

    // Build dense background grid of text logs
    const cols = Math.floor(canvas.width / 260) + 1;
    const rows = Math.floor(canvas.height / 28) + 1;
    const logGrid = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        logGrid.push({
          x: c * 260 + (r % 2 === 0 ? 0 : 130),
          y: r * 28 + 20,
          text: logLines[(r + c) % logLines.length],
          speed: 0.3 + Math.random() * 0.4,
        });
      }
    }

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '10px "JetBrains Mono", monospace';

      // 1. Draw Canvas Terminal Logs with Cursor Beam Sharpening
      logGrid.forEach((item) => {
        item.y += item.speed;
        if (item.y > canvas.height + 30) {
          item.y = -30;
        }

        const dx = mousePos.current.x - item.x;
        const dy = mousePos.current.y - item.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const beamRadius = 220;
        if (dist < beamRadius) {
          // Sharpen log lines inside cursor beam radius
          const factor = 1 - dist / beamRadius;
          ctx.fillStyle = `rgba(57, 255, 136, ${0.12 + factor * 0.78})`;
          ctx.fillText(item.text, item.x, item.y);
        } else {
          // Low opacity background default
          ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
          ctx.fillText(item.text, item.x, item.y);
        }
      });

      // 2. Calculate Decryption Radius for Wordmark Characters
      if (wordmarkRef.current) {
        const charElements = wordmarkRef.current.querySelectorAll('.hero-char');
        charElements.forEach((el, idx) => {
          const rect = el.getBoundingClientRect();
          const charCenterX = rect.left + rect.width / 2;
          const charCenterY = rect.top + rect.height / 2;

          const dx = mousePos.current.x - charCenterX;
          const dy = mousePos.current.y - charCenterY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const isNear = dist < 200;

          setCharStates((prev) => {
            const next = [...prev];
            if (next[idx].targetChar === ' ') return next;

            if (isNear) {
              next[idx].currentChar = next[idx].targetChar;
              next[idx].isDecrypted = true;
            } else {
              // Glitch back to random noise periodically
              if (Math.random() < 0.2) {
                next[idx].currentChar = glyphPool[Math.floor(Math.random() * glyphPool.length)];
              }
              next[idx].isDecrypted = false;
            }
            return next;
          });
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    
    <section 
      id="hero" 
      className="relative w-full min-h-screen flex flex-col justify-between items-center px-6 pt-28 pb-12 overflow-hidden select-none"
      data-cursor="DECRYPT"
    >
      {/* Background Decryption Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Grid texture overlay */}
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-40 z-0" />

      {/* Top Banner Tag */}
   

      {/* Hero Wordmark (Main Interactive Decrypt Centerpiece) */}
      <div className="relative z-10 my-auto text-center max-w-6xl w-full flex flex-col items-center">
        <h1 
          ref={wordmarkRef}
          className="font-sans font-black text-6xl sm:text-7xl md:text-8xl lg:text-[11vw] tracking-tighter leading-none flex flex-wrap justify-center items-center gap-1 sm:gap-2 my-4"
        >
          {charStates.map((state, i) => (
            <span
              key={i}
              className={`hero-char inline-block transition-colors duration-150 ${
                state.targetChar === ' ' ? 'w-6 sm:w-12' : ''
              } ${
                state.isDecrypted
                  ? 'text-[#F5F5F0] drop-shadow-[0_0_20px_rgba(57,255,136,0.6)] font-extrabold'
                  : 'text-[#444] font-mono hover:text-[var(--accent-color)]'
              }`}
            >
              {state.currentChar}
            </span>
          ))}
        </h1>






        {/* Typed Role Line */}
        <div className="font-mono text-sm sm:text-lg md:text-xl text-[#8E8E93] flex items-center justify-center space-x-2 mt-4">
          <Terminal size={18} className="text-[var(--accent-color)]" />
          <span className="text-[#F5F5F0]">{typedRole}</span>
          <span className="w-2 h-5 bg-[var(--accent-color)] animate-pulse inline-block" />
        </div>

        {/* Quick Discipline Micro-Badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-mono text-xs text-[#8E8E93]">
          <span className="px-3 py-1 bg-[#121212] border border-[#222] rounded flex items-center gap-1.5 hover:border-[var(--accent-color)] transition-colors">
            <Shield size={12} className="text-[var(--accent-cyber)]" /> CYBER SECURITY
          </span>
          <span className="px-3 py-1 bg-[#121212] border border-[#222] rounded flex items-center gap-1.5 hover:border-[var(--accent-web)] transition-colors">
            <Code2 size={12} className="text-[var(--accent-web)]" /> WEB DEVELOPER
          </span>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 flex flex-col items-center space-y-2 font-mono text-[11px] text-[#8E8E93] tracking-widest uppercase opacity-80 hover:opacity-100 transition-opacity">
        <span>SWIPE / SCROLL TO DECRYPT STORY</span>
        <div className="w-5 h-8 border border-[#333] rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-[var(--accent-color)] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
