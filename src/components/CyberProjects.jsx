
import React, { useState } from 'react';
import { ShieldAlert, Terminal, Activity, ArrowRight, Eye, Layers } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import CyberModal from './CyberModal';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function CyberProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const cyberProjects = [
    {
      id: 'ai-siem',
      caseId: 'SOC-2026-001',
      isFlagship: true,
      title: 'Adaptive AI-Driven SOC Intelligence & Automated Response Platform',
      subtitle: 'Browser-Based SIEM Simulation with Extended Isolation Forest & Simulated SOAR',
      dataset: 'CIC-IDS2017-Style Synthetic Telemetry',
      technique: 'Extended Isolation Forest + Context-Aware Risk Scoring',
      mitreId: 'T1498 / T1046 / T1110.001 / T1190',
      stackShort: 'Vanilla JS, Chart.js, Extended Isolation Forest',
      summary: 'A browser-based SIEM simulation that generates synthetic network telemetry, processes it through a 12-stage detection pipeline, performs in-browser Extended Isolation Forest anomaly detection, maps threats to MITRE ATT&CK, and executes simulated SOAR containment playbooks.',
      fullDescription: 'Built a self-contained browser-based SOC platform that demonstrates an end-to-end detection and response workflow without requiring a backend, build system, or external ML library. Synthetic CIC-IDS2017-style network flows pass through a 12-stage pipeline covering ingestion, normalization, enrichment, deduplication, feature extraction, anomaly detection, correlation, risk scoring, MITRE ATT&CK mapping, alerting, automated response, and reporting. The platform uses a from-scratch Extended Isolation Forest and explainable context-aware risk scoring to surface and prioritize suspicious activity.',
      keyFeatures: [
        '12-stage detection pipeline from telemetry ingestion through reporting and feedback',

    'From-scratch Extended Isolation Forest with 100 trees, ψ=256 subsampling, and 16-dimensional feature vectors',

    'Context-aware 0–100 risk scoring using model confidence, asset criticality, threat intelligence, correlation, GeoIP reputation, and signature severity',

    'Automatic MITRE ATT&CK mapping across a 10-tactic / 41-technique Enterprise matrix',

    'Simulated SOAR playbooks for IP blocking, host isolation, account disabling, WAF deployment, and C2 sinkholing',

    'Seven dashboard views with 12 Chart.js visualizations for telemetry, anomalies, incidents, ATT&CK activity, and response metrics',

    'Full pipeline drill-down allowing individual events and incidents to be traced through all 12 detection stages',

    'Interactive attack injection, traffic-rate controls, anomaly threshold tuning, auto-response toggle, baseline retraining, and JSON/CSV report export',

    'Benchmarked mean recall of 93.5%, precision of 94.5%, and false-positive rate of 0.59% under default synthetic traffic conditions'
      ],
      codeSnippet: `// Extended Isolation Forest
// Simplified example from the project's in-browser ML implementation

const anomalyScore = extendedIsolationForest.score(flow);

const riskScore = calculateRiskScore({
  modelConfidence,
  assetCriticality,
  threatIntelReputation,
  correlationScore,
  geoIpReputation,
  signatureSeverity
});

if (riskScore > 60) {
  triggerSimulatedSOARPlaybook(flow);
}

mapToMitreAttack(flow);
recordPipelineTrace(flow);`,
 liveUrl: 'https://github.com/AkishRaj/Adaptive-Ai-Driven-SOC-Platform'
    },
    {
      id: 'dns-analysis',
      caseId: 'SOC-2026-002',
      isFlagship: false,
      title: 'DNS Log Telemetry & Data Exfiltration Detector',
      subtitle: 'Splunk/SPL Threat Hunting & Query Pattern Analysis',
      dataset: 'Sysmon / BIND9 Logs',
      technique: 'Entropy & Query Length Analysis',
      mitreId: 'T1071.004 (DNS C2)',
      stackShort: 'Splunk, SPL, Python',
      summary: 'SPL-driven Splunk security queries to detect covert DNS tunneling, domain generation algorithms (DGA), and DNS exfiltration patterns.',
      fullDescription: 'Designed high-fidelity Splunk alerts that calculate Shannon Entropy on subdomains in real time to spot encoded DNS queries used by command-and-control (C2) malware malware and exfiltration tools.',
      keyFeatures: [
        'Shannon Entropy scoring on high-length subdomains',
        'Splunk dashboard panels with live threat thresholds',
        'Reduces false positives by 84% compared to standard query count spikes'
      ],
      codeSnippet: `index=security sourcetype="dns_logs"
| eval query_len=len(query), entropy=0
| rex field=query "(?<subdomain>[^\\.]+)\\."
| stats count avg(query_len) as mean_len by src_ip, subdomain
| where mean_len > 45
| eval alert_severity="HIGH_DNS_TUNNEL_RISK"`,
liveUrl: 'https://github.com/AkishRaj/Splunk_projects'
    },
    {
  id: 'port-scan-lab',
  caseId: 'SOC-2026-002',
  isFlagship: false,

  title: 'Port Scan Detection Engineering Lab',

  subtitle: 'Kali Linux + Nmap Attack Simulation & Splunk Detection Engineering',

  dataset: 'UFW Firewall Logs',

  technique: 'Nmap Port Scanning & SPL Detection',

  mitreId: 'T1046 (Network Service Discovery)',

  stackShort: 'Kali Linux, Nmap, UFW, Splunk',

  summary:
    'A hands-on detection engineering lab that simulates multiple Nmap port scanning techniques and detects scanning activity through UFW firewall logs analyzed with Splunk.',

  fullDescription:
    'Built a virtualized cybersecurity lab to simulate real-world network reconnaissance using Kali Linux and Nmap against a controlled Ubuntu target. UFW firewall logging captures the resulting network activity, which is ingested into Splunk for analysis. Detection logic identifies high-volume connection attempts, multiple destination-port probes, and SYN-based scanning behavior through SPL queries and a dedicated detection dashboard.',

  keyFeatures: [
    'Simulated TCP Connect, SYN, FIN, Xmas, Aggressive, and full-port Nmap scans in a controlled lab environment',

    'Configured UFW firewall logging on Ubuntu to capture inbound scanning activity',

    'Built Splunk SPL detection logic for identifying hosts probing more than 10 unique destination ports',

    'Created high-frequency connection detection using one-minute time buckets to identify aggressive scanners',

    'Developed SYN scan detection logic to identify characteristic SYN-based reconnaissance activity',

    'Built a Splunk detection dashboard containing Port Scan Detection, High Frequency Connection Attempts, and SYN Scan Detection panels',

    'Analyzed firewall telemetry to distinguish noisy scanning behavior from stealthier reconnaissance techniques'
  ],

  codeSnippet: `# Panel 1 — Port Scan Detection

index=*
| stats dc(DPT) as unique_ports by SRC
| where unique_ports > 10


# Panel 2 — High Frequency Connection Attempts

index=* "UFW"
| rex "SRC=(?<src_ip>\\\\S+)"
| bucket _time span=1m
| stats count by src_ip, _time
| sort - count


# Panel 3 — SYN Scan Detection

index=* "SYN"
| rex "SRC=(?<src_ip>\\\\S+)"
| stats count by src_ip
| sort - count`,
            liveUrl: 'https://github.com/AkishRaj/Port-Scan-Detection-LAB'
    },
    {
      id: 'ssh-bruteforce',
      caseId: 'SOC-2026-004',
      isFlagship: false,
      title: 'Automated SSH Brute-Force Login Detector',
      subtitle: 'Linux Auth Log Log Parser & Fail2Ban Integrator',
      dataset: 'Linux Auth.log',
      technique: 'Threshold Velocity & IP Reputation',
      mitreId: 'T1110.001 (Brute Force)',
      stackShort: 'Python, Linux, Fail2Ban, IPTables',
      summary: 'Python auth log monitor that parses failed SSH login velocity, automatically updates IPTables rules, and pushes alerts to Discord/Slack webhooks.',
      fullDescription: 'Real-time daemon watching /var/log/auth.log. When an IP breaches 5 failed authentication attempts within 60 seconds, the script invokes iptables to drop incoming packets from that source IP.',
      keyFeatures: [
        'Sub-second SSH auth failure parser',
        'Automatic IPTables blacklisting with configurable ban durations',
        'Webhook notification payload with geo-IP lookup data'
      ],
      codeSnippet: `import re, time, subprocess

LOG_FILE = "/var/log/auth.log"
PATTERN = re.compile(r"Failed password for .* from (\d+\.\d+\.\d+\.\d+)")

def monitor_auth_logs():
    with open(LOG_FILE, "r") as f:
        f.seek(0, 2)
        while True:
            line = f.readline()
            if not line:
                time.sleep(0.5); continue
            match = PATTERN.search(line)
            if match:
                bad_ip = match.group(1)
                subprocess.run(["iptables", "-A", "INPUT", "-s", bad_ip, "-j", "DROP"])
                print(f"[+] BANNED BRUTE FORCE SOURCE: {bad_ip}")`,
                liveUrl: 'https://github.com/AkishRaj/Linux-Log-Monitoring-Analysis'
    }
  ];

  // Chart.js data for Flagship live mini telemetry preview
  const chartData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
    datasets: [
      {
        label: 'Normal Traffic Baseline',
        data: [12, 19, 15, 25, 22, 18, 14],
        borderColor: '#8E8E93',
        backgroundColor: 'rgba(142, 142, 147, 0.05)',
        borderWidth: 1.5,
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Anomaly Score (AI Forest)',
        data: [5, 8, 12, 88, 94, 20, 9], // Anomaly spike at 12:00-16:00
        borderColor: '#39FF88',
        backgroundColor: 'rgba(57, 255, 136, 0.15)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#121212',
        titleColor: '#39FF88',
        bodyColor: '#F5F5F0',
        borderColor: '#333',
        borderWidth: 1,
      },
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8E8E93', font: { size: 9 } } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8E8E93', font: { size: 9 } } },
    },
  };

  return (
    <section id="cyber-projects" className="relative w-full py-28 px-6 md:px-16 bg-[#0A0A0A] border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-cyber)] tracking-widest uppercase mb-2">
              <span className="w-8 h-[1px] bg-[var(--accent-cyber)]" />
              <span> // CYBER PROJECT CASE-FILE CONSOLE</span>
            </div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-[#F5F5F0] tracking-tight">
              CYBERSECURITY <br />
              <span className="text-[var(--accent-cyber)]">&amp; THREAT TELEMETRY</span>
            </h2>
          </div>
          <div className="font-mono text-xs text-[#8E8E93] max-w-sm">
            [INTERACTIVE CONSOLE] · DRAG OR CLICK CARDS TO EXAMINE FULL CASE FILES
          </div>
        </div>

        {/* 1. Flagship Project (Full-Width Featured Console Card) */}
        {cyberProjects.filter(p => p.isFlagship).map((flagship) => (
          <div
            key={flagship.id}
            onClick={() => setSelectedProject(flagship)}
            className="w-full bg-[#111111] rounded-2xl border border-[var(--accent-cyber)]/40 hover:border-[var(--accent-cyber)] transition-all duration-300 p-6 md:p-8 scanlines cursor-pointer group shadow-2xl relative overflow-hidden"
            data-cursor="SCAN CASE"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap justify-between items-center border-b border-[#222] pb-4 mb-6 font-mono text-xs text-[#8E8E93] gap-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-cyber)] animate-pulse" />
                <span className="text-[var(--accent-cyber)] font-bold">FLAGSHIP CAPSTONE</span>
                <span>// {flagship.caseId}</span>
              </div>
              <div className="bg-[#1A1A1A] px-3 py-1 rounded text-[#39FF88] text-[10px] font-semibold border border-[#333]">
                MITRE ATT&amp;CK MAPPED
              </div>
            </div>

            {/* Grid Layout inside Flagship */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Text Info */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-sans font-black text-2xl sm:text-3xl md:text-4xl text-[#F5F5F0] group-hover:text-[var(--accent-cyber)] transition-colors">
                  {flagship.title}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-cyber)]">
                  {flagship.subtitle}
                </p>
                <p className="text-sm text-[#8E8E93] leading-relaxed">
                  {flagship.summary}
                </p>

                {/* Metadata Pills */}
                <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
                  <span className="px-3 py-1 bg-[#1A1A1A] border border-[#222] rounded text-[#F5F5F0]">
                    DATASET: {flagship.dataset}
                  </span>
                  <span className="px-3 py-1 bg-[#1A1A1A] border border-[#222] rounded text-[#39FF88]">
                    {flagship.technique}
                  </span>
                  <span className="px-3 py-1 bg-[#1A1A1A] border border-[#222] rounded text-[#F5F5F0]">
                    MITRE: {flagship.mitreId}
                  </span>
                </div>

                <div className="pt-4 flex items-center space-x-2 font-mono text-xs text-[var(--accent-cyber)] font-bold group-hover:translate-x-2 transition-transform">
                  <span>EXAMINE CASE FILE &amp; ARCHITECTURE</span>
                  <ArrowRight size={16} />
                </div>
              </div>

              {/* Live Interactive Chart.js Telemetry Widget */}
              <div className="lg:col-span-5 bg-[#0A0A0A] p-4 rounded-xl border border-[#222] space-y-2">
                <div className="flex justify-between items-center font-mono text-[10px] text-[#8E8E93] border-b border-[#1A1A1A] pb-2">
                  <span className="flex items-center gap-1 text-[var(--accent-cyber)]">
                    <Activity size={12} /> LIVE ANOMALY TELEMETRY (CIC-IDS2017)
                  </span>
                  <span>ISOLATION FOREST</span>
                </div>
                <div className="h-44 w-full">
                  <Line data={chartData} options={chartOptions} />
                </div>
                <div className="flex justify-between font-mono text-[9px] text-[#8E8E93] pt-1">
                  <span>BASELINE: 18 PKTS/SEC</span>
                  <span className="text-[#39FF88]">SPIKE DETECTED (SCORE 0.94)</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* 2. Horizontal Scrollable Snap Cards for Remaining Cyber Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {cyberProjects.filter(p => !p.isFlagship).map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-[#121212] rounded-xl border border-[#222] hover:border-[var(--accent-cyber)] transition-all duration-300 p-6 flex flex-col justify-between space-y-4 group cursor-pointer scanlines hover:-translate-y-1.5 shadow-lg"
              data-cursor="CASE FILE"
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-center font-mono text-[11px] text-[#8E8E93] border-b border-[#222] pb-2 mb-3">
                  <span>{project.caseId}</span>
                  <span className="text-[var(--accent-cyber)]">{project.mitreId}</span>
                </div>

                <h4 className="font-sans font-bold text-xl text-[#F5F5F0] group-hover:text-[var(--accent-cyber)] transition-colors mb-2">
                  {project.title}
                </h4>
                <p className="font-mono text-[11px] text-[#8E8E93] mb-3">
                  {project.subtitle}
                </p>
                <p className="text-xs text-[#8E8E93] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1F1F1F] flex justify-between items-center font-mono text-xs text-[#8E8E93]">
                <span>TECH: {project.stackShort.split(',')[0]}</span>
                <span className="text-[var(--accent-cyber)] group-hover:translate-x-1 transition-transform">
                  OPEN &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case File Detailed Modal */}
      <CyberModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
