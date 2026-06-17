import React, { useRef } from 'react';

// Slide 52: You mine 0.002 units of ARC / Two-thousandths
export function Slide52MiningYield({ id = 52 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#05030a] p-4 rounded-3xl overflow-hidden border border-purple-500/25 shadow-[0_0_35px_rgba(168,85,247,0.18)] animate-fade-in font-sans">
      <div className="absolute top-4 right-4 text-purple-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Yield Analytics // Slide 52
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
             {`
               .gsap-chip-glow-52 { animation: chip-pulse-52 3s ease-in-out infinite alternate; }
               .gsap-packet-flow-52 { animation: packet-dash-52 2s linear infinite; }
               .gsap-phone-bounce-52 { animation: phone-float-52 3.5s ease-in-out infinite alternate; }
               @keyframes chip-pulse-52 {
                 0% { filter: drop-shadow(0 0 4px #a855f7); opacity: 0.7; }
                 100% { filter: drop-shadow(0 0 16px #c084fc); opacity: 1; }
               }
               @keyframes packet-dash-52 { to { stroke-dashoffset: -20; } }
               @keyframes phone-float-52 {
                 0% { transform: translateY(3px); }
                 100% { transform: translateY(-5px); }
               }
             `}
          </style>
          <filter id="neon52-purple">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Global HUD blueprint circular lattice */}
        <g stroke="#a855f7" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.12">
          <circle cx="100" cy="100" r="90" fill="none" />
          <circle cx="100" cy="100" r="45" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
        </g>

        {/* 1. LEFT STATION: High-Performance Mining Chip Core */}
        <g transform="translate(45, 100)">
          <g className="gsap-chip-glow-52">
            <rect x="-24" y="-24" width="48" height="48" rx="6" fill="#0c071d" stroke="#c084fc" strokeWidth="1.8" />
            <rect x="-18" y="-18" width="36" height="36" rx="3" fill="none" stroke="#a855f7" strokeWidth="0.8" strokeDasharray="2 3" />
            
            {/* CPU Core lines */}
            <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#1e1b4b" stroke="#f472b6" strokeWidth="1.5" />
            <line x1="-16" y1="0" x2="-8" y2="0" stroke="#c084fc" strokeWidth="1.5" />
            <line x1="8" y1="0" x2="16" y2="0" stroke="#c084fc" strokeWidth="1.5" />
            <line x1="0" y1="-16" x2="0" y2="-8" stroke="#c084fc" strokeWidth="1.5" />
            <line x1="0" y1="8" x2="0" y2="16" stroke="#c084fc" strokeWidth="1.5" />
          </g>
        </g>

        {/* 2. TRANSMISSION STREAM: Laser-converted data packets */}
        <g fill="none">
          <path d="M 69 100 L 135 100" stroke="#a855f7" strokeWidth="2.5" opacity="0.3" />
          <path d="M 69 100 L 135 100" stroke="#d946ef" strokeWidth="3" strokeDasharray="6 8" className="gsap-packet-flow-52" />
        </g>

        {/* 3. RIGHT STATION: The Active smartphone with 0.002 ARC yield indicator */}
        <g transform="translate(150, 100)">
          <g className="gsap-phone-bounce-52" style={{ transformOrigin: '0px 0px' }}>
            <rect x="-18" y="-32" width="36" height="64" rx="5" fill="#040108" stroke="#cbd5e1" strokeWidth="1.4" />
            <rect x="-15" y="-28" width="30" height="56" rx="3.5" fill="none" stroke="#2e1065" strokeWidth="1" />
            
            {/* Smartphone speaker and home line */}
            <line x1="-5" y1="-30" x2="5" y2="-30" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
            <line x1="-8" y1="25" x2="8" y2="25" stroke="#475569" strokeWidth="1" strokeLinecap="round" />
            
            {/* Dynamic 0.002 hologram popping out */}
            <g filter="url(#neon52-purple)">
              <rect x="-24" y="-12" width="48" height="24" rx="3" fill="#120624" stroke="#c084fc" strokeWidth="1.5" />
              <text x="0" y="3" fill="#f472b6" fontSize="7.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">0.002</text>
              <text x="0" y="9" fill="#a855f7" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">UNIT ARC</text>
            </g>
          </g>
        </g>

        {/* Captions and localized references */}
        <text x="45" y="148" fill="#e9d5ff" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">پردازش تراکنش در ثانیه</text>
        <text x="150" y="148" fill="#f472b6" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">دریافت جزء به جزء سهم</text>
      </svg>
    </div>
  );
}

// Slide 53: Today's value: 200 USD
export function Slide53Value200USD({ id = 53 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030906] p-4 rounded-3xl overflow-hidden border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-chart-draw { animation: dash-draw 2s ease-out forwards; stroke-dasharray: 100; stroke-dashoffset: 100; }
              .gsap-val-glow { animation: val-pulse 2.5s ease-in-out infinite alternate; }
              @keyframes dash-draw { to { stroke-dashoffset: 0; } }
              @keyframes val-pulse { 0% { filter: drop-shadow(0 0 2px #10b981); stroke: #34d399; } 100% { filter: drop-shadow(0 0 12px #6ee7b7); stroke: #a7f3d0; } }
            `}
          </style>
          <filter id="neon53">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Left: Price Chart with upward trend */}
        <g stroke="#059669" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(15, 30)">
           <line x1="0" y1="0" x2="0" y2="40" />
           <line x1="0" y1="40" x2="35" y2="40" />
           <polyline points="0,40 10,30 20,35 30,10 35,5" stroke="#34d399" strokeWidth="2" className="gsap-chart-draw" />
           <circle cx="35" cy="5" r="2" fill="#10b981" />
        </g>

        {/* Right: Numbers & Equation */}
        <g stroke="#34d399" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(55, 30)" className="gsap-val-glow" filter="url(#neon53)">
           {/* "0.002" */}
           <rect x="0" y="0" width="3" height="6" rx="1" />
           <circle cx="4.5" cy="5.5" r="0.5" strokeWidth="1" />
           <rect x="6" y="0" width="3" height="6" rx="1" />
           <rect x="11" y="0" width="3" height="6" rx="1" />
           <path d="M 16 2 C 16 0 19 0 19 2 C 19 4 16 5 16 6 L 19 6" />

           {/* "ARC" */}
           <path d="M 22 6 L 24 0 L 26 6 M 22.5 4 L 25.5 4" />
           <path d="M 28 6 L 28 0 C 30 0 30 3 28 3 M 28 3 L 30 6" />
           <path d="M 34 0 L 32 0 C 31 0 31 6 32 6 L 34 6" />

           {/* "=" sign */}
           <line x1="12" y1="16" x2="22" y2="16" strokeWidth="2" stroke="#6ee7b7" />
           <line x1="12" y1="20" x2="22" y2="20" strokeWidth="2" stroke="#6ee7b7" />

           {/* "200" */}
           <path d="M 0 32 C 0 30 3 30 3 32 C 3 34 0 35 0 36 L 3 36" />
           <rect x="5" y="30" width="3" height="6" rx="1" />
           <rect x="10" y="30" width="3" height="6" rx="1" />

           {/* "USD" */}
           <path d="M 15 30 L 15 34 C 15 36 18 36 18 34 L 18 30" />
           <path d="M 22 30 L 20 30 C 19 30 19 33 21 33 C 23 33 23 36 22 36 L 20 36" />
           <path d="M 24 30 L 25 30 C 27 30 27 36 25 36 L 24 36 Z" />
        </g>
      </svg>
    </div>
  );
}

// Slide 54: This is not a discount / This is a share
export function Slide54NotDiscount({ id = 54 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0f0902] p-4 rounded-3xl overflow-hidden border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-red-cross { animation: r-flash 2.5s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate; }
              .gsap-gold-glow { animation: g-pulse 3s ease-in-out infinite alternate; }
              @keyframes r-flash { 0% { filter: drop-shadow(0 0 4px #ef4444); stroke: #ef4444; } 100% { filter: drop-shadow(0 0 15px #f87171); stroke: #fca5a5; } }
              @keyframes g-pulse { 0% { filter: drop-shadow(0 0 4px #f59e0b); stroke: #fbbf24; } 100% { filter: drop-shadow(0 0 16px #fde68a); stroke: #fef08a; } }
            `}
          </style>
          <filter id="neon54">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Left: Discount Tag icon */}
        <g stroke="#64748b" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(15, 35)" opacity="0.5">
           <path d="M 0 10 L 10 0 L 30 20 L 20 30 Z" />
           <circle cx="9" cy="9" r="2" />
           {/* Percentage sign */}
           <line x1="12" y1="20" x2="20" y2="12" />
           <circle cx="14" cy="14" r="1.5" />
           <circle cx="18" cy="18" r="1.5" />
        </g>
        {/* Prohibited */}
        <g strokeWidth="2.5" fill="none" className="gsap-red-cross" transform="translate(15, 35)">
           <circle cx="15" cy="15" r="15" />
           <line x1="4.4" y1="4.4" x2="25.6" y2="25.6" />
        </g>

        {/* Divider */}
        <line x1="50" y1="20" x2="50" y2="80" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />

        {/* Right: Certificate/Share holding */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#0f0902" strokeLinejoin="round" transform="translate(55, 30)" className="gsap-gold-glow" filter="url(#neon54)">
           <rect x="0" y="0" width="30" height="40" rx="2" />
           <line x1="5" y1="8" x2="25" y2="8" />
           <line x1="5" y1="14" x2="20" y2="14" />
           <line x1="5" y1="20" x2="25" y2="20" />
           <circle cx="20" cy="30" r="5" fill="#fcd34d" fillOpacity="0.2" stroke="#fbbf24" strokeWidth="2" />
           {/* Ribbon */}
           <path d="M 18 34 L 16 40 L 20 38 L 24 40 L 22 34" fill="none" />
           <circle cx="20" cy="30" r="2" fill="#fbbf24" />
        </g>
      </svg>
    </div>
  );
}

// Slide 55: Whoever buys more / Share value higher
export function Slide55BuyMoreShareMore({ id = 55 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070b13] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-cart-glow { animation: c-pulse 3s ease-in-out infinite alternate; }
              .gsap-arc-massive { animation: a-massive 3s ease-in-out infinite alternate; }
              @keyframes c-pulse { 0% { filter: drop-shadow(0 0 2px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 10px #93c5fd); stroke: #bfdbfe; } }
              @keyframes a-massive { 0% { filter: drop-shadow(0 0 5px #d97706); } 100% { filter: drop-shadow(0 0 20px #fcd34d); } }
            `}
          </style>
          <filter id="neon55">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Small Cart + Bar */}
        <g stroke="#3b82f6" strokeWidth="1" fill="none" strokeLinejoin="round" transform="translate(15, 60)" opacity="0.6">
           <path d="M 0 0 L 2 0 L 4 6 L 10 6 L 11 2 L 3 2" />
           <circle cx="5" cy="8" r="1" />
           <circle cx="9" cy="8" r="1" />
        </g>
        <rect x="28" y="55" width="6" height="15" fill="#1d4ed8" stroke="#3b82f6" strokeWidth="1" rx="1" />

        {/* Large Cart + Bar */}
        <g stroke="#60a5fa" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(40, 50)" className="gsap-cart-glow">
           <path d="M 0 0 L 3 0 L 6 12 L 18 12 L 20 3 L 4 3" />
           <circle cx="7" cy="16" r="2" />
           <circle cx="16" cy="16" r="2" />
           <rect x="7" y="5" width="4" height="4" fill="#60a5fa" />
           <rect x="12" y="5" width="4" height="4" fill="#60a5fa" />
           <rect x="7" y="10" width="9" height="2" fill="#60a5fa" />
        </g>
        <rect x="65" y="35" width="8" height="35" fill="#3b82f6" stroke="#93c5fd" strokeWidth="1.5" rx="1" className="gsap-cart-glow" />

        {/* Arrow Up from Chart to ARC */}
        <path d="M 69 30 L 69 15 L 75 15" stroke="#93c5fd" strokeWidth="1.5" fill="none" strokeDasharray="3 3"/>
        <polyline points="72,12 75,15 72,18" stroke="#93c5fd" strokeWidth="1.5" fill="none" />

        {/* ARC Token */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#070b13" strokeLinejoin="round" transform="translate(85, 15)" className="gsap-arc-massive" filter="url(#neon55)">
           <circle cx="0" cy="0" r="10" />
           <circle cx="0" cy="0" r="7" strokeDasharray="2 2" opacity="0.6"/>
           <path d="M -3 4 L 0 -3 L 3 4" stroke="#fbbf24"/>
           <line x1="-1" y1="1" x2="1" y2="1" stroke="#fbbf24"/>
        </g>
      </svg>
    </div>
  );
}

// Slide 56: Early 2021 / 1 unit of ARC
export function Slide56Early2021({ id = 56 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070904] p-4 rounded-3xl overflow-hidden border border-lime-500/20 shadow-[0_0_30px_rgba(132,204,22,0.15)]">
      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-convert-arrow-upper { animation: conv-flow-up 2s linear infinite; }
              .gsap-convert-arrow-lower { animation: conv-flow-down 2s linear infinite; }
              .gsap-glow-arc-56 { animation: g-arc-56 3s ease-in-out infinite alternate; transform-origin: 160px 100px; }
              @keyframes conv-flow-up { 0% { stroke-dashoffset: 20; opacity: 0.5; } 100% { stroke-dashoffset: 0; opacity: 1; } }
              @keyframes conv-flow-down { 0% { stroke-dashoffset: 20; opacity: 0.5; } 100% { stroke-dashoffset: 0; opacity: 1; } }
              @keyframes g-arc-56 { 0% { filter: drop-shadow(0 0 4px #f59e0b); stroke: #fbbf24; transform: scale(1); } 100% { filter: drop-shadow(0 0 16px #fde68a); stroke: #fef08a; transform: scale(1.08); } }
            `}
          </style>
          <filter id="neon56">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Calendar 2021 centered at 45, 65 */}
        <g stroke="#65a30d" strokeWidth="1.5" fill="#070904" strokeLinejoin="round">
          <rect x="25" y="45" width="40" height="40" rx="4" />
          <line x1="25" y1="55" x2="65" y2="55" stroke="#a3e635"/>
          <line x1="33" y1="39" x2="33" y2="49" strokeWidth="2.5" stroke="#a3e635" strokeLinecap="round" />
          <line x1="57" y1="39" x2="57" y2="49" strokeWidth="2.5" stroke="#a3e635" strokeLinecap="round" />
          {/* 2021 numeral path */}
          <path d="M 33 65 L 39 65 L 39 69 L 33 71 L 33 75 L 39 75" stroke="#bef264" /> {/* 2 */}
          <rect x="42" y="65" width="5" height="10" rx="1.5" stroke="#bef264" /> {/* 0 */}
          <path d="M 50 65 L 56 65 L 56 69 L 50 71 L 50 75 L 56 75" stroke="#bef264" /> {/* 2 */}
          <line x1="60" y1="65" x2="60" y2="75" stroke="#bef264" /> {/* 1 */}
          <line x1="58" y1="67" x2="60" y2="65" stroke="#bef264" /> {/* 1 serif */}
        </g>

        {/* Shopping Cart loaded with $1k centered at 45, 135 */}
        <g stroke="#bef264" strokeWidth="1.5" fill="none" strokeLinejoin="round">
          <path d="M 23 115 L 27 115 L 31 137 L 61 137 L 65 119 L 29 119" stroke="#a3e635" />
          <circle cx="36" cy="144" r="3.5" stroke="#bef264" />
          <circle cx="52" cy="144" r="3.5" stroke="#bef264" />
          
          {/* Symbol $ 1 k inside cart basket */}
          <g stroke="#d9f99d" strokeWidth="1.2">
            {/* $ */}
            <path d="M 39 123 C 37 123 37 125 39 126 C 41 127 41 129 39 129" />
            <line x1="39" y1="121" x2="39" y2="131" />
            {/* 1 */}
            <line x1="44" y1="123" x2="44" y2="129" />
            {/* k */}
            <line x1="49" y1="123" x2="49" y2="129" />
            <line x1="53" y1="123" x2="49" y2="126" />
            <line x1="49" y1="126" x2="53" y2="129" />
          </g>
        </g>

        {/* Converging connecting lines and arrows */}
        <g stroke="#bef264" strokeWidth="1.5" fill="none">
          {/* Upper line */}
          <path d="M 70 65 Q 95 85 115 100" strokeDasharray="3 4" className="gsap-convert-arrow-upper" />
          {/* Lower line */}
          <path d="M 70 135 Q 95 115 115 100" strokeDasharray="3 4" className="gsap-convert-arrow-lower" />
          
          {/* Arrow Head */}
          <path d="M 115 100 L 130 100" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" />
          <polyline points="124,94 130,100 124,106" stroke="#fcd34d" strokeWidth="2" />
        </g>

        {/* Big ARC Token centered on the right 160, 100 */}
        <g stroke="#f59e0b" strokeWidth="2" fill="#070904" strokeLinejoin="round" className="gsap-glow-arc-56" filter="url(#neon56)">
          <circle cx="160" cy="100" r="18" />
          <circle cx="160" cy="100" r="13" strokeDasharray="3 3" opacity="0.6"/>
          <path d="M 153 106 L 160 93 L 167 106" stroke="#fde68a" strokeWidth="2.5" />
          <line x1="155" y1="101" x2="165" y2="101" stroke="#fde68a" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

// Slide 57: Back then $200 / Scale
export function Slide57BackThen200({ id = 57 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07050a] p-4 rounded-3xl overflow-hidden border border-slate-500/20 shadow-[0_0_35px_rgba(148,163,184,0.18)]">
      {/* Absolute Header Overlay */}
      <div className="absolute top-4 right-4 text-slate-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Treasury Scale // 2021
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-hologram-pulse { animation: holo-pulse 4s ease-in-out infinite alternate; }
              .gsap-beam-piston { animation: beam-piston 3s ease-in-out infinite alternate; }
              .gsap-coin-rotate-57 { animation: coin-rot-57 3s ease-in-out infinite alternate; transform-origin: 145px 124px; }
              @keyframes holo-pulse {
                0% { filter: drop-shadow(0 0 2px rgba(100, 116, 139, 0.4)); opacity: 0.7; }
                100% { filter: drop-shadow(0 0 8px rgba(148, 163, 184, 0.9)); opacity: 1; }
              }
              @keyframes beam-piston {
                0% { transform: rotate(-8deg); }
                100% { transform: rotate(-2deg); }
              }
              @keyframes coin-rot-57 {
                0% { filter: drop-shadow(0 0 4px #fbbf24); transform: scale(1.0); }
                100% { filter: drop-shadow(0 0 15px #fde68a); transform: scale(1.06); }
              }
            `}
          </style>
          
          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#475569" stopOpacity="1" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
          </linearGradient>

          <filter id="neon57-top">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Technical Coordinate Grid Background */}
        <g stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.15">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="100" y1="10" x2="100" y2="190" />
          <line x1="10" y1="100" x2="190" y2="100" />
        </g>

        {/* Central Stand (Holographic Base) */}
        <g stroke="#64748b" strokeWidth="1.5" fill="none" strokeLinejoin="round" className="gsap-hologram-pulse">
          {/* Base Platforms */}
          <path d="M 80 175 L 120 175 L 115 168 L 85 168 Z" fill="#0c0b10" />
          <rect x="94" y="145" width="12" height="23" strokeWidth="1" />
          {/* Central Pillar Column */}
          <line x1="100" y1="145" x2="100" y2="85" strokeWidth="2.5" />
          <circle cx="100" cy="85" r="5" fill="#334155" />
        </g>

        {/* The Balance Arm (Slightly tilted, rotating via keyframe around center 100, 85) */}
        <g className="gsap-beam-piston" style={{ transformOrigin: '100px 85px' }}>
          {/* Main Tilted Beam */}
          <line x1="45" y1="85" x2="155" y2="85" stroke="url(#beamGrad)" strokeWidth="3" strokeLinecap="round" />
          
          {/* Central Indicator Dial */}
          <path d="M 100 85 L 100 60" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 1" />
          <circle cx="100" cy="60" r="1.5" fill="#ef4444" />

          {/* Left String and Platter ($200 Backing Platform) */}
          <line x1="55" y1="85" x2="55" y2="135" stroke="#475569" strokeWidth="1" />
          <line x1="55" y1="135" x2="35" y2="150" stroke="#475569" strokeWidth="1.2" />
          <line x1="55" y1="135" x2="75" y2="150" stroke="#475569" strokeWidth="1.2" />
          <path d="M 30 150 Q 55 155 80 150" stroke="#ef4444" strokeWidth="1.8" fill="none" opacity="0.9" />

          {/* Left Weight: Small glowing treasury pack representing $200 assets */}
          <g transform="translate(43, 134)" stroke="#ef4444" strokeWidth="1.2" fill="#110707" filter="url(#neon57-top)">
            <rect x="0" y="0" width="24" height="13" rx="2.5" />
            <line x1="0" y1="4.5" x2="24" y2="4.5" strokeOpacity="0.6" />
            <text x="12" y="10.5" fill="#fca5a5" fontSize="6.5" textAnchor="middle" fontWeight="bold" stroke="none" style={{ fontFamily: 'monospace' }}>$200</text>
          </g>

          {/* Right String and Platter (Dynamic ARC Platform) */}
          <line x1="145" y1="85" x2="145" y2="135" stroke="#475569" strokeWidth="1" />
          <line x1="145" y1="135" x2="125" y2="150" stroke="#475569" strokeWidth="1.2" />
          <line x1="145" y1="135" x2="165" y2="150" stroke="#475569" strokeWidth="1.2" />
          <path d="M 120 150 Q 145 155 170 150" stroke="#10b981" strokeWidth="1.8" fill="none" opacity="0.9" />
        </g>

        {/* Right Weight: Holographic Golden ARC Token (Floating dynamically with zoom-pulse) */}
        <g className="gsap-coin-rotate-57" filter="url(#neon57-top)">
          <circle cx="145" cy="124" r="14" fill="#041208" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="145" cy="124" r="10" fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="2 2" />
          {/* Logo element inside coin */}
          <path d="M 139 129 L 145 117 L 151 129" stroke="#fbbf24" strokeWidth="2" strokeLinejoin="round" fill="none" />
          <line x1="141" y1="124" x2="149" y2="124" stroke="#fbbf24" strokeWidth="1.2" />
        </g>

        {/* Overlay Labels for pristine localization */}
        <foreignObject x="20" y="162" width="70" height="28">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.5px] font-bold text-red-400 font-sans tracking-wide">پشتیبان اولیه</span>
            <span className="text-[6.2px] text-slate-400 font-mono mt-0.5">2021 Vault Value</span>
          </div>
        </foreignObject>

        <foreignObject x="110" y="162" width="70" height="28">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.5px] font-bold text-emerald-400 font-sans tracking-wide">ارزش پایه توکن</span>
            <span className="text-[6.2px] text-slate-400 font-mono mt-0.5">ARC Fundamental</span>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 58: Today the treasury is bigger
export function Slide58TreasuryBigger({ id = 58 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07130a] p-4 rounded-3xl overflow-hidden border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-mega-glow-58 { animation: mega-58 3.5s ease-in-out infinite alternate; transform-origin: 100px 45px; }
              .gsap-up-flow-58 { animation: up-flow-58 2s linear infinite; }
              @keyframes mega-58 { 0% { filter: drop-shadow(0 0 4px #10b981); stroke: #34d399; transform: scale(1); } 100% { filter: drop-shadow(0 0 20px #6ee7b7); stroke: #a7f3d0; transform: scale(1.08); } }
              @keyframes up-flow-58 { from { stroke-dashoffset: 20; opacity: 0.5; } to { stroke-dashoffset: 0; opacity: 1; } }
            `}
          </style>
          <filter id="neon58">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Large Treasury Vault centered at 100, 135 */}
        <g stroke="#10b981" strokeWidth="1.5" fill="#07130a" strokeLinejoin="round">
          <rect x="70" y="110" width="60" height="45" rx="5" />
          <circle cx="100" cy="132" r="12" strokeWidth="2" stroke="#34d399" />
          <circle cx="100" cy="132" r="4" fill="#6ee7b7" stroke="none" />
          {/* Lock pins */}
          <line x1="82" y1="132" x2="88" y2="132" />
          <line x1="112" y1="132" x2="118" y2="132" />
          <line x1="100" y1="114" x2="100" y2="120" />
          <line x1="100" y1="144" x2="100" y2="150" />
        </g>

        {/* Upward Growth Lines flowing from vault to token */}
        <g stroke="#34d399" strokeWidth="1.5" fill="none" strokeDasharray="4 4" className="gsap-up-flow-58">
          <path d="M 75 110 Q 75 80 90 65" />
          <path d="M 125 110 Q 125 80 110 65" />
          <line x1="100" y1="110" x2="100" y2="70" />
        </g>

        {/* Massive ARC Token centered at 100, 45 */}
        <g stroke="#f59e0b" strokeWidth="2.2" fill="#07130a" strokeLinejoin="round" className="gsap-mega-glow-58" filter="url(#neon58)">
          <circle cx="100" cy="45" r="20" />
          <circle cx="100" cy="45" r="14" strokeDasharray="3 3" opacity="0.6"/>
          <path d="M 92 52 L 100 37 L 108 52" stroke="#fcd34d" strokeWidth="2.5" />
          <line x1="94" y1="46" x2="106" y2="46" stroke="#fcd34d" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

// Slide 59: Just like Bitcoin / First days vs today
export function Slide59LikeBitcoin({ id = 59 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0f0a02] p-4 rounded-3xl overflow-hidden border border-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-draw-btc { animation: drw 3s ease-in-out forwards; stroke-dasharray: 150; stroke-dashoffset: 150; }
              .gsap-btc-glow { animation: btc-p 2.5s ease-in-out infinite alternate; }
              @keyframes drw { to { stroke-dashoffset: 0; } }
              @keyframes btc-p { 0% { filter: drop-shadow(0 0 4px #f97316); } 100% { filter: drop-shadow(0 0 15px #fdba74); } }
            `}
          </style>
          <filter id="neon59">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Chart Background */}
        <g stroke="#334155" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.5">
           <line x1="10" y1="80" x2="90" y2="80" strokeDasharray="none" strokeWidth="1.5"/>
           <line x1="10" y1="80" x2="10" y2="20" strokeDasharray="none" strokeWidth="1.5"/>
        </g>

        {/* Curve */}
        <path d="M 15 75 Q 50 75 80 20" stroke="#f97316" strokeWidth="2" fill="none" className="gsap-draw-btc" strokeLinecap="round" />

        {/* Bitcoin icon at start */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#0f0a02" strokeLinejoin="round" transform="translate(15, 75)" opacity="0.7">
           <circle cx="0" cy="0" r="5" />
           <path d="M -2 -2 L 1 -2 C 3 -2 3 0 1 0 C 3 0 3 2 1 2 L -2 2 Z" />
           <line x1="-1" y1="-3" x2="-1" y2="3" />
           <line x1="0" y1="-3" x2="0" y2="3" />
        </g>

        {/* Large ARC icon at end */}
        <g stroke="#fbbf24" strokeWidth="1.5" fill="#0f0a02" strokeLinejoin="round" transform="translate(80, 20)" className="gsap-btc-glow" filter="url(#neon59)">
           <circle cx="0" cy="0" r="10" />
           <circle cx="0" cy="0" r="7" strokeDasharray="2 2" opacity="0.6"/>
           <path d="M -3 4 L 0 -3 L 3 4" stroke="#fde68a"/>
           <line x1="-1" y1="1" x2="1" y2="1" stroke="#fde68a"/>
        </g>
      </svg>
    </div>
  );
}

// Slide 60: $1000 in 2021 -> $100,000 Today
export function Slide60GrowthTo100k({ id = 60 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070401] p-4 rounded-3xl overflow-hidden border border-yellow-500/20 shadow-[0_0_35px_rgba(234,179,8,0.18)] animate-fade-in">
      {/* Absolute Header Overlay */}
      <div className="absolute top-4 right-4 text-amber-500/80 font-mono text-[9px] select-none uppercase tracking-widest z-20">
        Exponential Growth // 100X Scale
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-rotator-60 { animation: code-spin 10s linear infinite; transform-origin: 145px 105px; }
              .gsap-gold-flow-60 { animation: g-flow-60 2.5s linear infinite; }
              .gsap-hologram-glow-60 { animation: holo-glow-60 3s ease-in-out infinite alternate; }
              .gsap-vault-lever-60 { animation: lever-rot-60 4s ease-in-out infinite alternate; transform-origin: 55px 105px; }
              @keyframes code-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              @keyframes g-flow-60 { 100% { stroke-dashoffset: -24; } }
              @keyframes holo-glow-60 {
                0% { opacity: 0.8; filter: drop-shadow(0 0 4px #eab308); }
                100% { opacity: 1.0; filter: drop-shadow(0 0 16px #fef08a); }
              }
              @keyframes lever-rot-60 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(45deg); }
              }
            `}
          </style>

          <filter id="neon60">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="gradient60-conduit" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
        </defs>

        {/* Space Grid Background */}
        <g stroke="#ffffff" strokeWidth="0.5" strokeDasharray="3 7" opacity="0.1">
          <circle cx="100" cy="100" r="85" fill="none" />
          <line x1="15" y1="100" x2="185" y2="100" />
          <line x1="100" y1="15" x2="100" y2="185" />
        </g>

        {/* 1. Conduit Pipeline (The Growth Multiplier Path) */}
        <path d="M 55 105 Q 100 65 145 105" fill="none" stroke="#78350f" strokeWidth="3" opacity="0.4" />
        <path d="M 55 105 Q 100 65 145 105" fill="none" stroke="url(#gradient60-conduit)" strokeWidth="3.2" strokeDasharray="8 12" className="gsap-gold-flow-60" filter="url(#neon60)" />

        {/* 2. Left Node (Year 2021 - $1,000 Vault) */}
        <g stroke="#d97706" strokeWidth="1.2" fill="#0d0701">
          {/* Main rectangular vault frame */}
          <rect x="35" y="85" width="40" height="40" rx="4" />
          
          {/* Symmetrical Inner door Details */}
          <rect x="40" y="90" width="30" height="30" rx="2" fill="#1c0f04" opacity="0.6" />
          <line x1="55" y1="90" x2="55" y2="120" strokeWidth="0.8" />
          
          {/* Rotating safe selector/lever */}
          <g className="gsap-vault-lever-60">
            <circle cx="55" cy="105" r="5" fill="#d97706" stroke="#fbbf24" strokeWidth="1" />
            <line x1="55" y1="105" x2="55" y2="99" stroke="#fbbf24" strokeWidth="1.8" />
          </g>
        </g>

        {/* 3. Right Node (Today - $100,000 Cyber Vault) */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#0d0701">
          {/* Futuristic vault body */}
          <rect x="125" y="85" width="40" height="40" rx="6" filter="url(#neon60)" />
          {/* Concentric rotating encryption wheel */}
          <circle cx="145" cy="105" r="14" fill="#1c1202" stroke="#fbbf24" strokeWidth="1" />
          <g className="gsap-rotator-60">
            <circle cx="145" cy="105" r="10" stroke="#fcd34d" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="145" y1="91" x2="145" y2="119" strokeWidth="0.8" />
            <line x1="131" y1="105" x2="159" y2="105" strokeWidth="0.8" />
          </g>
          {/* Glowing central indicator */}
          <circle cx="145" cy="105" r="3.5" fill="#fef08a" stroke="none" />
        </g>

        {/* Hologram Flare Projection above right vault */}
        <g transform="translate(145, 60)" className="gsap-hologram-glow-60" stroke="#fcd34d" fill="none">
          {/* Projector Beams */}
          <line x1="-15" y1="25" x2="-35" y2="-25" strokeWidth="0.6" strokeDasharray="1 3" opacity="0.7" />
          <line x1="15" y1="25" x2="35" y2="-25" strokeWidth="0.6" strokeDasharray="1 3" opacity="0.7" />
          
          {/* Holograph Box Frame */}
          <rect x="-35" y="-28" width="70" height="24" rx="4" fill="#180f02" strokeWidth="1.5" />
          
          {/* Glowing $100k Text */}
          <text x="0" y="-12" fill="#fef08a" fontSize="13.5" textAnchor="middle" fontWeight="black" stroke="none" style={{ fontFamily: 'sans-serif', letterSpacing: '0.5px' }}>$100,000</text>
        </g>

        {/* Symmetrical timeline labels */}
        <foreignObject x="20" y="132" width="70" height="30">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.5px] font-bold text-amber-500 font-sans">۱,۰۰۰ دلار اولیه</span>
            <span className="text-[6px] text-zinc-500 font-mono mt-0.5">Seed in 2021</span>
          </div>
        </foreignObject>

        <foreignObject x="110" y="132" width="70" height="30">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.5px] font-bold text-yellow-400 font-sans">۱۰۰,۰۰۰ دلار امروز</span>
            <span className="text-[6px] text-zinc-500 font-mono mt-0.5">Value Today</span>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 61: Your asset grows with the same ratio / Over 5 years
export function Slide61Next5Years({ id = 61 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07010f] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-exp-draw { animation: exp-draw 3s ease-out forwards; stroke-dasharray: 150; stroke-dashoffset: 150; }
              .gsap-node-pulse { animation: n-pulse 2s ease-in-out infinite alternate; }
              @keyframes exp-draw { to { stroke-dashoffset: 0; } }
              @keyframes n-pulse { 0% { filter: drop-shadow(0 0 5px #d946ef); } 100% { filter: drop-shadow(0 0 20px #f5d0fe); transform: scale(1.2); } }
            `}
          </style>
          <filter id="neon61">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Exponential Curve */}
        <path d="M 15 75 Q 60 70 85 15" stroke="#d946ef" strokeWidth="2.5" fill="none" className="gsap-exp-draw" strokeLinecap="round" />

        {/* 5 Nodes on the timeline */}
        <g stroke="#a855f7" strokeWidth="1.5" fill="#07010f">
           <line x1="15" y1="85" x2="85" y2="85" strokeWidth="2"/>
           
           <circle cx="15" cy="85" r="3" />
           <circle cx="32" cy="85" r="3" />
           <circle cx="49" cy="85" r="3" />
           <circle cx="66" cy="85" r="3" />
           
           {/* Final Node Glowing */}
           <circle cx="85" cy="85" r="4" stroke="#f0abfc" className="gsap-node-pulse" filter="url(#neon61)" style={{ transformOrigin: '85px 85px' }}/>
        </g>
        
        {/* Connection lines from timeline to curve */}
        <g stroke="#c084fc" strokeWidth="1" strokeDasharray="2 2" opacity="0.4">
           <line x1="32" y1="85" x2="32" y2="73" />
           <line x1="49" y1="85" x2="49" y2="67" />
           <line x1="66" y1="85" x2="66" y2="52" />
           <line x1="85" y1="85" x2="85" y2="15" />
        </g>
      </svg>
    </div>
  );
}
