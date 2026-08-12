import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function SignalCursor() {
  const reticleRef = useRef(null);
  const trailRef = useRef([]);
  const [cursorState, setCursorState] = useState({
    active: false,
    text: '',
    variant: 'reticle', // 'reticle' | 'pill'
  });

  const pos = useRef({ x: -100, y: -100 });
  const targetPos = useRef({ x: -100, y: -100 });
  const isTouchDevice = useRef(false);

  useEffect(() => {
    // Check if touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      isTouchDevice.current = true;
      return;
    }

    const onMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', onMouseMove);

    // Smooth lerp animation loop
    let animFrameId;
    const render = () => {
      // Lerp positioning
      pos.current.x += (targetPos.current.x - pos.current.x) * 0.2;
      pos.current.y += (targetPos.current.y - pos.current.y) * 0.2;

      if (reticleRef.current) {
        gsap.set(reticleRef.current, {
          x: pos.current.x,
          y: pos.current.y,
        });
      }

      // Trail updating
      if (trailRef.current.length > 0) {
        trailRef.current.forEach((el, index) => {
          if (el) {
            const delay = (index + 1) * 0.04;
            gsap.set(el, {
              x: pos.current.x,
              y: pos.current.y,
              opacity: (1 - index / trailRef.current.length) * 0.4,
              scale: 1 - index * 0.15,
            });
          }
        });
      }

      animFrameId = requestAnimationFrame(render);
    };

    render();

    // Hover listener delegation for interactive elements
    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input, textarea');
      if (target) {
        const customText = target.getAttribute('data-cursor');
        const tag = target.tagName.toLowerCase();
        
        let label = 'VIEW';
        if (customText) {
          label = customText;
        } else if (tag === 'button' || target.getAttribute('role') === 'button') {
          label = 'CLICK';
        } else if (tag === 'a') {
          label = 'OPEN';
        } else if (tag === 'input' || tag === 'textarea') {
          label = 'TYPE';
        }

        setCursorState({
          active: true,
          text: label,
          variant: 'pill',
        });
      } else {
        setCursorState({
          active: false,
          text: '',
          variant: 'reticle',
        });
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  if (isTouchDevice.current) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden signal-cursor">
      {/* Radar signal trail elements (fading reticle outlines) */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRef.current[i] = el)}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-[var(--accent-color)] opacity-0 rounded-none mix-blend-difference"
        />
      ))}

      {/* Main Signal Cursor */}
      <div
        ref={reticleRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out mix-blend-difference"
      >
        {cursorState.variant === 'pill' ? (
          /* Morphed Pill State */
          <div className="px-4 py-1.5 bg-[#F5F5F0] text-black rounded-full font-mono text-xs font-bold tracking-widest uppercase shadow-2xl flex items-center justify-center space-x-1 whitespace-nowrap animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
            <span>{cursorState.text}</span>
          </div>
        ) : (
          /* Tactical Crosshair / Scope Reticle */
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Corner Bracket Ls */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#F5F5F0]" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#F5F5F0]" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#F5F5F0]" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#F5F5F0]" />
            {/* Central Target Tick */}
            <div className="w-1 h-1 bg-[var(--accent-color)] rounded-full" />
            {/* Subtle radar sweep line */}
            <div className="absolute w-full h-[1px] bg-[#F5F5F0]/30" />
            <div className="absolute h-full w-[1px] bg-[#F5F5F0]/30" />
          </div>
        )}
      </div>
    </div>
  );
}
