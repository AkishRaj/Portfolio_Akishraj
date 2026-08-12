import React, { useEffect } from 'react';
import { X, ExternalLink, Code, CheckCircle, Monitor } from 'lucide-react';

export default function WebModal({ project, onClose }) {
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
      data-lenis-prevent
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0E0E0E] border border-[var(--accent-web)] rounded-xl shadow-2xl p-6 sm:p-8 font-sans text-[#F5F5F0] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Browser Chrome Header */}
        <div className="flex justify-between items-center bg-[#1A1A1A] p-3 rounded-t-lg border-b border-[#222] -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 font-mono text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            <span className="text-[#8E8E93] ml-2 text-[11px] truncate">https://{project.domain}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded bg-[#222] hover:bg-[var(--accent-web)] hover:text-black transition-colors"
            data-cursor="CLOSE"
          >
            <X size={18} />
          </button>
        </div>

        {/* Title */}
        <div className="space-y-2 mb-6">
          <span className="font-mono text-xs text-[var(--accent-web)] tracking-widest uppercase">
            {project.category}
          </span>
          <h3 className="font-sans font-black text-2xl sm:text-4xl text-[#F5F5F0]">
            {project.title}
          </h3>
          <p className="text-sm text-[#8E8E93]">{project.tagline}</p>
        </div>

        {/* Interactive Mockup Graphic Box */}
        <div className="relative w-full aspect-video rounded-xl bg-[#141414] border border-[#222] overflow-hidden mb-6 flex flex-col justify-center items-center p-6 text-center shadow-inner group">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700"
            style={{ backgroundImage: `url(${project.bgGradient})` }}
          />
          <div className="relative z-10 space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-[#0A0A0A] border border-[var(--accent-web)] mx-auto flex items-center justify-center text-[var(--accent-web)] shadow-lg">
              <Monitor size={32} />
            </div>
            <div className="font-mono text-xs text-[#F5F5F0] bg-[#0A0A0A]/80 px-4 py-1.5 rounded-full border border-[#333]">
              LIVE MOCKUP PREVIEW // {project.techTags.join(' • ')}
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4 text-xs sm:text-sm text-[#8E8E93] leading-relaxed mb-6 font-sans">
          <h4 className="font-mono font-bold text-xs text-[#F5F5F0] uppercase tracking-wider">
            PROJECT OVERVIEW &amp; SCOPE
          </h4>
          <p>{project.fullDescription}</p>

          <div className="p-4 bg-[#121212] rounded-lg border border-[#222] space-y-2">
            <h5 className="font-mono text-xs text-[var(--accent-web)] font-bold">
              DELIVERABLE HIGHLIGHTS
            </h5>
            <ul className="list-disc list-inside space-y-1 text-xs text-[#8E8E93]">
              {project.highlights?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="pt-4 border-t border-[#222] flex flex-wrap justify-between items-center gap-4">
          <div className="flex space-x-2 font-mono text-xs">
            {project.techTags.map((tech, idx) => (
              <span key={idx} className="px-2.5 py-1 bg-[#1A1A1A] text-[#8E8E93] rounded border border-[#222]">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex space-x-3 font-mono text-xs">
            {project.liveUrl && (
              <a
              
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-[var(--accent-web)] text-white font-bold rounded flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <span>VISIT LIVE DEMO</span>
                <ExternalLink size={14} />
              </a>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#222] text-[#F5F5F0] rounded hover:bg-[#333] transition-colors"
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}