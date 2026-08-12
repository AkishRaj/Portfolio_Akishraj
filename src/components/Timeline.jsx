import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Shield, Award, GraduationCap, Presentation, Search, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  const timelineEvents = [
    {
      year: '2022',
      title: 'Enrolled in B.Tech Cybersecurity',
      institution: 'SRIHER, Chennai',
      description: 'Commenced specialized undergraduate degree focusing on network security, cryptanalysis, SOC operations, and software engineering.',
      icon: GraduationCap,
      accent: '#39FF88',
    },
    {
      year: '2024',
      title: ' Adaptive AI-SIEM Platform',
      institution: ' Research Project',
      description: 'Engineered autonomous threat detection pipeline using Isolation Forest algorithms trained on CIC-IDS2017 network flow datasets with MITRE ATT&CK correlation.',
      icon: Shield,
      accent: '#5B5CFB',
    },
    {
      year: '2025',
      title: 'Earned CompTIA Security+ (SY0-701)',
      institution: 'CompTIA Global Certification',
      description: 'Validated mastery in security architecture, risk management, threat hunting, incident response, and SOC telemetry monitoring.',
      icon: Award,
      accent: '#39FF88',
    },
    {
      year: '2025',
      title: 'Earned ISC2 Certified in Cybersecurity (CC)',
      institution: 'ISC2 Global Certification',
      description: 'Certified in fundamental security principles, access control frameworks, network security governance, and operational resilience.',
      icon: Award,
      accent: '#5B5CFB',
    },
    {
      year: 'JUNE 2026',
      title: 'Graduating B.Tech Cybersecurity',
      institution: 'SRIHER — CGPA 8.00',
      description: 'Graduating with top academic honors (8.0 CGPA) equipped with dual expertise in SOC analysis and high-performance web development.',
      icon: CheckCircle2,
      accent: '#5B5CFB',
    },
    {
      year: 'CURRENT',
      title: 'Interviewing for SOC Analyst L1 Roles and Web Development Positions',
      institution: 'Open for Opportunities',
      description: 'Actively seeking L1 SOC Analyst, Threat Detection Engineer, or Creative Web Developer positions in India and globally.',
      icon: Search,
      accent: '#39FF88',
    },
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Dynamic Scroll-Triggered Progress Fill Line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 0.5,
          },
        }
      );

      // 2. Staggered 3D Card Reveals
      const cards = containerRef.current.querySelectorAll('.timeline-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { rotateX: -30, y: 40, opacity: 0 },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={containerRef} className="relative w-full py-28 px-6 md:px-16 bg-[#0A0A0A] border-t border-[#1F1F1F] perspective-1000">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-color)] tracking-widest uppercase mb-2">
              <span className="w-8 h-[1px] bg-[var(--accent-color)]" />
              <span> // CHRONOLOGICAL TIMELINE</span>
            </div>
            <h2 className="font-display font-black ext-4xl sm:text-5xl heading-fluid-section text-[#F5F5F0] tracking-tight">
              MILESTONES &amp; <br />
              <span className="text-outline-accent">EVOLUTION</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-[#8E8E93] max-w-sm">
  MOMENTUM BUILDS // <span className="text-emerald-500">TIME FLIES</span> // DESTINATION AHEAD
</div>
        </div>

        {/* Timeline Path Container */}
        <div className="relative border-l-2 border-[#1A1A1A] ml-4 md:ml-32 space-y-12 pl-6 md:pl-10">
          
          {/* Active Glowing Scroll Progress Line */}
          <div 
            ref={lineRef}
            className="absolute top-0 -left-[2px] w-[2px] h-full bg-gradient-to-b from-[#39FF88] via-[#5B5CFB] to-[#39FF88] origin-top shadow-[0_0_15px_#39FF88]"
          />

          {timelineEvents.map((event, idx) => {
            const Icon = event.icon;
            return (
              <div key={idx} className="timeline-card relative group">
                
                {/* Year Badge */}
                <div className="md:absolute md:-left-44 top-0 font-mono text-xs font-bold px-3 py-1.5 bg-[#121212] border border-[#222] rounded-lg text-[var(--accent-color)] inline-block mb-3 md:mb-0 shadow-lg group-hover:border-[var(--accent-color)] transition-colors">
                  {event.year}
                </div>

                {/* Glowing Node Circle */}
                <div 
                  className="absolute -left-[31px] md:-left-[47px] top-1 w-6 h-6 rounded-full bg-[#0A0A0A] border-2 flex items-center justify-center transition-all group-hover:scale-125 duration-300 shadow-[0_0_12px_var(--accent-color)]"
                  style={{ borderColor: event.accent }}
                >
                  <div className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: event.accent }} />
                </div>

                {/* Content Card */}
                <div 
                  className="p-6 sm:p-8 bg-[#0D0D0E] rounded-2xl border border-[#222] hover:border-[var(--accent-color)] transition-all duration-300 space-y-3 scanlines shadow-2xl group-hover:-translate-y-1"
                  data-cursor="TIMELINE"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-[#1A1A1A] border border-[#333]" style={{ color: event.accent }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-sans font-extrabold text-xl text-[#F5F5F0] group-hover:text-[var(--accent-color)] transition-colors">
                        {event.title}
                      </h3>
                      <span className="font-mono text-xs text-[#8E8E93]">
                        {event.institution}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#8E8E93] leading-relaxed pt-2">
                    {event.description}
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
