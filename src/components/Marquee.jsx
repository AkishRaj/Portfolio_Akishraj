import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function Marquee() {
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);

  const cyberSkills = [
    'SIEM', 'SOC ANALYST', 'SPLUNK', 'WIRESHARK', 'MITRE ATT&CK',
    'ISOLATION FOREST', 'THREAT DETECTION', 'PYTHON', 'LOG ANALYSIS',
    'CIC-IDS2017', 'SNORT', 'LINUX SECURITY'
  ];

  const webSkills = [
    'HTML5 / CSS3', 'JAVASCRIPT ES6+', 'REACT.JS', 'WORDPRESS',
    'SHOPIFY', 'RESPONSIVE DESIGN', 'GIT', 'TAILWINDCSS',
    'REST APIS', 'GSAP', 'NODE.JS', 'UI/UX DEVELOPMENT'
  ];

  useEffect(() => {
    const t1 = track1Ref.current;
    const t2 = track2Ref.current;
    if (!t1 || !t2) return;

    // Seamless infinite marquee animation for Track 1 (Cyber: Green)
    const tween1 = gsap.to(t1, {
      xPercent: -50,
      repeat: -1,
      duration: 25,
      ease: 'none',
    });

    // Seamless infinite marquee animation for Track 2 (Web Dev: Blue)
    // To move in reverse seamlessly, start at -50% and animate to 0%
    gsap.set(t2, { xPercent: -50 });
    const tween2 = gsap.to(t2, {
      xPercent: 0,
      repeat: -1,
      duration: 22,
      ease: 'none',
    });

    // Pause on hover handlers
    const pause1 = () => tween1.pause();
    const resume1 = () => tween1.play();
    const pause2 = () => tween2.pause();
    const resume2 = () => tween2.play();

    t1.addEventListener('mouseenter', pause1);
    t1.addEventListener('mouseleave', resume1);
    t2.addEventListener('mouseenter', pause2);
    t2.addEventListener('mouseleave', resume2);

    return () => {
      tween1.kill();
      tween2.kill();
      t1.removeEventListener('mouseenter', pause1);
      t1.removeEventListener('mouseleave', resume1);
      t2.removeEventListener('mouseenter', pause2);
      t2.removeEventListener('mouseleave', resume2);
    };
  }, []);

  return (
    <div className="w-full py-10 bg-[#0A0A0A] overflow-hidden select-none marquee-skew-wrapper my-10" data-cursor="DRAG">
      <div className="space-y-6">
        
        {/* Track 1: Cybersecurity (Acid Green, Left-to-Right) */}
        <div className="overflow-hidden border-y border-[#1A1A1A] py-4 bg-[#0D0D0E]">
          <div ref={track1Ref} className="flex whitespace-nowrap w-max">
            {[...cyberSkills, ...cyberSkills, ...cyberSkills, ...cyberSkills].map((item, idx) => (
              <div key={idx} className="flex items-center mx-8">
                <span className="font-mono text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-wider">
                  {idx % 2 === 0 ? (
                    <span className="text-[#39FF88] drop-shadow-[0_0_12px_rgba(57,255,136,0.4)]">{item}</span>
                  ) : (
                    <span className="text-outline text-[#F5F5F0]">{item}</span>
                  )}
                </span>
                <span className="ml-10 text-[#333] font-mono text-base">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Web Dev (Electric Blue, Right-to-Left Infinite Loop) */}
        <div className="overflow-hidden border-y border-[#1A1A1A] py-4 bg-[#0D0D0E]">
          <div ref={track2Ref} className="flex whitespace-nowrap w-max">
            {[...webSkills, ...webSkills, ...webSkills, ...webSkills].map((item, idx) => (
              <div key={idx} className="flex items-center mx-8">
                <span className="font-mono text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-wider">
                  {idx % 2 === 0 ? (
                    <span className="text-[#5B5CFB] drop-shadow-[0_0_12px_rgba(91,92,251,0.4)]">{item}</span>
                  ) : (
                    <span className="text-outline text-[#F5F5F0]">{item}</span>
                  )}
                </span>
                <span className="ml-10 text-[#333] font-mono text-base">•</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
