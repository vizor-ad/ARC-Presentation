import React, { useRef } from 'react';

// Slide 1: In this very moment / Billions of dollars are flowing
export function Slide1GlobalMoneyFlow({ id = 1 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010414] p-4 rounded-3xl overflow-hidden border border-cyan-500/25 shadow-[0_0_50px_rgba(6,182,212,0.18)]">
      {/* Absolute grid decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#08102b_1px,transparent_1px),linear-gradient(to_bottom,#08102b_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-orbit-0 { animation: orbit 14s linear infinite; }
              .gsap-orbit-1 { animation: orbit 11s linear infinite reverse; }
              .gsap-orbit-2 { animation: orbit 18s linear infinite; }
              .gsap-orbit-3 { animation: orbit 22s linear infinite reverse; }
              .gsap-globe-rotate { animation: orbit 40s linear infinite; transform-origin: 50px 50px; }
              @keyframes orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}
          </style>
          
          <filter id="neon1-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="neon1-heavy-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0a2540" />
            <stop offset="75%" stopColor="#040a1c" />
            <stop offset="100%" stopColor="#010414" />
          </radialGradient>
        </defs>

        {/* Ambient surrounding network rays */}
        <g opacity="0.15" stroke="#22d3ee" strokeWidth="0.3">
          <line x1="10" y1="10" x2="50" y2="50" />
          <line x1="90" y1="10" x2="50" y2="50" />
          <line x1="10" y1="90" x2="50" y2="50" />
          <line x1="90" y1="90" x2="50" y2="50" />
          <line x1="50" y1="0" x2="50" y2="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
        </g>

        {/* Outer Circular tech calibrations */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#1e293b" strokeWidth="0.5" opacity="0.6" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#22d3ee" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.3" />

        {/* Continuous GSAP Pulsing ripple rings (under globe) */}
        <circle cx="50" cy="50" r="14" fill="none" stroke="#22d3ee" strokeWidth="1.2" className="pulse-1" opacity="0.6" filter="url(#neon1-glow)" />
        <circle cx="50" cy="50" r="14" fill="none" stroke="#6366f1" strokeWidth="1.2" className="pulse-2" opacity="0.6" filter="url(#neon1-glow)" />
        <circle cx="50" cy="50" r="14" fill="none" stroke="#a855f7" strokeWidth="1.2" className="pulse-3" opacity="0.6" filter="url(#neon1-glow)" />
        <circle cx="50" cy="50" r="14" fill="none" stroke="#06b6d4" strokeWidth="1.2" className="pulse-4" opacity="0.6" filter="url(#neon1-glow)" />

        {/* Orbit Path 1 */}
        <circle cx="50" cy="50" r="31" fill="none" stroke="#1e1b4b" strokeWidth="0.8" opacity="0.5" />
        {/* Orbit Path 2 */}
        <circle cx="50" cy="50" r="37" fill="none" stroke="#0f172a" strokeWidth="0.8" opacity="0.5" />
        {/* Orbit Path 3 */}
        <circle cx="50" cy="50" r="43" fill="none" stroke="#111827" strokeWidth="0.8" opacity="0.5" />

        {/* Orbit 1 with animated currency coin */}
        <g className="gsap-orbit-0" style={{ transformOrigin: '50px 50px' }}>
          <g transform="translate(81, 50)">
            <circle cx="0" cy="0" r="3.2" fill="#020817" stroke="#06b6d4" strokeWidth="1.2" filter="url(#neon1-glow)" />
            <text x="0" y="1" fill="#22d3ee" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">$</text>
          </g>
        </g>

        {/* Orbit 2 with animated currency coin */}
        <g className="gsap-orbit-1" style={{ transformOrigin: '50px 50px' }}>
          <g transform="translate(50, 13)">
            <circle cx="0" cy="0" r="3.2" fill="#020817" stroke="#a855f7" strokeWidth="1.2" filter="url(#neon1-glow)" />
            <text x="0" y="1" fill="#e0a7ff" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">$</text>
          </g>
        </g>

        {/* Orbit 3 with animated currency coin */}
        <g className="gsap-orbit-2" style={{ transformOrigin: '50px 50px' }}>
          <g transform="translate(7, 50)">
            <circle cx="0" cy="0" r="3.2" fill="#020817" stroke="#fbbf24" strokeWidth="1.2" filter="url(#neon1-glow)" />
            <text x="0" y="1" fill="#fbbf24" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">$</text>
          </g>
        </g>

        {/* Orbit 4 with animated currency coin */}
        <g className="gsap-orbit-3" style={{ transformOrigin: '50px 50px' }}>
          <g transform="translate(50, 93)">
            <circle cx="0" cy="0" r="3.2" fill="#020817" stroke="#10b981" strokeWidth="1.2" filter="url(#neon1-glow)" />
            <text x="0" y="1" fill="#4ade80" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">$</text>
          </g>
        </g>

        {/* Central High-Tech Globe Hub (center scales in enter) */}
        <g className="gsap-globe-rotate">
          <circle cx="50" cy="50" r="15" fill="url(#globeGrad)" stroke="#22d3ee" strokeWidth="1.8" className="center" filter="url(#neon1-glow)" />
          {/* Symmetrical globe wireframes */}
          <ellipse cx="50" cy="50" rx="6" ry="14.8" fill="none" stroke="#22d3ee" strokeWidth="1.0" opacity="0.75" />
          <ellipse cx="50" cy="50" rx="11" ry="14.8" fill="none" stroke="#6366f1" strokeWidth="0.8" opacity="0.6" />
          <ellipse cx="50" cy="50" rx="14.8" ry="4" fill="none" stroke="#22d3ee" strokeWidth="1.0" opacity="0.7" />
          <ellipse cx="50" cy="50" rx="14.8" ry="9" fill="none" stroke="#6366f1" strokeWidth="0.8" opacity="0.5" />
          {/* Axis lines */}
          <line x1="50" y1="35.2" x2="50" y2="64.8" stroke="#22d3ee" strokeWidth="0.8" opacity="0.9" />
          <line x1="35.2" y1="50" x2="64.8" y2="50" stroke="#22d3ee" strokeWidth="0.8" opacity="0.9" />
          
          {/* Glowing central cities/nodes */}
          <circle cx="43" cy="42" r="0.8" fill="#fff" filter="url(#neon1-heavy-glow)" />
          <circle cx="57" cy="46" r="0.8" fill="#fff" filter="url(#neon1-heavy-glow)" />
          <circle cx="48" cy="58" r="0.8" fill="#fff" filter="url(#neon1-heavy-glow)" />
          <circle cx="54" cy="38" r="0.6" fill="#22d3ee" />
          <circle cx="44" cy="52" r="0.6" fill="#22d3ee" />
        </g>
      </svg>
    </div>
  );
}

// Slide 2: You buy / They get rich
export function Slide2CentralizedExploitation({ id = 2 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#05010b] p-4 rounded-3xl overflow-hidden border border-rose-500/25 shadow-[0_0_40px_rgba(244,63,94,0.16)]">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.08)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#140a1b_1px,transparent_1px),linear-gradient(to_bottom,#140a1b_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-flow-perfect { animation: dash-flow-perfect 2s linear infinite; }
              .gsap-bank-pulse-glow { animation: bank-glow-breath 2s ease-in-out infinite alternate; }
              .gsap-consumer-pulse-glow { animation: user-glow-breath 2s ease-in-out infinite alternate; }
              
              .gsap-flow-perfect-dot-1 { animation: flow-dot 2.5s linear infinite; }
              .gsap-flow-perfect-dot-2 { animation: flow-dot 2.5s linear infinite; animation-delay: 0.83s; }
              .gsap-flow-perfect-dot-3 { animation: flow-dot 2.5s linear infinite; animation-delay: 1.66s; }

              @keyframes dash-flow-perfect { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
              @keyframes bank-glow-breath { 0% { filter: drop-shadow(0 0 1px #e11d48); } 100% { filter: drop-shadow(0 0 8px #fb7185) drop-shadow(0 0 2px #f43f5e); } }
              @keyframes user-glow-breath { 0% { filter: drop-shadow(0 0 1px #0284c7); } 100% { filter: drop-shadow(0 0 8px #38bdf8) drop-shadow(0 0 2px #0ea5e9); } }
              
              @keyframes flow-dot {
                0% { transform: translate(0, 0); opacity: 0; scale: 0.8; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(25px, 0); opacity: 0; scale: 0.6; }
              }
            `}
          </style>
          <filter id="neon2-glow">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Outer frame decorations */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#1d122b" strokeWidth="0.5" opacity="0.6" />

        {/* Transfer Connecting Lines (GSAP scales line.connector) */}
        <line className="connector" x1="37" y1="50" x2="63" y2="50" stroke="#f43f5e" strokeWidth="1.8" strokeDasharray="4 4" fill="none" opacity="0.8" style={{ animation: 'dash-flow-perfect 1.5s linear infinite' }} />
        
        {/* Supplementary flow arches representing total money extraction */}
        <path d="M 32 46 C 44 40, 56 40, 68 46" stroke="#f43f5e" strokeWidth="0.8" fill="none" strokeDasharray="2 3" opacity="0.4" />
        <path d="M 32 54 C 44 60, 56 60, 68 54" stroke="#f43f5e" strokeWidth="0.8" fill="none" strokeDasharray="2 3" opacity="0.4" />

        {/* Real-time flowing wealth nodes from Left (User) to Right (Corporate) */}
        <g fill="#f43f5e" stroke="none" transform="translate(37, 50)" filter="url(#neon2-glow)">
          <g className="gsap-flow-perfect-dot-1">
            <circle cx="0" cy="0" r="1.3" fill="#fb7185" />
            <polygon points="-0.5,-0.5 -0.5,0.5 0.5,0.5 0.5,-0.5" fill="#fff" transform="scale(0.8)" />
          </g>
          <g className="gsap-flow-perfect-dot-2">
            <circle cx="0" cy="0" r="1.3" fill="#f43f5e" />
            <text x="0" y="0.8" fill="#fff" fontSize="2.2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">$</text>
          </g>
          <g className="gsap-flow-perfect-dot-3">
            <circle cx="0" cy="0" r="1.3" fill="#fb7185" />
          </g>
        </g>

        {/* LEFT CARD: Consumer/Purchaser Profile (GSAP enters rect.buy-box, text.buy-label) */}
        <g className="gsap-consumer-pulse-glow">
          <rect className="buy-box" x="8" y="30" width="24" height="40" rx="5" fill="#040b1c" stroke="#0ea5e9" strokeWidth="1.2" fillOpacity="0.85" filter="url(#neon2-glow)" />
          <foreignObject className="buy-label" x="8" y="34" width="24" height="10">
            <div className="w-full h-full flex items-center justify-center text-[#38bdf8] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              تو میخری
            </div>
          </foreignObject>
          
          {/* Consumer Visual: Glowing shopping cart inside client capsule */}
          <g stroke="#38bdf8" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(20, 51)" opacity="0.9">
            <path d="M -6 -4 L -3 -4 L -1 2 L 4 2 L 6 -1 L -1 -1" />
            <circle cx="0" cy="4" r="0.8" fill="#38bdf8" stroke="none" />
            <circle cx="4" cy="4" r="0.8" fill="#38bdf8" stroke="none" />
            
            {/* User coordinate representation */}
            <circle cx="1.5" cy="-8.5" r="2.2" />
            <path d="M -3.5 -3.5 Q 1.5 -6 6.5 -3.5" />
          </g>
          
          <text x="20" y="65" fill="#0ea5e9" fontSize="2" fontWeight="medium" textAnchor="middle" fontFamily="sans-serif" opacity="0.8" letterSpacing="0.2">CONSUMER</text>
        </g>

        {/* RIGHT CARD: Corporates/Monopolist Intermediary Building (GSAP enters rect.profit-box, text.profit-label) */}
        <g className="gsap-bank-pulse-glow">
          <rect className="profit-box" x="68" y="30" width="24" height="40" rx="5" fill="#0d040a" stroke="#f43f5e" strokeWidth="1.2" fillOpacity="0.85" filter="url(#neon2-glow)" />
          <foreignObject className="profit-label" x="68" y="34" width="24" height="10">
            <div className="w-full h-full flex items-center justify-center text-[#f43f5e] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.0px', fontFamily: 'system-ui, sans-serif' }}>
              آنها سود می‌برند
            </div>
          </foreignObject>
          
          {/* Classical Central Bank / Monolith Icon inside centralist capsule */}
          <g stroke="#f43f5e" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(80, 51)" opacity="0.9">
            {/* Majestic pillars roof */}
            <path d="M -6 1.8 L 0 -2.4 L 6 1.8 Z" fill="#4c0519" fillOpacity="0.3" />
            {/* Sturdy columns */}
            <line x1="-3.5" y1="1.8" x2="-3.5" y2="6.5" strokeWidth="1.4" />
            <line x1="0" y1="1.8" x2="0" y2="6.5" strokeWidth="1.4" />
            <line x1="3.5" y1="1.8" x2="3.5" y2="6.5" strokeWidth="1.4" />
            {/* Foundation lines */}
            <line x1="-6.5" y1="6.5" x2="6.5" y2="6.5" strokeWidth="1.2" />
            <line x1="-7.2" y1="8" x2="7.2" y2="8" strokeWidth="1.3" />
            
            {/* Inner centralized capital vault lock */}
            <circle cx="0" cy="4" r="1.5" strokeWidth="0.8" />
          </g>

          <text x="80" y="65" fill="#f43f5e" fontSize="1.8" fontWeight="medium" textAnchor="middle" fontFamily="sans-serif" opacity="0.8" letterSpacing="0.2">MIDDLEMEN</text>
        </g>
      </svg>
    </div>
  );
}

// Slide 3: You work / They profit
export function Slide3LaborSurplus({ id = 3 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030704] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_35px_rgba(16,185,129,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-emerald-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Ecosystem Leakage // Slide 3
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-gear-spin-3-1 { animation: gear-spin 6s linear infinite; transform-origin: 50px 145px; }
              .gsap-gear-spin-3-2 { animation: gear-spin 6s linear infinite reverse; transform-origin: 85px 145px; }
              .gsap-leak-pulse { animation: leak-flash 2s infinite alternate ease-in-out; }
              .gsap-flow-stream { animation: flow-dash 1.5s linear infinite; }
              @keyframes gear-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              @keyframes leak-flash { 0% { filter: drop-shadow(0 0 4px #ef4444); opacity: 0.6; } 100% { filter: drop-shadow(0 0 16px #fb7185); opacity: 1; } }
              @keyframes flow-dash { to { stroke-dashoffset: -16; } }
            `}
          </style>
          <filter id="neon3-emerald">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Technical Coordinate Matrix */}
        <g stroke="#10b981" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.12">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
          <line x1="100" y1="10" x2="100" y2="190" />
        </g>

        {/* 1. LEFT / BOTTOM: Labor Force Engine (Working hard / Gears spinning) */}
        <g stroke="#059669" strokeWidth="1.2" fill="none">
          <rect x="25" y="110" width="80" height="60" rx="6" strokeWidth="1" fill="#011005" fillOpacity="0.4" />
          
          {/* Main big spinning gear */}
          <g className="gsap-gear-spin-3-1" stroke="#10b981" strokeWidth="1.5">
            <circle cx="50" cy="145" r="14" />
            <circle cx="50" cy="145" r="5" />
            {Array.from({length: 8}).map((_, i) => (
              <path key={`g1-${i}`} d="M 50 127 L 50 131" strokeLinecap="round" transform={`rotate(${i * 45} 50 145)`} />
            ))}
          </g>

          {/* Small interlocking gear */}
          <g className="gsap-gear-spin-3-2" stroke="#34d399" strokeWidth="1.5">
            <circle cx="85" cy="145" r="10" />
            <circle cx="85" cy="145" r="3" />
            {Array.from({length: 8}).map((_, i) => (
              <path key={`g2-${i}`} d="M 85 132 L 85 135" strokeLinecap="round" transform={`rotate(${i * 45 + 22.5} 85 145)`} />
            ))}
          </g>
        </g>

        {/* 2. CENTER: Pipeline rising and splitting (Siphoning flow) */}
        <g fill="none">
          {/* Main transmission pipeline */}
          <path d="M 100 110 L 100 80 Q 100 55, 125 55 L 145 55" stroke="#10b981" strokeWidth="2" opacity="0.4" />
          {/* Leaking / Profits redirection pipeline (Red) */}
          <path d="M 100 90 Q 100 70, 75 70 L 55 70" stroke="#f43f5e" strokeWidth="2" opacity="0.4" />

          {/* Animated dashes indicating transaction flows */}
          <path d="M 100 110 L 100 80 Q 100 55, 125 55 L 145 55" stroke="#34d399" strokeWidth="2.5" strokeDasharray="4 8" className="gsap-flow-stream" />
          <path d="M 100 90 Q 100 70, 75 70 L 55 70" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="4 8" className="gsap-flow-stream" style={{ animationDirection: 'reverse' }} />
        </g>

        {/* 3. TOP RIGHT: Corporate Treasury (Bypassing value) */}
        <g transform="translate(145, 55)" filter="url(#neon3-emerald)">
          <rect x="-18" y="-22" width="36" height="44" rx="4" fill="#011409" stroke="#10b981" strokeWidth="1.8" />
          {/* Gold coin details inside treasury */}
          <circle cx="0" cy="-6" r="8" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="2 3" />
          <path d="M -4 -2 L 0 -8 L 4 -2" stroke="#facc15" strokeWidth="2" fill="none" />
          <line x1="0" y1="1" x2="0" y2="10" stroke="#34d399" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="0" cy="14" r="2.5" fill="#34d399" />
        </g>

        {/* 4. TOP LEFT: Siphoned Profit / Middlemen Cut (Slippage indicators) */}
        <g transform="translate(55, 70)" className="gsap-leak-pulse">
          <circle cx="0" cy="0" r="16" fill="#180408" stroke="#ef4444" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="11" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 3" />
          {/* Forbidden / Siphon Symbol */}
          <line x1="-6" y1="-6" x2="6" y2="6" stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="6" y1="-6" x2="-6" y2="6" stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Technical labels */}
        <text x="50" y="182" fill="#a7f3d0" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">نیروی کار واقعی</text>
        <text x="145" y="93" fill="#6ee7b7" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ارزش تولید شده</text>
        <text x="55" y="100" fill="#fca5a5" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">سهم واسطه‌ها</text>
      </svg>
    </div>
  );
}

// Slide 4: You create value / They own it
export function Slide4CorporateMonopoly({ id = 4 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07040d] p-4 rounded-3xl overflow-hidden border border-indigo-500/25 shadow-[0_0_35px_rgba(99,102,241,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-indigo-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Value Capture // Slide 4
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-monopoly-lock { animation: lock-absorb 2.5s infinite; transform-origin: 0px 0px; }
              .gsap-ray-flash { animation: beam-flicker 0.2s infinite alternate; }
              .gsap-particle-suck { animation: particle-orbit 3s linear infinite; }
              @keyframes lock-absorb {
                0%, 100% { filter: drop-shadow(0 0 2px #6366f1); transform: scale(1); }
                50% { filter: drop-shadow(0 0 16px #818cf8); transform: scale(1.04); }
              }
              @keyframes beam-flicker {
                0% { opacity: 0.4; stroke-width: 1.2; }
                100% { opacity: 0.9; stroke-width: 2.2; stroke: #a5b4fc; }
              }
              @keyframes particle-orbit {
                0% { stroke-dashoffset: 24; }
                100% { stroke-dashoffset: 0; }
              }
            `}
          </style>
          <filter id="neon4-indigo">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Blueprint Alignments */}
        <g stroke="#6366f1" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.12">
          <circle cx="100" cy="100" r="85" fill="none" />
          <line x1="15" y1="100" x2="185" y2="100" />
        </g>

        {/* 1. LEFT PLATFORM: Decentralized Value Spawning Panel */}
        <g transform="translate(50, 100)">
          <rect x="-24" y="-30" width="48" height="60" rx="6" fill="#0c071a" stroke="#818cf8" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="16" fill="none" stroke="#4f46e5" strokeDasharray="3 4" />
          
          {/* Tiny user active nodes */}
          <circle cx="-10" cy="-14" r="3" fill="#ec4899" />
          <circle cx="12" cy="10" r="3.5" fill="#38bdf8" />
          <circle cx="-12" cy="12" r="2.5" fill="#f59e0b" />
          <circle cx="10" cy="-15" r="3" fill="#10b981" />
          
          {/* Inner crystal representation (Decentralized creative effort) */}
          <polygon points="0,-8 7,4 -7,4" fill="none" stroke="#818cf8" strokeWidth="1.5" />
        </g>

        {/* Heavy concentrated energy ray absorbing value from Left to Right */}
        <g>
          <line x1="74" y1="100" x2="126" y2="100" stroke="#818cf8" strokeWidth="1.8" strokeDasharray="4 4" className="gsap-particle-suck" />
          <line x1="74" y1="100" x2="126" y2="100" stroke="#4f46e5" strokeWidth="1" className="gsap-ray-flash" filter="url(#neon4-indigo)" />
        </g>

        {/* 2. RIGHT PLATFORM: Centralized Locked Monopoly Box */}
        <g transform="translate(150, 100)">
          <g className="gsap-monopoly-lock" filter="url(#neon4-indigo)" style={{ transformOrigin: '0px 0px' }}>
            <rect x="-24" y="-30" width="48" height="60" rx="6" fill="#06030c" stroke="#4f46e5" strokeWidth="1.6" />
            <rect x="-18" y="-24" width="36" height="48" rx="3" fill="none" stroke="#818cf8" strokeWidth="0.8" strokeDasharray="3 3" />
            
            {/* Symmetrical Master Heavy Lock */}
            {/* Shackle */}
            <path d="M -10 -2 L -10 -12 C -10 -18, 10 -18, 10 -12 L 10 -2" fill="none" stroke="#818cf8" strokeWidth="1.8" strokeLinecap="round" />
            {/* Lock Body */}
            <rect x="-14" y="-2" width="28" height="22" rx="3" fill="#0a0514" stroke="#c084fc" strokeWidth="1.8" />
            {/* Keyhole */}
            <circle cx="0" cy="6" r="3" fill="none" stroke="#d8b4fe" strokeWidth="1.5" />
            <line x1="0" y1="9" x2="0" y2="14" stroke="#d8b4fe" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Explanatory localized texts */}
        <text x="50" y="145" fill="#a5b4fc" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">تلاش و خلق ارزش</text>
        <text x="150" y="145" fill="#c084fc" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">انحصار مالکان</text>
      </svg>
    </div>
  );
}

// Slide 5: But what if the rules changed? (Redesigned: Clean core breakage into Blockchain)
export function Slide5TheBigShift({ id = 5 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020d09] p-4 rounded-3xl overflow-hidden border border-teal-500/20 shadow-[0_0_40px_rgba(20,184,166,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-core-break-left { animation: split-l 4s cubic-bezier(0.8, 0, 0.2, 1) infinite; }
              .gsap-core-break-right { animation: split-r 4s cubic-bezier(0.8, 0, 0.2, 1) infinite; }
              .gsap-net-bloom { animation: bloom 4s cubic-bezier(0.8, 0, 0.2, 1) infinite; transform-origin: 50px 50px; }
              
              @keyframes split-l { 0%, 20% { transform: translateX(0); opacity: 1; } 50%, 80% { transform: translateX(-15px); opacity: 0.2; } 100% { transform: translateX(0); opacity: 1; } }
              @keyframes split-r { 0%, 20% { transform: translateX(0); opacity: 1; } 50%, 80% { transform: translateX(15px); opacity: 0.2; } 100% { transform: translateX(0); opacity: 1; } }
              @keyframes bloom { 
                0%, 20% { opacity: 0; transform: scale(0.5); filter: drop-shadow(0 0 0px #5eead4); } 
                50%, 80% { opacity: 1; transform: scale(1); filter: drop-shadow(0 0 10px #5eead4); } 
                100% { opacity: 0; transform: scale(0.5); filter: drop-shadow(0 0 0px #5eead4); } 
              }
            `}
          </style>
          <filter id="neon5">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Centralized Core breaking apart (Symmetrical Chain Link shape) */}
        <g stroke="#94a3b8" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Left Half */}
          <path d="M 50 25 L 35 25 A 25 25 0 0 0 35 75 L 50 75" className="gsap-core-break-left" />
          {/* Right Half */}
          <path d="M 50 25 L 65 25 A 25 25 0 0 1 65 75 L 50 75" className="gsap-core-break-right" />
        </g>
        
        {/* Inner glow crack line to symbolize tearing before the burst */}
        <g className="gsap-core-break-left" opacity="0.8">
          <line x1="50" y1="20" x2="50" y2="80" stroke="#14b8a6" strokeWidth="0.5" strokeDasharray="3 3" />
        </g>

        {/* Blockchain Network emerging from the center perfectly symmetrical */}
        <g stroke="#2dd4bf" fill="#020d09" strokeWidth="1.5" strokeLinejoin="round" filter="url(#neon5)" className="gsap-net-bloom">
          <line x1="50" y1="50" x2="50" y2="20" />
          <line x1="50" y1="50" x2="50" y2="80" />
          <line x1="50" y1="50" x2="25" y2="35" />
          <line x1="50" y1="50" x2="75" y2="35" />
          <line x1="50" y1="50" x2="25" y2="65" />
          <line x1="50" y1="50" x2="75" y2="65" />
          
          <polygon points="50,16 54,20 50,24 46,20 Z" />
          <polygon points="50,76 54,80 50,84 46,80 Z" />
          <polygon points="21,35 25,31 29,35 25,39 Z" />
          <polygon points="79,35 75,31 71,35 75,39 Z" />
          <polygon points="21,65 25,61 29,65 25,69 Z" />
          <polygon points="79,65 75,61 71,65 75,69 Z" />
          
          {/* Glowing central node */}
          <circle cx="50" cy="50" r="6" fill="#14b8a6" stroke="#5eead4" strokeWidth="2" />
          <circle cx="50" cy="50" r="2" fill="#fff" stroke="none" />
        </g>

      </svg>
    </div>
  );
}
