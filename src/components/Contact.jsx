import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Mail,
  Copy,
  Check,
  Terminal,
  Download,
  ArrowUpRight
} from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const buttonRef = useRef(null);

  // Plain email address
  const email = 'akishalban@gmail.com';

  // Copy email to clipboard
  const handleCopyEmail = async () => {
    try {
      // Modern Clipboard API
      await navigator.clipboard.writeText(email);

      setCopied(true);

      // Confetti celebration
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#39FF88', '#5B5CFB', '#F5F5F0']
      });

      // Reset copied state
      setTimeout(() => {
        setCopied(false);
      }, 3000);

    } catch (err) {
      console.error('Clipboard API failed:', err);

      // Fallback for browsers/environments where
      // navigator.clipboard is unavailable
      try {
        const textArea = document.createElement('textarea');

        textArea.value = email;

        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '-9999px';
        textArea.style.opacity = '0';

        document.body.appendChild(textArea);

        textArea.focus();
        textArea.select();

        document.execCommand('copy');

        document.body.removeChild(textArea);

        setCopied(true);

        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.8 },
          colors: ['#39FF88', '#5B5CFB', '#F5F5F0']
        });

        setTimeout(() => {
          setCopied(false);
        }, 3000);

      } catch (fallbackError) {
        console.error('Fallback clipboard copy failed:', fallbackError);
      }
    }
  };

  // Magnetic email button
  const handleMouseMove = (e) => {
    const btn = buttonRef.current;

    if (!btn) return;

    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  // Reset magnetic effect
  const handleMouseLeave = () => {
    const btn = buttonRef.current;

    if (btn) {
      btn.style.transform = 'translate(0px, 0px)';
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-[var(--accent-color)]/10 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10 text-center flex flex-col items-center">

        {/* Header Tag */}
        <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full bg-[#121212] border border-[#222] font-mono text-xs text-[var(--accent-color)] tracking-widest uppercase">

          <span className="w-2 h-2 rounded-full bg-[var(--accent-color)] animate-ping" />

          <span>// INITIATE TRANSMISSION</span>

        </div>

        {/* Oversized Headline */}
        <div className="space-y-4">

          <h2 className="font-sans font-black text-5xl sm:text-7xl md:text-8xl text-[#F5F5F0] tracking-tighter leading-none">

            LET'S BUILD &amp;
            <br />

            <span className="text-[var(--accent-color)]">
              DEFEND TOGETHER.
            </span>

          </h2>

          <p className="font-mono text-xs sm:text-base text-[#8E8E93] max-w-xl mx-auto">
            Seeking L1 SOC Analyst roles, security engineering challenges,
            or creative web development client projects.
          </p>

        </div>

        {/* Interactive Magnetic Email & Click-to-Copy */}
        <div className="flex flex-col items-center space-y-4 my-8">

          <button
            ref={buttonRef}
            type="button"
            onClick={handleCopyEmail}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="
              group
              relative
              px-8
              py-6
              rounded-2xl
              bg-[#121212]
              border-2
              border-[#222]
              hover:border-[var(--accent-color)]
              transition-all
              duration-300
              shadow-2xl
              flex
              items-center
              space-x-4
              cursor-pointer
            "
            data-cursor="COPY EMAIL"
            aria-label="Copy email address"
          >

            {/* Email Icon */}
            <Mail
              size={28}
              className="
                text-[var(--accent-color)]
                group-hover:scale-110
                transition-transform
              "
            />

            {/* Email Address */}
            <span
              className="
                font-mono
                text-xl
                sm:text-2xl
                font-bold
                tracking-wider
                text-[#F5F5F0]
                group-hover:text-[var(--accent-color)]
                transition-colors
              "
            >
              {email}
            </span>

            {/* Copy / Success Icon */}
            <div
              className="
                p-2
                rounded-lg
                bg-[#1A1A1A]
                border
                border-[#333]
                text-[#F5F5F0]
                group-hover:bg-[var(--accent-color)]
                group-hover:text-black
                transition-colors
              "
            >

              {copied ? (
                <Check
                  size={20}
                  className="text-black"
                />
              ) : (
                <Copy size={20} />
              )}

            </div>

          </button>

          {/* Copy Status */}
          {copied ? (
            <span className="font-mono text-xs text-[#39FF88] font-bold animate-bounce">
              ✓ EMAIL COPIED TO CLIPBOARD!
            </span>
          ) : (
            <span className="font-mono text-xs text-[#8E8E93]">
              [CLICK EMAIL TO COPY TO CLIPBOARD]
            </span>
          )}

        </div>

        {/* Social Badges & Handles */}
        <div
          className="
            pt-8
            border-t
            border-[#1F1F1F]
            w-full
            flex
            flex-wrap
            justify-center
            items-center
            gap-4
            font-mono
            text-xs
          "
        >

          {/* GitHub */}
          <a
            href="https://github.com/AkishRaj"
            target="_blank"
            rel="noreferrer"
            className="
              px-5
              py-3
              rounded-xl
              bg-[#121212]
              border
              border-[#222]
              hover:border-[var(--accent-color)]
              transition-colors
              flex
              items-center
              space-x-3
              text-[#F5F5F0]
              group
            "
            data-cursor="GITHUB"
          >

            <svg
              className="w-5 h-5 fill-[var(--accent-color)]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>

            <div className="text-left">

              <span className="text-[10px] text-[#8E8E93] block">
                GITHUB HANDLE
              </span>

              <span className="font-bold group-hover:text-[var(--accent-color)]">
                AkishRaj
              </span>

            </div>

            <ArrowUpRight
              size={14}
              className="
                text-[#8E8E93]
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
                transition-transform
              "
            />

          </a>

          {/* TryHackMe */}
          <a
            href="https://tryhackme.com/p/aTester"
            target="_blank"
            rel="noreferrer"
            className="
              px-5
              py-3
              rounded-xl
              bg-[#121212]
              border
              border-[#222]
              hover:border-[var(--accent-color)]
              transition-colors
              flex
              items-center
              space-x-3
              text-[#F5F5F0]
              group
            "
            data-cursor="TRYHACKME"
          >

            <Terminal
              size={18}
              className="text-[var(--accent-color)]"
            />

            <div className="text-left">

              <span className="text-[10px] text-[#8E8E93] block">
                TRYHACKME HANDLE
              </span>

              <span className="font-bold group-hover:text-[var(--accent-color)]">
                aTester
              </span>

            </div>

            <ArrowUpRight
              size={14}
              className="
                text-[#8E8E93]
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
                transition-transform
              "
            />

          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/akish-raj/"
            target="_blank"
            rel="noreferrer"
            className="
              px-5
              py-3
              rounded-xl
              bg-[#121212]
              border
              border-[#222]
              hover:border-[var(--accent-color)]
              transition-colors
              flex
              items-center
              space-x-3
              text-[#F5F5F0]
              group
            "
            data-cursor="LINKEDIN"
          >

            <svg
              className="w-5 h-5 fill-[var(--accent-web)]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>

            <div className="text-left">

              <span className="text-[10px] text-[#8E8E93] block">
                LINKEDIN
              </span>

              <span className="font-bold group-hover:text-[var(--accent-web)]">
                Akish Raj
              </span>

            </div>

            <ArrowUpRight
              size={14}
              className="
                text-[#8E8E93]
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
                transition-transform
              "
            />

          </a>

          {/* Resume Download */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert('Resume PDF file download triggered.');
            }}
            className="
              px-5
              py-3
              rounded-xl
              bg-[#1A1A1A]
              border
              border-[#333]
              hover:border-[#F5F5F0]
              transition-colors
              flex
              items-center
              space-x-3
              text-[#F5F5F0]
              group
            "
            data-cursor="RESUME"
          >

            <Download
              size={18}
              className="text-[#F5F5F0]"
            />

            <div className="text-left">

              <span className="text-[10px] text-[#8E8E93] block">
                DOCUMENT
              </span>

              <span className="font-bold">
                DOWNLOAD RESUME PDF
              </span>

            </div>

          </a>

        </div>

      </div>

    </section>
  );
}