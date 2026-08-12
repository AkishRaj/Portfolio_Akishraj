import React, { useState } from 'react';
import { ShieldCheck, Award, GraduationCap, Terminal, MapPin, Cpu, CheckCircle2 } from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState('bio');

  const certs = [
    {
      title: 'CompTIA Security+ (SY0-701)',
      issuer: 'CompTIA',
      id: '     5c1fe7e6f6394b3a9014bac2c862ddbb',
      status: 'VERIFIED',
      accent: '#39FF88',
      description: 'Core cybersecurity skills: security operations, vulnerability management, threat intelligence, and network architecture defense.',
      verifyUrl: 'https://www.credly.com/badges/21cfe583-c0f6-4fea-8f9e-9eafdf03eafa' 
    },
    {
      title: 'ISC2 Certified in Cybersecurity (CC)',
      issuer: 'ISC2',
      id: 'ISC2-CC-882910',
      status: 'VERIFIED',
      accent: '#5B5CFB',
      description: 'Foundational security principles, access control concepts, network security, incident response, and SOC governance.',
      verifyUrl: 'https://www.credly.com/badges/your-other-badge-id' 
    }
  ];

  return (
    <section id="about" className="relative w-full py-28 px-6 md:px-16 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-color)] tracking-widest uppercase mb-2">
              <span className="w-8 h-[1px] bg-[var(--accent-color)]" />
              <span> // IDENTITY &amp; CREDENTIALS</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-[#F5F5F0] tracking-tight">
              THE BRIDGE BETWEEN <br />
              <span className="text-[var(--accent-color)]">SECURITY &amp; SOFTWARE DEVELOPMENT</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-[#8E8E93] max-w-sm text-left md:text-right">
             [IDENTIFY]·[RESPOND]·[RECOVER]
          </div>
        </div>

        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Cyberpunk Visual Frame / Terminal Portrait Frame */}
          <div className="lg:col-span-5 relative group" data-cursor="SCAN">
            <div className="relative w-full aspect-[4/5] rounded-xl bg-[#121212] border border-[#222] overflow-hidden p-6 flex flex-col justify-between scanlines shadow-2xl group-hover:border-[var(--accent-color)] transition-all duration-500">
              
              {/* Terminal Frame Header */}
              <div className="flex justify-between items-center font-mono text-xs text-[#8E8E93] border-b border-[#222] pb-3">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <span>AKISH_RAJ_PROFILE.RAW</span>
              </div>

              {/* Portrait Center Graphic (High-Tech Vector / Code Grid) */}
              <div className="relative my-auto flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative w-36 h-36 rounded-full border-2 border-[#333] group-hover:border-[var(--accent-color)] flex items-center justify-center transition-all duration-500 bg-[#0A0A0A]">
                  <div className="absolute inset-0 rounded-full border border-dashed border-[var(--accent-color)]/40 animate-spin" style={{ animationDuration: '15s' }} />
                  <Terminal size={54} className="text-[var(--accent-color)] group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-2xl text-[#F5F5F0]">AKISH RAJ</h3>
                  <p className="font-mono text-xs text-[var(--accent-color)]"> CYBERSECURITY AND WEB DEVELOPMENT </p>
                </div>
              </div>

              {/* Terminal Status Footer */}
              <div className="bg-[#0A0A0A] p-3 rounded border border-[#1F1F1F] font-mono text-[11px] space-y-1">
                <div className="flex justify-between text-[#8E8E93]">
                  <span>CLASS:</span>
                  <span className="text-[#39FF88]">DEFENDER/BUILDER</span>
                </div>
                <div className="flex justify-between text-[#8E8E93]">
                  <span>THREAT_SCORE:</span>
                  <span className="text-[var(--accent-color)] font-bold">8.00 / 10.0</span>
                </div>
                <div className="flex justify-between text-[#8E8E93]">
                  <span>UPTIME:</span>
                  <span className="text-[#39FF88]">99.9%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Certification Cards */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Tab Switches */}
            <div className="flex space-x-4 border-b border-[#222] pb-2 font-mono text-xs">
              <button
                onClick={() => setActiveTab('bio')}
                className={`pb-2 px-2 transition-colors relative ${
                  activeTab === 'bio' ? 'text-[var(--accent-color)] font-bold' : 'text-[#8E8E93]'
                }`}
              >
                [01. BACKGROUND &amp; VISION]
                {activeTab === 'bio' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--accent-color)]" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('certs')}
                className={`pb-2 px-2 transition-colors relative ${
                  activeTab === 'certs' ? 'text-[var(--accent-color)] font-bold' : 'text-[#8E8E93]'
                }`}
              >
                [02. CERTIFICATIONS (2)]
                {activeTab === 'certs' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--accent-color)]" />
                )}
              </button>
            </div>

            {/* Tab 1: Bio Content */}
            {activeTab === 'bio' && (
              <div className="space-y-6 text-[#8E8E93] text-base leading-relaxed">
                <p className="text-lg text-[#F5F5F0] font-sans font-medium">
                  I am a Cybersecurity graduate, graduating in June 2026 with an{' '}
                  <strong className="text-[#F5F5F0]">8.0 CGPA</strong>.
                </p>
                <p>
                  Most engineers choose either defense or development. I operate at the
                  intersection. As a SOC Analyst fresher, I understand packet structures,
                  log telemetry, threat intelligence, and isolation forest anomaly
                  detection engines. As a web developer, I build clean, high-performance
                  web applications, bespoke WordPress platforms, and custom Shopify
                  storefronts.
                </p>
                <p>
                  Whether I'm writing custom Python scripts to parse SSH auth logs or
                  configuring smooth scroll interactions in modern front-end frameworks,
                  I bring a security-first, high-precision engineering mindset to every
                  line of code.
                </p>

                {/* Quick Facts Strip */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-[11px] text-[#8E8E93] border-y border-[#1F1F1F] py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[var(--accent-color)]">●</span> BASED IN INDIA
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[var(--accent-color)]">●</span> EXPLORING OPPORTUNITY
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[var(--accent-color)]">●</span> ACTIVE
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[var(--accent-color)]">●</span> OPEN TO WORK
                  </div>
                </div>

                {/* Key Pillars Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 font-mono text-xs text-[#F5F5F0]">
                  <div className="p-4 bg-[#121212] rounded border border-[#222] space-y-1 hover:border-[var(--accent-cyber)] transition-colors duration-300">
                    <div className="text-[var(--accent-cyber)] font-bold flex items-center gap-1.5">
                      <ShieldCheck size={16} /> SOC TELEMETRY &amp; SIEM
                    </div>
                    <p className="text-[#8E8E93] text-[11px]">
                      Log analysis, Splunk SPL queries, Wireshark packet analysis, and
                      MITRE ATT&amp;CK threat mapping.
                    </p>
                  </div>

                  <div className="p-4 bg-[#121212] rounded border border-[#222] space-y-1 hover:border-[var(--accent-web)] transition-colors duration-300">
                    <div className="text-[var(--accent-web)] font-bold flex items-center gap-1.5">
                      <Cpu size={16} /> FULL-STACK WEB DEV
                    </div>
                    <p className="text-[#8E8E93] text-[11px]">
                      React, JavaScript, custom WordPress theme builds, Shopify storefront
                      architecture, and responsive UX.
                    </p>
                  </div>

                  <div className="p-4 bg-[#121212] rounded border border-[#222] space-y-1 hover:border-[var(--accent-color)] transition-colors duration-300 sm:col-span-2">
                    <div className="text-[var(--accent-color)] font-bold flex items-center gap-1.5">
                      <Terminal size={16} /> OFFENSIVE PRACTICE &amp; CTF
                    </div>
                    <p className="text-[#8E8E93] text-[11px]">
                      Active on TryHackMe as{' '}
                      <span className="text-[#F5F5F0]">aTester</span> — hands-on
                      rooms in network exploitation, privilege escalation, and log
                      forensics to sharpen detection intuition from the attacker's side.
                    </p>
                  </div>
                </div>
              </div>
            )}

          
           {/* Tab 2: Certifications with Hover Micro-Interactions */}
{activeTab === 'certs' && (
  <div className="space-y-4">
    {certs.map((cert, idx) => (
      <div
        key={idx}
        onClick={() => window.open(cert.verifyUrl, '_blank', 'noopener,noreferrer')}
        className="p-6 bg-[#121212] rounded-xl border border-[#222] hover:border-[var(--accent-color)] transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden cursor-pointer"
        data-cursor="VERIFY"
        role="link"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.open(cert.verifyUrl, '_blank', 'noopener,noreferrer');
          }
        }}
      >
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <div 
              className="w-10 h-10 rounded bg-[#1A1A1A] border border-[#333] flex items-center justify-center font-bold"
              style={{ color: cert.accent }}
            >
              <Award size={20} />
            </div>
            <div>
              <h4 className="font-sans font-bold text-lg text-[#F5F5F0] group-hover:text-[var(--accent-color)] transition-colors">
                {cert.title}
              </h4>
              <span className="font-mono text-xs text-[#8E8E93]">ISSUED BY {cert.issuer}</span>
            </div>
          </div>

          <div className="flex items-center space-x-1 font-mono text-[10px] bg-[#1A1A1A] px-2.5 py-1 rounded border border-[#333] text-[#39FF88]">
            <CheckCircle2 size={12} />
            <span>{cert.status}</span>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#8E8E93] leading-relaxed">
          {cert.description}
        </p>

        <div className="mt-4 pt-3 border-t border-[#1F1F1F] flex justify-between font-mono text-[10px] text-[#8E8E93]">
          <span>CERT ID: {cert.id}</span>
          <span className="text-[var(--accent-color)] group-hover:underline">
            VERIFY &rarr;
          </span>
        </div>
      </div>
    ))}
  </div>
)}
          </div>
        </div>
      </div>
    </section>
  );
}