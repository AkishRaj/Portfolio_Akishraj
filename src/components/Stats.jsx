import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ShieldCheck, Cpu, Users, GraduationCap, Flame, GitBranch } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const containerRef = useRef(null);

  const statsList = [
    {
      value: 2,
      suffix: '',
      label: 'INDUSTRY CERTIFICATIONS',
      subtitle: 'CompTIA Security+ (SY0-701) & ISC2 CC certified',
      icon: Award,
      accent: '#39FF88',
    },
    {
      value: 10,
      suffix: '+',
      label: 'CORE HANDS-ON PROJECTS',
      subtitle: 'AI-SIEM, DNS Tunneling, Traffic Analysis, SSH Detector',
      icon: ShieldCheck,
      accent: '#5B5CFB',
    },

    {
      value: 50,
      suffix: '+',
      label: 'TRYHACKME ROOMS COMPLETED',
      subtitle: 'Handle: aTester',
      icon: Flame,
      accent: '#5B5CFB',
    },
    {
      value: 35,
      suffix: '+',
      label: 'GITHUB REPOSITORIES',
      subtitle: 'Handle: AkishRaj',
      icon: GitBranch,
      accent: '#39FF88',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const numberEls = containerRef.current.querySelectorAll('.stat-number');

      numberEls.forEach((el) => {
        const targetVal = parseFloat(el.getAttribute('data-target'));
        const isDecimal = el.getAttribute('data-decimal') === 'true';

        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: targetVal,
            duration: 2,
            ease: 'power2.out',
            snap: isDecimal ? { textContent: 0.1 } : { textContent: 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
            onUpdate: function () {
              if (isDecimal) {
                el.textContent = parseFloat(this.targets()[0].textContent).toFixed(1);
              }
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" ref={containerRef} className="relative w-full py-28 px-6 md:px-16 bg-[#0A0A0A] border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-color)] tracking-widest uppercase mb-2">
              <span className="w-8 h-[1px] bg-[var(--accent-color)]" />
              <span> // VERIFIED METRICS</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-[#F5F5F0] tracking-tight">
              KEY FIGURES &amp; <br />
              <span className="text-[var(--accent-color)]">TRACK RECORD</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-[#8E8E93] max-w-md uppercase">
  SILENT EFFORT IN THE DARK // <span className="text-[#5B5CFB]">LEAVING A VERIFIED MARK</span>
</div>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-[#121212] rounded-xl border border-[#222] hover:border-[var(--accent-color)] transition-all duration-300 space-y-4 group scanlines shadow-lg"
              >
                <div className="flex justify-between items-center">
                  <div 
                    className="p-2.5 rounded bg-[#1A1A1A] border border-[#333]"
                    style={{ color: stat.accent }}
                  >
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-[10px] text-[#8E8E93]">STAT_0{idx + 1}</span>
                </div>

                <div className="font-sans font-black text-4xl sm:text-5xl text-[#F5F5F0] flex items-baseline tracking-tight">
                  <span
                    className="stat-number"
                    data-target={stat.value}
                    data-decimal={stat.isDecimal ? 'true' : 'false'}
                  >
                    0
                  </span>
                  <span style={{ color: stat.accent }}>{stat.suffix}</span>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-bold text-[#F5F5F0] tracking-wider uppercase mb-1">
                    {stat.label}
                  </h3>
                  <p className="font-mono text-[11px] text-[#8E8E93]">
                    {stat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
