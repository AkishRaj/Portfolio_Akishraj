import React, { useEffect } from 'react';
import {
  X,
  Terminal,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

export default function CyberModal({ project, onClose }) {
  // Lock background scroll while modal is open
  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0E0E0E] border border-[var(--accent-cyber)] rounded-xl shadow-2xl p-6 sm:p-8 font-sans text-[#F5F5F0]"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Top Case File Header */}
        <div className="flex justify-between items-center border-b border-[#222] pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <span className="w-3 h-3 rounded-full bg-[#39FF88] animate-ping" />

            <span className="text-xs text-[#8E8E93] tracking-widest uppercase">
              CASE FILE: {project.caseId}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded bg-[#1A1A1A] hover:bg-[var(--accent-cyber)] hover:text-black transition-colors"
            data-cursor="CLOSE"
          >
            <X size={20} />
          </button>
        </div>

        {/* Project Title */}
        <h3 className="font-sans font-black text-2xl sm:text-3xl text-[#F5F5F0] mb-2">
          {project.title}
        </h3>

        <p className="text-xs text-[var(--accent-cyber)] mb-6">
          {project.subtitle}
        </p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#141414] rounded border border-[#222] mb-6 text-xs">

          <div>
            <span className="text-[#8E8E93] block text-[10px]">
              DATASET
            </span>

            <span className="font-bold text-[#F5F5F0]">
              {project.dataset}
            </span>
          </div>

          <div>
            <span className="text-[#8E8E93] block text-[10px]">
              TECHNIQUE
            </span>

            <span className="font-bold text-[#F5F5F0]">
              {project.technique}
            </span>
          </div>

          <div>
            <span className="text-[#8E8E93] block text-[10px]">
              MITRE ATT&amp;CK
            </span>

            <span className="font-bold text-[#39FF88]">
              {project.mitreId}
            </span>
          </div>

          <div>
            <span className="text-[#8E8E93] block text-[10px]">
              STACK
            </span>

            <span className="font-bold text-[#F5F5F0]">
              {project.stackShort}
            </span>
          </div>

        </div>

        {/* Case File Narrative */}
        <div className="space-y-4 text-xs sm:text-sm text-[#8E8E93] leading-relaxed mb-6">

          <div className="text-[#F5F5F0] font-bold uppercase tracking-wider text-xs flex items-center gap-2">
            <Terminal
              size={14}
              className="text-[var(--accent-cyber)]"
            />

            EXECUTIVE BRIEFING &amp; ARCHITECTURE
          </div>

          <p>{project.fullDescription}</p>

          {/* Key Features */}
          <div className="p-4 bg-[#121212] rounded border border-[#222] space-y-2">

            <div className="text-[var(--accent-cyber)] text-xs font-bold flex items-center gap-2">
              <CheckCircle size={14} />

              KEY DETECTION ACHIEVEMENTS
            </div>

            <ul className="list-disc list-inside space-y-1 text-xs">
              {project.keyFeatures?.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

          </div>

          {/* Code / Telemetry */}
          {project.codeSnippet && (
            <div className="mt-4">

              <span className="text-[10px] text-[#8E8E93] block mb-1">
                DETECTION RULE // PYTHON TELEMETRY SNIPPET:
              </span>

              <pre className="p-4 bg-black rounded border border-[#333] text-[11px] text-[#39FF88] overflow-x-auto">
                <code>{project.codeSnippet}</code>
              </pre>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-[#222] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">

          {/* Status */}
          <span className="font-mono text-xs text-[#8E8E93]">
            STATUS: [CONFIRMED / OPERATIONAL]
          </span>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 font-mono text-xs">

            {/* LIVE DEMO */}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-4 py-2 bg-[var(--accent-cyber)] text-black font-bold rounded flex items-center gap-2 hover:opacity-90 transition-opacity"
                data-cursor="LIVE DEMO"
              >
                <span>VISIT LIVE DEMO</span>

                <ExternalLink size={14} />
              </a>
            )}

            {/* CLOSE */}
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#222] text-[#F5F5F0] font-bold rounded hover:bg-[#333] transition-colors"
              data-cursor="CLOSE"
            >
              DISMISS CASE FILE
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}