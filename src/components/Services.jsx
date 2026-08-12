import React, { useState } from 'react';
import { ShieldAlert, Code2, Check, Terminal, Cpu, Zap, Lock, Globe } from 'lucide-react';

export default function Services() {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'cyber' | 'dev'

  const cyberServices = [
    {
      title: 'SOC Monitoring & Log Analysis',
      icon: Terminal,
      description: 'Continuous ingest and analysis of Linux auth logs, Sysmon events, and network flow telemetry to spot unauthorized access attempts.',
      deliverables: ['Splunk SPL Dashboard queries', 'Auth log parser automation', 'Custom security event alerts']
    },
    {
      title: 'SIEM Anomaly & Threat Detection',
      icon: ShieldAlert,
      description: 'Deployment of AI-driven Isolation Forest algorithms and signature rules mapped directly to MITRE ATT&CK tactics.',
      deliverables: ['CIC-IDS2017 benchmark training', 'Sub-second anomaly scoring', 'MITRE ATT&CK technique matrix']
    },
    {
      title: 'Network & Packet Analysis',
      icon: Lock,
      description: 'Deep PCAP inspection using Wireshark & TShark to identify TCP SYN floods, port scans, and unencrypted credential exposure.',
      deliverables: ['TShark automated PCAP triaging', 'Traffic anomaly flagging', 'Port scan detection scripts']
    },
    {
      title: 'Incident Response & Playbooks',
      icon: Zap,
      description: 'Standardized SOC L1 triage workflows, IPTables automated ban scripts, and incident notification webhook pipelines.',
      deliverables: ['Automated IP ban playbooks', 'Slack/Discord alert integration', 'Incident summary reports']
    }
  ];

  const webServices = [
    {
      title: 'Bespoke WordPress Theme Builds',
      icon: Globe,
      description: 'Lightweight, custom-coded WordPress themes built from scratch without bloatware visual builders, powered by ACF Pro & Gutenberg.',
      deliverables: ['Custom Gutenberg block library', 'Sub-second loading times', 'Built-in security hardening']
    },
    {
      title: 'Shopify Storefront Setup & Customization',
      icon: Cpu,
      description: 'High-converting Liquid & Hydrogen Shopify theme customizations, fast checkout drawer flows, and responsive collection UX.',
      deliverables: ['AJAX slide-out cart drawer', 'Mobile-first responsive design', 'Product customizers']
    },
    {
      title: 'Front-End Web Application Dev',
      icon: Code2,
      description: 'Single-page web applications and interactive web apps built with React, JavaScript, GSAP, and TailwindCSS.',
      deliverables: ['Awwwards-grade scroll interactions', 'API integration', 'Clean modular React components']
    },
    {
      title: 'Performance & Security Hardening',
      icon: Lock,
      description: 'Optimizing web applications for 95+ Lighthouse performance scores, SSL/TLS configuration, and security headers.',
      deliverables: ['95+ Lighthouse score guarantee', 'Security header configuration', 'Code minification & CDN setup']
    }
  ];

  return (
    <section id="services" className="relative w-full py-28 px-6 md:px-16 bg-[#0A0A0A] border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-color)] tracking-widest uppercase mb-2">
              <span className="w-8 h-[1px] bg-[var(--accent-color)]" />
              <span> // CORE SERVICES</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-[#F5F5F0] tracking-tight">
              DISCIPLINED SERVICES <br />
              <span className="text-[var(--accent-color)]">&amp; ENGINEERING CAPABILITIES</span>
            </h2>
          </div>

          {/* Toggle Switches */}
          <div className="flex bg-[#121212] p-1.5 rounded-lg border border-[#222] font-mono text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded transition-all ${
                activeTab === 'all' ? 'bg-[#222] text-[#F5F5F0] font-bold' : 'text-[#8E8E93]'
              }`}
            >
              ALL SERVICES
            </button>
            <button
              onClick={() => setActiveTab('cyber')}
              className={`px-4 py-2 rounded transition-all ${
                activeTab === 'cyber' ? 'bg-[var(--accent-cyber)] text-black font-bold' : 'text-[#8E8E93]'
              }`}
            >
              CYBERSECURITY
            </button>
            <button
              onClick={() => setActiveTab('dev')}
              className={`px-4 py-2 rounded transition-all ${
                activeTab === 'dev' ? 'bg-[var(--accent-web)] text-white font-bold' : 'text-[#8E8E93]'
              }`}
            >
              WEB DEV
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Cyber Column */}
          {(activeTab === 'all' || activeTab === 'cyber') && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 font-mono text-xs text-[var(--accent-cyber)] border-b border-[#222] pb-3">
                <ShieldAlert size={16} />
                <span className="font-bold tracking-wider">CYBERSECURITY SERVICES (SOC)</span>
              </div>

              <div className="space-y-4">
                {cyberServices.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 bg-[#121212] rounded-xl border border-[#222] hover:border-[var(--accent-cyber)] transition-all duration-300 space-y-3 group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded bg-[#1A1A1A] text-[var(--accent-cyber)]">
                          <Icon size={20} />
                        </div>
                        <h3 className="font-sans font-bold text-lg text-[#F5F5F0] group-hover:text-[var(--accent-cyber)] transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#8E8E93] leading-relaxed">
                        {service.description}
                      </p>
                      <div className="pt-2 border-t border-[#1F1F1F] space-y-1 font-mono text-[11px] text-[#8E8E93]">
                        {service.deliverables.map((item, i) => (
                          <div key={i} className="flex items-center space-x-2">
                            <span className="text-[var(--accent-cyber)]">&gt;</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Web Dev Column */}
          {(activeTab === 'all' || activeTab === 'dev') && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 font-mono text-xs text-[var(--accent-web)] border-b border-[#222] pb-3">
                <Code2 size={16} />
                <span className="font-bold tracking-wider">WEB DEVELOPMENT SERVICES</span>
              </div>

              <div className="space-y-4">
                {webServices.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 bg-[#121212] rounded-xl border border-[#222] hover:border-[var(--accent-web)] transition-all duration-300 space-y-3 group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded bg-[#1A1A1A] text-[var(--accent-web)]">
                          <Icon size={20} />
                        </div>
                        <h3 className="font-sans font-bold text-lg text-[#F5F5F0] group-hover:text-[var(--accent-web)] transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#8E8E93] leading-relaxed">
                        {service.description}
                      </p>
                      <div className="pt-2 border-t border-[#1F1F1F] space-y-1 font-mono text-[11px] text-[#8E8E93]">
                        {service.deliverables.map((item, i) => (
                          <div key={i} className="flex items-center space-x-2">
                            <span className="text-[var(--accent-web)]">&gt;</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
