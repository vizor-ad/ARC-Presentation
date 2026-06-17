import React, { useRef } from 'react';

// Slide 82: First months / Big opportunity right now
export function Slide82FirstMonthsOpportunity({ id = 82 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#000508] p-4 rounded-3xl overflow-hidden border border-sky-500/20 shadow-[0_0_30px_rgba(14,165,233,0.15)] animate-fade-in">
      <div className="absolute top-4 right-4 text-sky-450 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Day Zero Gate // Slide 82
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-cal-glow { animation: c-pulse 2s ease-in-out infinite alternate; }
              .gsap-arrow-up { animation: a-up 1.5s ease-out infinite; stroke-dasharray: 4 8; stroke-dashoffset: 0; }
              @keyframes c-pulse { 0% { filter: drop-shadow(0 0 5px #0ea5e9); stroke: #38bdf8; } 100% { filter: drop-shadow(0 0 20px #7dd3fc); stroke: #bae6fd; transform: scale(1.05); } }
              @keyframes a-up { 100% { stroke-dashoffset: -12; opacity: 0; } }
            `}
          </style>
          <filter id="neon82">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Smartphone Screen Outline */}
        <g stroke="#334155" strokeWidth="1.5" fill="none" opacity="0.8">
           <rect x="50" y="20" width="100" height="160" rx="12" />
           <line x1="90" y1="30" x2="110" y2="30" strokeWidth="4" strokeLinecap="round" />
           <circle cx="100" cy="166" r="6" />
        </g>

        {/* Multiple Upward Arrows */}
        <g stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" className="gsap-arrow-up" opacity="0.8">
           <path d="M 70 90 L 70 50 M 60 60 L 70 50 L 80 60" />
           <path d="M 130 90 L 130 50 M 120 60 L 130 50 L 140 60" />
           <path d="M 100 70 L 100 40 M 90 50 L 100 40 L 110 50" />
        </g>

        {/* Calendar/Launch Icon "DAY 1" */}
        <g transform="translate(70, 90)">
          <g stroke="#0ea5e9" strokeWidth="1.5" fill="#000508" strokeLinejoin="round" className="gsap-cal-glow" filter="url(#neon82)" style={{ transformOrigin: '30px 30px' }}>
             <rect x="0" y="10" width="60" height="50" rx="4" />
             <line x1="0" y1="24" x2="60" y2="24" />
             <line x1="16" y1="4" x2="16" y2="16" strokeWidth="2.5" strokeLinecap="round" />
             <line x1="44" y1="4" x2="44" y2="16" strokeWidth="2.5" strokeLinecap="round" />
             
             {/* "1" drawn via path */}
             <line x1="28" y1="32" x2="32" y2="32" strokeWidth="2" />
             <line x1="30" y1="32" x2="30" y2="50" strokeWidth="2" />
             <line x1="26" y1="50" x2="34" y2="50" strokeWidth="2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 83: Mine large amount early / Mining Rig + Big ARC
export function Slide83MineLargeAmountNow({ id = 83 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0a0204] p-4 rounded-3xl overflow-hidden border border-rose-500/25 shadow-[0_0_35px_rgba(225,29,72,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-rose-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Early Mining Phase // Slide 83
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-rig-fan-83 { animation: fan-spin-83 1s linear infinite; transform-origin: 0px 0px; }
              .gsap-token-float-83 { animation: token-float-83 3.5s ease-in-out infinite alternate; }
              .gsap-cooling-pulse-83 { animation: cool-pulse-83 2s ease-in-out infinite alternate; }
              @keyframes fan-spin-83 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes token-float-83 {
                0% { transform: translateY(0px) scale(0.97); filter: drop-shadow(0 0 4px #e11d48); }
                100% { transform: translateY(-7px) scale(1.05); filter: drop-shadow(0 0 16px #fda4af); }
              }
              @keyframes cool-pulse-83 {
                0% { opacity: 0.4; stroke: #f43f5e; }
                100% { opacity: 1.0; stroke: #ff859b; }
              }
            `}
          </style>

          <filter id="neon83-rose">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Technical Coordinate lines */}
        <g stroke="#f43f5e" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.12">
          <circle cx="100" cy="100" r="85" fill="none" />
          <line x1="15" y1="100" x2="185" y2="100" />
        </g>

        {/* 1. Top Section: High-Performance GPU/ASIC Processing Core */}
        <g transform="translate(100, 65)">
          {/* Main Rig Frame */}
          <rect x="-35" y="-22" width="70" height="40" rx="4" stroke="#e11d48" strokeWidth="1.2" fill="#0a0204" />
          <line x1="-35" y1="-10" x2="35" y2="-10" stroke="#fda4af" strokeWidth="0.8" opacity="0.4" />
          
          {/* Dual Cooling Fans */}
          <g className="gsap-cooling-pulse-83">
            {/* Left Fan unit */}
            <circle cx="-16" cy="10" r="10" strokeWidth="1" />
            <circle cx="-16" cy="10" r="2" fill="#ffffff" stroke="none" />
            
            {/* Right Fan unit */}
            <circle cx="16" cy="10" r="10" strokeWidth="1" />
            <circle cx="16" cy="10" r="2" fill="#ffffff" stroke="none" />
          </g>

          {/* Left Fan spinning blades (centered around -16, 10) */}
          <g transform="translate(-16, 10)">
            <g className="gsap-rig-fan-83" style={{ transformOrigin: '0px 0px' }}>
              <ellipse cx="0" cy="0" rx="2" ry="7" stroke="#fb7185" strokeWidth="0.8" />
              <ellipse cx="0" cy="0" rx="7" ry="2" stroke="#fb7185" strokeWidth="0.8" />
            </g>
          </g>

          {/* Right Fan spinning blades (centered around 16, 10) */}
          <g transform="translate(16, 10)">
            <g className="gsap-rig-fan-83" style={{ transformOrigin: '0px 0px' }}>
              <ellipse cx="0" cy="0" rx="2" ry="7" stroke="#fb7185" strokeWidth="0.8" />
              <ellipse cx="0" cy="0" rx="7" ry="2" stroke="#fb7185" strokeWidth="0.8" />
            </g>
          </g>
        </g>

        {/* Processing lasers connecting Rig down to Coin */}
        <g stroke="#fda4af" strokeWidth="1.5" fill="none" opacity="0.8" className="gsap-cooling-pulse-83">
          <path d="M 80 87 L 80 120" strokeDasharray="4 4" />
          <path d="M 120 87 L 120 120" strokeDasharray="4 4" />
          <path d="M 100 87 L 100 120" strokeDasharray="2 3" />
        </g>

        {/* 2. Bottom Section: Highly detailed Forged ARC Token */}
        <g transform="translate(100, 145)">
          <g className="gsap-token-float-83" filter="url(#neon83-rose)">
            <circle cx="0" cy="0" r="24" fill="#140207" stroke="#f43f5e" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="18" fill="none" stroke="#fecdd3" strokeWidth="1" strokeDasharray="3 4" />
            
            {/* Peak Emblem inside */}
            <path d="M -8 8 L 0 -5 L 8 8" stroke="#ffe4e6" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="-5.5" y1="4" x2="5.5" y2="4" stroke="#ffe4e6" strokeWidth="1.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 84: Realizing missed opportunities
export function Slide84MissedOpportunities({ id = 84 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070708] p-4 rounded-3xl overflow-hidden border border-zinc-500/20 shadow-[0_0_30px_rgba(113,113,122,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-lit-frame { animation: frame-pulse 2s ease-in-out infinite alternate; }
              .gsap-prohibit-flash { animation: prohibit-f 3s infinite alternate ease-in-out; }
              @keyframes frame-pulse { 0% { filter: drop-shadow(0 0 5px #10b981); stroke: #34d399; } 100% { filter: drop-shadow(0 0 15px #6ee7b7); stroke: #a7f3d0; } }
              @keyframes prohibit-f { 0% { stroke: #ef4444; filter: drop-shadow(0 0 2px #b91c1c); } 100% { stroke: #f87171; filter: drop-shadow(0 0 8px #ef4444); } }
            `}
          </style>
          <filter id="neon84">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Timeline Line */}
        <line x1="10" y1="50" x2="90" y2="50" stroke="#3f3f46" strokeWidth="1.5" />

        {/* Grayed Out Past Frame 1 */}
        <g stroke="#52525b" strokeWidth="1.5" fill="#070708" transform="translate(20, 50)">
           <rect x="-10" y="-15" width="20" height="30" rx="2" />
           <circle cx="0" cy="0" r="5" />
           {/* Red Inhibition */}
           <g strokeWidth="2" fill="none" className="gsap-prohibit-flash">
             <circle cx="0" cy="0" r="8" />
             <line x1="-6" y1="-6" x2="6" y2="6" />
           </g>
        </g>

        {/* Grayed Out Past Frame 2 */}
        <g stroke="#52525b" strokeWidth="1.5" fill="#070708" transform="translate(50, 50)">
           <rect x="-10" y="-15" width="20" height="30" rx="2" />
           <path d="M -5 -5 L 5 5 M -5 5 L 5 -5" />
           {/* Red Inhibition */}
           <g strokeWidth="2" fill="none" className="gsap-prohibit-flash" style={{ animationDelay: '0.5s' }}>
             <circle cx="0" cy="0" r="8" />
             <line x1="-6" y1="-6" x2="6" y2="6" />
           </g>
        </g>

        {/* Bright Present/Future Opportunity Frame */}
        <g stroke="#34d399" strokeWidth="1.5" fill="#070708" transform="translate(80, 50)" className="gsap-lit-frame" filter="url(#neon84)">
           <rect x="-12" y="-18" width="24" height="36" rx="2" />
           {/* Glowing Spark/Star inside */}
           <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill="#10b981" fillOpacity="0.4" />
           <circle cx="0" cy="0" r="2" fill="#a7f3d0" />
        </g>
      </svg>
    </div>
  );
}

// Slide 85: Human mind regrets (BTC missing)
export function Slide85MindPrefersRegret({ id = 85 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070101] p-4 rounded-3xl overflow-hidden border border-red-500/25 shadow-[0_0_35px_rgba(239,68,68,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-rose-500 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Cognitive Regret Dynamics // Slide 85
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-brain-wave-85 { animation: brain-pulsate 3s ease-in-out infinite alternate; }
              .gsap-tear-drop-85 { animation: tear-fall 3s ease-out infinite; }
              .gsap-broken-pulse-85 { animation: r-shiver 0.4s infinite; }
              @keyframes brain-pulsate {
                0% { stroke: #a1a1aa; opacity: 0.6; }
                100% { stroke: #fca5a5; opacity: 1; }
              }
              @keyframes tear-fall {
                0% { transform: translateY(0px); opacity: 0; }
                30% { opacity: 0.8; }
                100% { transform: translateY(50px); opacity: 0; }
              }
              @keyframes r-shiver {
                0% { opacity: 0.85; }
                50% { opacity: 1.0; }
                100% { opacity: 0.85; }
              }
            `}
          </style>

          <filter id="neon85-red">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Technical Coordinate lines */}
        <g stroke="#ef4444" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.12">
          <circle cx="100" cy="100" r="85" fill="none" />
          <line x1="100" y1="15" x2="100" y2="185" />
        </g>

        {/* 1. Human Brain Schematic at the top */}
        <g stroke="#d4d4d8" strokeWidth="1.2" fill="none" strokeLinejoin="round" transform="translate(100, 55)" className="gsap-brain-wave-85">
          {/* Outer contours representing left and right hemispheres */}
          <path d="M 0 22 C 22 22 28 8 22 -6 C 15 -20 0 -22 -6 -15 C -22 -15 -28 -6 -22 8 C -15 22 0 22 0 22 Z" fill="#3c1010" fillOpacity="0.2" />
          {/* Inner gyri and sulci curves */}
          <path d="M 0 22 Q -8 8 0 -6 Q 8 8 0 22 Z" />
          <path d="M -8 8 Q 0 0 -8 -8" />
          <path d="M 8 8 Q 0 0 8 -8" />
        </g>

        {/* Pulsing channel emitting down */}
        <line x1="100" y1="78" x2="100" y2="105" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3 3" />
        
        {/* Falling regret signal particle (Tear drop) */}
        <g className="gsap-tear-drop-85" transform="translate(100, 80)">
          <circle cx="0" cy="0" r="2.5" fill="#f87171" stroke="none" />
        </g>

        {/* 2. Symmetrical Broken Heart containing the "Missed Coin Model" */}
        <g transform="translate(100, 135)" className="gsap-broken-pulse-85" filter="url(#neon85-red)">
          {/* Symmetrical Broken Heart Frame */}
          <path d="M 0 22 C -24 8 -24 -14 -12 -20 C -6 -24 0 -18 0 -8 L -3 -1 L 3 6 L 0 22" fill="#1c0505" stroke="#dc2626" strokeWidth="1.6" />
          <path d="M 0 22 C 24 8 24 -14 12 -20 C 6 -24 0 -18 0 -8 L 3 -1 L -3 6 L 0 22" fill="none" stroke="#ef4444" strokeWidth="1.6" transform="translate(1, 0)" />

          {/* Slashed Bitcoin (The missed asset represented precisely) */}
          <g transform="translate(0, -3)">
            {/* Slashed Bitcoin Outer boundary */}
            <circle cx="0" cy="0" r="10" stroke="#fbbf24" strokeWidth="1" fill="#140808" opacity="0.6" strokeDasharray="2 2" />
            
            {/* Elegant tiny Bitcoin symbol (Centered perfectly, no transforms) */}
            <g stroke="#fef08a" strokeWidth="1" fill="none">
              <path d="M -3 -4 L 1 -4 C 3 -4 3 -1 1 -1 C 3 -1 3 2 1 2 L -3 2 M -1 -4 L -1 2" />
              <line x1="-1" y1="-5" x2="-1" y2="-4" />
              <line x1="1" y1="-5" x2="1" y2="-4" />
              <line x1="-1" y1="2" x2="-1" y2="4" />
              <line x1="1" y1="2" x2="1" y2="4" />
            </g>

            {/* Invalidation Crossbar */}
            <line x1="-9" y1="-9" x2="9" y2="9" stroke="#dc2626" strokeWidth="1.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 86: Time machine / Warp Drive
export function Slide86TimeTravelPosition({ id = 86 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#01040a] p-4 rounded-3xl overflow-hidden border border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-warp-spin { animation: w-spin 4s linear infinite; transform-origin: 50px 50px; }
              .gsap-tunnel-ring { animation: tun-in 2s linear infinite; transform-origin: 50px 50px; }
              @keyframes w-spin { 100% { transform: rotate(360deg); } }
              @keyframes tun-in { 0% { transform: scale(0.1); opacity: 0; stroke-width: 0.5; } 50% { opacity: 1; stroke-width: 1.5; } 100% { transform: scale(2.5); opacity: 0; stroke-width: 3; } }
            `}
          </style>
          <filter id="neon86">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Time Tunnel Rings */}
        <circle cx="50" cy="50" r="20" stroke="#818cf8" fill="none" className="gsap-tunnel-ring" style={{ animationDelay: '0s' }} />
        <circle cx="50" cy="50" r="20" stroke="#6366f1" fill="none" className="gsap-tunnel-ring" style={{ animationDelay: '0.6s' }} />
        <circle cx="50" cy="50" r="20" stroke="#4f46e5" fill="none" className="gsap-tunnel-ring" style={{ animationDelay: '1.2s' }} />
        <circle cx="50" cy="50" r="20" stroke="#3730a3" fill="none" className="gsap-tunnel-ring" style={{ animationDelay: '1.8s' }} />

        {/* Central Warp Drive / Gear */}
        <g stroke="#a5b4fc" strokeWidth="1.5" fill="#01040a" strokeLinejoin="round" className="gsap-warp-spin" filter="url(#neon86)">
           {/* Fractal Gear points */}
           <path d="M 50 15 L 55 25 L 65 25 L 60 35 L 70 45 L 60 50 L 70 55 L 60 65 L 65 75 L 55 75 L 50 85 L 45 75 L 35 75 L 40 65 L 30 55 L 40 50 L 30 45 L 40 35 L 35 25 L 45 25 Z" />
           <circle cx="50" cy="50" r="10" />
           <path d="M 50 40 A 10 10 0 0 1 60 50 L 50 50 Z" fill="#6366f1" opacity="0.6"/>
           <circle cx="50" cy="50" r="3" fill="#e0e7ff" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

// Slide 87: 5 Years will arrive / Growth burst
export function Slide87FiveYearsWillArrive({ id = 87 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010603] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_35px_rgba(16,185,129,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-emerald-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Horizon Projection // Slide 87
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-quantum-vortex-87 { animation: vortex-rotate 16s linear infinite; transform-origin: 100px 100px; }
              .gsap-beacon-pulse-87 { animation: pulse-beacon 2s ease-in-out infinite alternate; transform-origin: 0px 0px; }
              .gsap-satellites-spin-87 { animation: satellites-orbit 12s linear infinite; transform-origin: 100px 100px; }
              @keyframes vortex-rotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes pulse-beacon {
                0% { filter: drop-shadow(0 0 3px #10b981); transform: scale(0.95); }
                100% { filter: drop-shadow(0 0 16px #6ee7b7); transform: scale(1.05); }
              }
              @keyframes satellites-orbit {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(-360deg); }
              }
            `}
          </style>

          <filter id="neon87-emerald">
            <feGaussianBlur stdDeviation="2.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Space Alignment Blueprint Grid */}
        <g stroke="#059669" strokeWidth="0.5" strokeDasharray="2 7" opacity="0.15">
          <circle cx="100" cy="100" r="90" fill="none" />
          <circle cx="100" cy="100" r="60" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
          <line x1="100" y1="10" x2="100" y2="190" />
        </g>

        {/* 1. Portal temporal rings rotating continuous (Vortex of years) */}
        <g className="gsap-quantum-vortex-87" stroke="#10b981" fill="none">
          <circle cx="100" cy="100" r="50" strokeWidth="1.2" strokeDasharray="3 9" />
          <circle cx="100" cy="100" r="35" strokeWidth="0.8" strokeDasharray="4 6" />
          <line x1="100" y1="40" x2="100" y2="30" strokeWidth="1.5" />
          <line x1="100" y1="160" x2="100" y2="170" strokeWidth="1.5" />
          <line x1="40" y1="100" x2="30" y2="100" strokeWidth="1.5" />
          <line x1="160" y1="100" x2="170" y2="100" strokeWidth="1.5" />
        </g>

        {/* 2. Concentric Orbit nodes representing temporal milestones Year 1-4 */}
        <g className="gsap-satellites-spin-87">
          {/* Year 1 point */}
          <circle cx="100" cy="50" r="4" fill="#047857" stroke="none" />
          {/* Year 2 point */}
          <circle cx="150" cy="100" r="4" fill="#047857" stroke="none" />
          {/* Year 3 point */}
          <circle cx="100" cy="150" r="4" fill="#047857" stroke="none" />
          {/* Year 4 point */}
          <circle cx="50" cy="100" r="4" fill="#047857" stroke="none" />
        </g>

        {/* 3. Center Target: Year 5 Beacon (Massive numeral 5 inside secure core) */}
        <g transform="translate(100, 100)">
          <g className="gsap-beacon-pulse-87" filter="url(#neon87-emerald)">
            {/* High-Contrast Core Ring */}
            <circle cx="0" cy="0" r="18" fill="#011c0c" stroke="#34d399" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="13" stroke="#a7f3d0" strokeWidth="0.8" strokeDasharray="2 3" fill="none" />
            
            {/* Elegant Solid Calligraphy of '5' */}
            <path d="M 5 -8 L -4 -8 L -4 -1 C -1 -3, 5 -1, 4 4 C 3 8, -3 8, -4 4" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 88: Skyrocket trend / Rocket Ship Graph
export function Slide88PriceSkyrocketLikeCrypto({ id = 88 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070401] p-4 rounded-3xl overflow-hidden border border-orange-500/25 shadow-[0_0_35px_rgba(249,115,22,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-orange-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Hyperbolic Ascent // Slide 88
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-rocket-glide-88 { animation: rocket-coast 3s ease-in-out infinite alternate; }
              .gsap-exhaust-flame-88 { animation: flame-flutter 0.12s infinite alternate; }
              .gsap-curve-glow-88 { animation: curve-pulse 2.5s ease-in-out infinite alternate; }
              @keyframes rocket-coast {
                0% { transform: translate(-3px, 3px); }
                100% { transform: translate(5px, -5px); }
              }
              @keyframes flame-flutter {
                0% { transform: scaleY(0.85); fill: #ef4444; }
                100% { transform: scaleY(1.2); fill: #f59e0b; }
              }
              @keyframes curve-pulse {
                0% { filter: drop-shadow(0 0 3px #ea580c); opacity: 0.7; }
                100% { filter: drop-shadow(0 0 14px #f97316); opacity: 1.0; }
              }
            `}
          </style>

          <filter id="neon88-orange">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="rocketExhaustGlow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        {/* Analytical Graph Grid lines */}
        <g stroke="#f97316" strokeWidth="0.5" strokeDasharray="2 7" opacity="0.12">
          <line x1="20" y1="20" x2="20" y2="180" />
          <line x1="20" y1="180" x2="180" y2="180" />
          <line x1="20" y1="140" x2="180" y2="140" strokeDasharray="1 4" />
          <line x1="20" y1="100" x2="180" y2="100" strokeDasharray="1 4" />
          <line x1="20" y1="60" x2="180" y2="60" strokeDasharray="1 4" />
        </g>

        {/* Hyperbolic Golden Curve */}
        <path d="M 20 180 Q 80 170 110 130 T 170 30" fill="none" stroke="url(#rocketExhaustGlow)" strokeWidth="3" className="gsap-curve-glow-88" />
        
        {/* Supporting scatter coin nodes beneath curve */}
        <g fill="#ea580c" opacity="0.5">
          <circle cx="45" cy="172" r="3" />
          <circle cx="75" cy="162" r="3" />
          <circle cx="105" cy="140" r="3.5" />
          <circle cx="130" cy="105" r="3" />
        </g>

        {/* Animated Rocket Ship traversing on hyperbolic trajectory */}
        <g transform="translate(138, 55)">
          <g className="gsap-rocket-glide-88">
            {/* Rotate rocket precisely to face top-right (relative Center coordinate 0,0) */}
            <g transform="rotate(45)" filter="url(#neon88-orange)">
              {/* Main sleek metal frame of rocket */}
              <path d="M -8 12 L -8 -10 C -8 -18, 0 -26, 8 -10 L 8 12 Z" fill="#070401" stroke="#fdba74" strokeWidth="1.5" strokeLinejoin="round" />
              
              {/* Concentric glass window */}
              <circle cx="0" cy="-4" r="4" stroke="#fed7aa" strokeWidth="1" fill="#ea580c" fillOpacity="0.4" />
              
              {/* Symmetrical left/right navigation fins */}
              <path d="M -8 2 L -14 14 L -8 10" fill="#f97316" stroke="#fdba74" strokeWidth="1" />
              <path d="M 8 2 L 14 14 L 8 10" fill="#f97316" stroke="#fdba74" strokeWidth="1" />

              {/* Thruster exhaust chamber and fire */}
              <path d="M -4 12 L 0 24 L 4 12 Z" stroke="#ef4444" strokeWidth="1" fill="url(#rocketExhaustGlow)" className="gsap-exhaust-flame-88" style={{ transformOrigin: '0px 12px' }} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 89: Still a chance / Shopping blocks
export function Slide89ChanceByShopping({ id = 89 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#050107] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/25 shadow-[0_0_35px_rgba(217,70,239,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-fuchsia-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Habitation Converter // Slide 89
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-shopping-rocker-89 { animation: rock-bag 3.5s ease-in-out infinite alternate; transform-origin: 0px -25px; }
              .gsap-quantum-beam-89 { animation: scan-line 2s ease-in-out infinite alternate; }
              .gsap-generator-emit-89 { animation: emit-pulse-89 2.5s ease-in-out infinite; }
              @keyframes rock-bag {
                0% { transform: rotate(-6deg); filter: drop-shadow(0 0 2px #d946ef); }
                100% { transform: rotate(6deg); filter: drop-shadow(0 0 12px #f0abfc); }
              }
              @keyframes scan-line {
                0% { stroke-dashoffset: 24; stroke: #d946ef; }
                100% { stroke-dashoffset: 0; stroke: #fbcfe8; }
              }
              @keyframes emit-pulse-89 {
                0% { transform: scale(0.6) translateY(12px); opacity: 0; }
                50% { opacity: 1; }
                100% { transform: scale(1.1) translateY(-24px); opacity: 0; }
              }
            `}
          </style>

          <filter id="neon89-fuchsia">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="purpleScannerCode" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#d946ef" />
          </linearGradient>
        </defs>

        {/* Tech Blueprint Grid lines */}
        <g stroke="#d946ef" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.15">
          <circle cx="100" cy="100" r="85" fill="none" />
          <line x1="100" y1="15" x2="100" y2="185" />
          <line x1="15" y1="100" x2="185" y2="100" />
        </g>

        {/* 1. Left Platform: User daily shopping bag (emits protocol transactions) */}
        <g transform="translate(65, 100)">
          <g className="gsap-shopping-rocker-89 font-bold" style={{ transformOrigin: '0px -25px' }}>
            {/* Symmetrical premium shopping basket */}
            <path d="M -20 -10 L 20 -10 L 15 25 L -15 25 Z" fill="#2d1035" fillOpacity="0.4" stroke="#d946ef" strokeWidth="1.4" strokeLinejoin="round" />
            {/* Elegant metallic double handle */}
            <path d="M -10 -10 C -10 -24, 10 -24, 10 -10" fill="none" stroke="#e879f9" strokeWidth="1.6" />
            {/* Micro chip pattern on bag face */}
            <circle cx="0" cy="8" r="3" fill="#f0abfc" stroke="none" />
          </g>
        </g>

        {/* Quantum conversion bridge with animated laser dash */}
        <path d="M 95 100 L 115 100" stroke="url(#purpleScannerCode)" strokeWidth="2.2" strokeDasharray="3 3" className="gsap-quantum-beam-89" />

        {/* 2. Right Platform: Active Blockchain block generating value */}
        <g transform="translate(135, 100)">
          {/* Main crystalline data block */}
          <g stroke="#e879f9" strokeWidth="1.4" fill="#050107">
            <polygon points="0,-22 20,-10 20,14 0,26 -20,14 -20,-10" />
            <polyline points="-20,-10 0,2 20,-10" opacity="0.7" />
            <line x1="0" y1="2" x2="0" y2="26" opacity="0.7" />
            <circle cx="0" cy="-6" r="3" fill="#fbcfe8" stroke="none" />
          </g>
        </g>

        {/* 3. Value Output: Golden Sovereign coins emerging upwards in beam */}
        <g transform="translate(135, 60)" className="gsap-generator-emit-89" filter="url(#neon89-fuchsia)">
          <circle cx="0" cy="0" r="10" fill="#1d0421" stroke="#fdf4ff" strokeWidth="1.5" />
          <path d="M -4 3 L 0 -3 L 4 3" stroke="#fdf4ff" strokeWidth="1.8" fill="none" />
        </g>
      </svg>
    </div>
  );
}

// Slide 90: Build a good backing / Contact introducer
export function Slide90ContactIntroducer({ id = 90 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010608] p-4 rounded-3xl overflow-hidden border border-cyan-500/25 shadow-[0_0_35px_rgba(6,182,212,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-cyan-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Ecosystem Gateway // Slide 90
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-gate-pulse-90 { animation: gate-glow-90 3s ease-in-out infinite alternate; transform-origin: 0px 0px; }
              .gsap-link-wave-90 { animation: connection-wave-90 1.6s linear infinite; }
              .gsap-globe-rot-90 { animation: spin-globe-90 20s linear infinite; transform-origin: 100px 100px; }
              @keyframes gate-glow-90 {
                0% { filter: drop-shadow(0 0 3px #0891b2); transform: scale(1); }
                100% { filter: drop-shadow(0 0 16px #22d3ee); transform: scale(1.02); }
              }
              @keyframes connection-wave-90 {
                100% { stroke-dashoffset: -16; }
              }
              @keyframes spin-globe-90 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>

          <filter id="neon90-cyan">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="cyanConduitGradient" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* Global connection coordinates */}
        <g stroke="#0891b2" strokeWidth="0.5" strokeDasharray="3 7" opacity="0.15">
          <circle cx="100" cy="100" r="90" fill="none" />
          <circle cx="100" cy="100" r="45" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
          <line x1="100" y1="10" x2="100" y2="190" />
        </g>

        {/* Rotating Network Globe rings (Connected secure future) */}
        <g className="gsap-globe-rot-90" stroke="#0ea5e9" strokeWidth="0.8" fill="none" opacity="0.5">
          <circle cx="100" cy="100" r="70" />
          <ellipse cx="100" cy="100" rx="30" ry="70" strokeDasharray="3 3" />
          <ellipse cx="100" cy="100" rx="70" ry="30" strokeDasharray="3 3" />
        </g>

        {/* Symmetrical handshake linkage pipeline details */}
        <path d="M 62 100 Q 100 85 138 100" fill="none" stroke="#042630" strokeWidth="3" />
        <path d="M 62 100 Q 100 85 138 100" fill="none" stroke="url(#cyanConduitGradient)" strokeWidth="3.2" strokeDasharray="6 10" className="gsap-link-wave-90" filter="url(#neon90-cyan)" />

        {/* 1. Left Participant User Terminal */}
        <g stroke="#22d3ee" strokeWidth="1.2" fill="#010608" transform="translate(55, 100)">
          <circle cx="0" cy="0" r="14" />
          <circle cx="0" cy="0" r="9" strokeDasharray="2 3" opacity="0.6" />
          {/* Minimal Human silhouette */}
          <circle cx="0" cy="-3" r="3" fill="#22d3ee" stroke="none" />
          <path d="M -6 7 C -6 3, 6 3, 6 7 Z" fill="#22d3ee" stroke="none" />
        </g>

        {/* 2. Right Participant Introducer Gateway Terminal */}
        <g stroke="#22d3ee" strokeWidth="1.2" fill="#010608" transform="translate(145, 100)">
          <circle cx="0" cy="0" r="14" />
          <circle cx="0" cy="0" r="9" strokeDasharray="2 3" opacity="0.6" />
          {/* Minimal Human silhouette */}
          <circle cx="0" cy="-3" r="3" fill="#22d3ee" stroke="none" />
          <path d="M -6 7 C -6 3, 6 3, 6 7 Z" fill="#22d3ee" stroke="none" />
        </g>

        {/* 3. Central Convergence: Handshake nodes locking in ecosystem */}
        <g transform="translate(100, 92)">
          <g className="gsap-gate-pulse-90" filter="url(#neon90-cyan)" style={{ transformOrigin: '0px 0px' }}>
            <rect x="-10" y="-8" width="20" height="16" rx="3" fill="#010e14" stroke="#22d3ee" strokeWidth="1.4" />
            {/* Elegant handshake intersection line */}
            <path d="M -4 2 L 0 -2 L 4 2 M -2 -2 L 2 2" stroke="#67e8f9" strokeWidth="1.2" fill="none" />
          </g>
        </g>
      </svg>
    </div>
  );
}
