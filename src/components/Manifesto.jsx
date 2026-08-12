import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const fillRef = useRef(null);
  const readoutRef = useRef(null);
  const tickRefs = useRef([]);

  const manifestoLines = [
    [{ text: "I don't trust my own code —" }],
    [
      { text: "that's " },
      { text: "why", highlight: true },
      { text: " it's safe to trust." },
    ],
    [
      { text: "I ship the " },
      { text: "feature", highlight: true },
      { text: " by day," },
    ],
    [
      { text: "and " },
      { text: "hunt", highlight: true },
      { text: " it by night." },
    ],
    [
      { text: "The build is my " },
      { text: "signature", highlight: true },
      { text: "." },
    ],
    [
      { text: "The breach test is my " },
      { text: "oath", highlight: true },
      { text: "." },
    ],
    [
      { text: "One hand creates, the other " },
      { text: "guards", highlight: true },
      { text: "." },
    ],
  ];

  // Keyword shown in the terminal readout per line. Falls back to a
  // standby glyph for lines with no highlighted segment.
  const keywords = manifestoLines.map((segs) => {
    const hl = segs.find((s) => s.highlight);
    return hl ? hl.text.toUpperCase() : '—';
  });

  useEffect(() => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const ctx = gsap.context(() => {
    const lines = textRef.current.querySelectorAll('.manifesto-line');
    const total = lines.length;

    const setActive = (i) => {
      tickRefs.current.forEach((tick, idx) => {
        if (!tick) return;
        tick.classList.toggle('is-active', idx === i);
      });

      if (readoutRef.current) {
        readoutRef.current.textContent = keywords[i];
      }

      if (fillRef.current) {
        const progress = (i + 1) / total;
        if (reduceMotion) {
          gsap.set(fillRef.current, { scaleY: progress });
        } else {
          gsap.to(fillRef.current, {
            scaleY: progress,
            duration: 0.5,
            ease: 'power2.out',
          });
        }
      }
    };

    lines.forEach((line, i) => {
      // Visual blur/fade reveal — unchanged
      gsap.fromTo(
        line,
        { opacity: 0.1, filter: 'blur(12px)', y: 30 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 85%',
            end: 'top 50%',
            scrub: 0.5,
          },
        }
      );

      // Gutter / readout sync — separate trigger, fires when the
      // line is actually centered and legible, not when it first
      // enters the viewport.
      ScrollTrigger.create({
        trigger: line,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
      });
    });
  }, containerRef);

  return () => ctx.revert();
}, []);
  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative w-full py-32 px-6 md:px-16 bg-[#0A0A0A] border-t border-b border-[#1F1F1F] overflow-hidden"
      data-cursor="MANIFESTO"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent-color)]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex items-center space-x-3 font-mono text-xs text-[var(--accent-color)] tracking-widest uppercase">
          <span className="w-8 h-[1px] bg-[var(--accent-color)]" />
          <span>// ARCHITECTURAL MANIFESTO</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-20 items-start">
          {/* Oversized Statement Lines */}
          <div ref={textRef} className="space-y-6 sm:space-y-8 min-w-0">
            {manifestoLines.map((segments, idx) => (
              <p
                key={idx}
                className="manifesto-line font-['Space_Grotesk'] font-medium text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.15] text-[#F5F5F0]"
              >
                {segments.map((seg, sIdx) =>
                  seg.highlight ? (
                    <span
                      key={sIdx}
                      className="relative inline-block px-2 mx-0.5 font-black uppercase"
                      style={{
                        backgroundColor: 'var(--accent-color)',
                        color: '#0A0A0A',
                        borderRadius: '4px',
                      }}
                    >
                      {seg.text}
                    </span>
                  ) : (
                    <span key={sIdx}>{seg.text}</span>
                  )
                )}
              </p>
            ))}
          </div>

          {/* Right rail — code-gutter tracker + live readout */}
          <div className="hidden lg:flex sticky top-32 flex-col items-start gap-10 w-40 self-start">
            <div className="flex gap-4">
              {/* vertical progress track */}
              <div className="relative w-[2px] h-64 bg-[#1F1F1F] overflow-hidden rounded-full">
                <div
                  ref={fillRef}
                  className="absolute inset-x-0 top-0 h-full origin-top rounded-full"
                  style={{
                    backgroundColor: 'var(--accent-color)',
                    transform: 'scaleY(0)',
                  }}
                />
              </div>

              {/* line-number gutter */}
              <div className="flex flex-col justify-between h-64 font-mono text-xs">
                {manifestoLines.map((_, idx) => (
                  <span
                    key={idx}
                    ref={(el) => (tickRefs.current[idx] = el)}
                    className="manifesto-tick text-[#4A4A4A] tracking-wider transition-colors duration-300"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                ))}
              </div>
            </div>

            {/* terminal readout */}
            <div className="font-mono text-xs text-[#4A4A4A] space-y-2 border-l border-[#1F1F1F] pl-4">
              <div className="tracking-widest">ACTIVE_TOKEN</div>
              <div
                className="text-lg font-semibold tracking-tight"
                style={{ color: 'var(--accent-color)' }}
              >
                <span ref={readoutRef}>—</span>
                <span className="readout-cursor">_</span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Signature / Quote Footnote */}
        <div className="pt-8 border-t border-[#222] flex flex-wrap justify-between items-center font-mono text-xs text-[#8E8E93] gap-4">
          <div>PHILOSOPHY OF ARCHITECTURE &amp; DEFENSE</div>
          <div className="text-[#F5F5F0] font-semibold">
            AKISH RAJ — KANYAKUMARI, INDIA
          </div>
        </div>
      </div>

      <style jsx>{`
        .manifesto-tick.is-active {
          color: var(--accent-color);
        }
        .readout-cursor {
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .readout-cursor {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}