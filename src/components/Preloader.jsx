import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [isDone, setIsDone] = useState(false);

  const logPool = [
    "[0.02s] KERNEL: Initializing security subsystems...",
    "[0.14s] SOC_NET: Mapping threat vectors & Splunk indexers...",
    "[0.31s] COMPILER: Translating CSS variables & JS bundles...",
    "[0.55s] MITRE_ATTACK: Loading T1059 execution matrix...",
    "[0.78s] CANVAS_2D: Allocating decryption text buffers...",
    "[0.94s] SYSTEM: Dual identity threads synchronized.",
    "[1.00s] ACCESS GRANTED. Launching interface..."
  ];

  useEffect(() => {
    let currentProgress = 0;
    let logIndex = 0;

    const timer = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 12) + 5;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);

      if (logIndex < logPool.length && currentProgress > (logIndex + 1) * 14) {
        setLogs((prev) => [...prev, logPool[logIndex]]);
        logIndex++;
      }

      if (currentProgress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsDone(true);
          // Trigger hard directional video wipe cut
          gsap.to('.preloader-container', {
            clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
            duration: 1,
            ease: 'power4.inOut',
            onComplete: () => {
              if (onComplete) onComplete();
            }
          });
        }, 400);
      }
    }, 60);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="preloader-container fixed inset-0 z-[10000] bg-[#0A0A0A] text-[#F5F5F0] flex flex-col justify-between p-8 md:p-16 font-mono select-none overflow-hidden"
         style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}>
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#222] pb-4 text-xs tracking-widest text-[#8E8E93]">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#39FF88] animate-ping" />
          <span>AKISH_RAJ_BOOT_V2.6</span>
        </div>
        <div>SOC_ANALYST // WEB_DEV</div>
      </div>

      {/* Middle Console Logs */}
      <div className="my-auto max-w-2xl space-y-2 text-xs md:text-sm text-[#8E8E93]">
        {logs.map((log, index) => (
          <div key={index} className="flex items-center space-x-2 animate-pulse">
            <span className="text-[#39FF88]">&gt;</span>
            <span className="text-[#F5F5F0]">{log}</span>
          </div>
        ))}
      </div>

      {/* Bottom Counter & Bar */}
      <div className="border-t border-[#222] pt-6 flex flex-col space-y-4">
        <div className="flex justify-between items-baseline">
          <span className="text-xs uppercase tracking-widest text-[#8E8E93]">Initializing Experience</span>
          <span className="text-4xl md:text-6xl font-bold tracking-tighter text-[#39FF88]">
            {progress.toString().padStart(3, '0')}%
          </span>
        </div>
        <div className="w-full bg-[#1A1A1A] h-1 overflow-hidden">
          <div 
            className="bg-[#39FF88] h-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
