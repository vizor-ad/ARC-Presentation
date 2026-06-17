import React, { useRef } from 'react';

// Slide 72: News 1 / Do you want to mine more shares?
export function Slide72NewsMineMore({ id = 72 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0d0402] p-4 rounded-3xl overflow-hidden border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-bell-glow { animation: bell-pulse 2s ease-in-out infinite alternate; transform-origin: 50px 50px; }
              .gsap-bell-shake { animation: bell-ring 4s cubic-bezier(0.36, 0.07, 0.19, 0.97) infinite; transform-origin: 50px 30px; }
              .gsap-rays-out { animation: ray-burst 2.5s ease-out infinite; stroke-dasharray: 10 20; stroke-dashoffset: 0; }
              @keyframes bell-pulse { 0% { filter: drop-shadow(0 0 5px #ef4444); stroke: #f87171; } 100% { filter: drop-shadow(0 0 20px #fca5a5); stroke: #fecaca; } }
              @keyframes bell-ring { 0%, 10%, 20%, 30%, 40%, 100% { transform: rotate(0deg); } 5%, 15%, 25%, 35% { transform: rotate(10deg); } 7.5%, 17.5%, 27.5%, 37.5% { transform: rotate(-10deg); } }
              @keyframes ray-burst { 0% { stroke-dashoffset: 30; opacity: 1; stroke-width: 2; } 100% { stroke-dashoffset: 0; opacity: 0; stroke-width: 0.5; } }
            `}
          </style>
          <filter id="neon72">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Expanding Rays of Light */}
        <g stroke="#fca5a5" fill="none" className="gsap-rays-out">
           <line x1="50" y1="50" x2="50" y2="10" />
           <line x1="50" y1="50" x2="90" y2="50" />
           <line x1="50" y1="50" x2="50" y2="90" />
           <line x1="50" y1="50" x2="10" y2="50" />
           <line x1="50" y1="50" x2="22" y2="22" />
           <line x1="50" y1="50" x2="78" y2="22" />
           <line x1="50" y1="50" x2="78" y2="78" />
           <line x1="50" y1="50" x2="22" y2="78" />
        </g>

        {/* Alert/Notification Bell */}
        <g className="gsap-bell-shake">
           <g stroke="#ef4444" strokeWidth="1.5" fill="#0d0402" strokeLinejoin="round" className="gsap-bell-glow" filter="url(#neon72)">
              <path d="M 50 25 C 40 25 35 35 35 45 C 35 60 25 65 25 65 L 75 65 C 75 65 65 60 65 45 C 65 35 60 25 50 25 Z" />
              <path d="M 45 65 C 45 70 55 70 55 65" fill="#ef4444" fillOpacity="0.2"/>
              <circle cx="50" cy="23" r="2" />
           </g>
           
           {/* Center pulse point */}
           <circle cx="50" cy="50" r="3" fill="#fca5a5" stroke="none" className="gsap-bell-glow" />
        </g>
        
        {/* News Badge */}
        <g stroke="#f87171" strokeWidth="1" fill="#0d0402" transform="translate(60, 20)">
           <circle cx="10" cy="10" r="8" fill="#7f1d1d"/>
           <line x1="10" y1="6" x2="10" y2="10" strokeWidth="1.5" stroke="#fecaca"/>
           <line x1="10" y1="13" x2="10" y2="14" strokeWidth="1.5" stroke="#fecaca"/>
        </g>
      </svg>
    </div>
  );
}

// Slide 73: Better way than buying thousands personally
export function Slide73NotLogicalPurchase({ id = 73 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#050409] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_35px_rgba(59,130,246,0.18)] animate-fade-in">
      {/* Absolute Header Overlay */}
      <div className="absolute top-4 right-4 text-sky-400/80 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Ecosystem Strategy // Slide 73
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-unstable-wave { animation: voltage-jitter 1.2s ease-in-out infinite alternate; }
              .gsap-risk-pulse { animation: risk-glow-73 2.5s ease-in-out infinite alternate; }
              .gsap-active-node-73 { animation: node-g-73 3s ease-in-out infinite alternate; }
              .gsap-packet-flow-73 { animation: pack-flow-73 2s linear infinite; }
              @keyframes voltage-jitter {
                0% { stroke-dashoffset: 0; filter: drop-shadow(0 0 1px #f87171); }
                100% { stroke-dashoffset: 6; filter: drop-shadow(0 0 5px #ef4444); }
              }
              @keyframes risk-glow-73 {
                0% { opacity: 0.6; filter: drop-shadow(0 0 2px #ef4444); }
                100% { opacity: 1.0; filter: drop-shadow(0 0 10px #fca5a5); }
              }
              @keyframes node-g-73 {
                0% { filter: drop-shadow(0 0 2px #3b82f6); stroke: #60a5fa; }
                100% { filter: drop-shadow(0 0 12px #93c5fd); stroke: #bfdbfe; }
              }
              @keyframes pack-flow-73 {
                100% { stroke-dashoffset: -16; }
              }
            `}
          </style>

          <filter id="neon73-red">
            <feGaussianBlur stdDeviation="1.8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="neon73-blue">
            <feGaussianBlur stdDeviation="1.8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Technical drafting guidelines */}
        <line x1="100" y1="15" x2="100" y2="185" stroke="#475569" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />
        <circle cx="100" cy="100" r="85" fill="none" stroke="#374151" strokeWidth="0.5" strokeDasharray="2 8" />

        {/* LEFT COLUMN: Indepedent Direct Purchase (خرید شخصی ناکارآمد) */}
        <g stroke="#ef4444" strokeWidth="1.2" fill="none" transform="translate(0, 0)">
          {/* Main Panel Boundary Box */}
          <rect x="18" y="35" width="67" height="120" rx="6" strokeWidth="1" fill="#150505" opacity="0.6" />
          
          {/* Overloaded Heavy Shopping Basket Visual */}
          <g transform="translate(51, 65)">
            <path d="M -15 -10 L 15 -10 L 10 12 L -10 12 Z" stroke="#fca5a5" strokeWidth="1.5" fill="#1e0a0a" />
            <path d="M -12 -10 C -12 -18, 12 -18, 12 -10" stroke="#fca5a5" strokeWidth="1.5" />
            
            {/* Overloading dynamic cubes */}
            <rect x="-8" y="-7" width="16" height="7" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
            <rect x="-5" y="-12" width="10" height="5" fill="#ef4444" stroke="#fca5a5" strokeWidth="1" />
          </g>

          {/* Jittery Unstable Volatility Wave showing risk */}
          <path d="M 23 118 Q 30 102 38 118 T 53 118 T 68 118 T 80 118" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" className="gsap-unstable-wave" />

          {/* Symmetrical Risk Lock Indicator */}
          <g transform="translate(51, 140)" className="gsap-risk-pulse" filter="url(#neon73-red)">
            <circle cx="0" cy="0" r="8" fill="#150505" strokeWidth="1.5" />
            <line x1="-5" y1="-5" x2="5" y2="5" strokeWidth="2.2" />
          </g>
        </g>

        {/* RIGHT COLUMN: Shared Network Multiplier (سیستم مشارکتی ARC) */}
        <g stroke="#3b82f6" strokeWidth="1.2" fill="none" transform="translate(0, 0)">
          {/* Main Panel Boundary Box */}
          <rect x="115" y="35" width="67" height="120" rx="6" strokeWidth="1" fill="#040715" opacity="0.6" />

          {/* Synchronized 4-Terminal Node Structure */}
          <g className="gsap-active-node-73" filter="url(#neon73-blue)">
            {/* Connection Loop Paths */}
            <path d="M 148 55 L 128 85 L 148 115 L 168 85 Z" fill="#080d26" strokeWidth="1.2" />
            <path d="M 148 55 L 128 85 L 148 115 L 168 85 Z" stroke="#3b82f6" strokeWidth="1.6" strokeDasharray="4 4" className="gsap-packet-flow-73" />

            {/* Symmetrical Node Circles */}
            <circle cx="148" cy="55" r="4.5" fill="#60a5fa" stroke="#93c5fd" />
            <circle cx="128" cy="85" r="4.5" fill="#60a5fa" stroke="#93c5fd" />
            <circle cx="168" cy="85" r="4.5" fill="#60a5fa" stroke="#93c5fd" />
            
            {/* Symmetrical Master Central Node Terminus */}
            <circle cx="148" cy="115" r="7" fill="#2563eb" stroke="#bfdbfe" strokeWidth="1.5" />
            {/* Symmetrical inner pulse indicator */}
            <circle cx="148" cy="115" r="3" fill="#ffffff" stroke="none" />
          </g>

          {/* Perfectly smooth distributed efficiency wave */}
          <path d="M 120 132 L 176 132" stroke="#60a5fa" strokeWidth="1.5" />
          <path d="M 120 132 L 176 132" stroke="#bfdbfe" strokeWidth="2" strokeDasharray="8 6" className="gsap-packet-flow-73" filter="url(#neon73-blue)" />
        </g>

        {/* Interactive layout labels in Persian via foreignObject */}
        <foreignObject x="15" y="158" width="73" height="35">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.2px] font-bold text-red-400 font-sans leading-tight">پرمخاطره ریالی</span>
            <span className="text-[5.5px] text-zinc-500 font-mono mt-0.5">High Slippage Direct</span>
          </div>
        </foreignObject>

        <foreignObject x="112" y="158" width="73" height="35">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.2px] font-bold text-sky-400 font-sans leading-tight">مشارکت هوشمند ARC</span>
            <span className="text-[5.5px] text-zinc-500 font-mono mt-0.5">Ecosystem Workshare</span>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 74: Participate in development / Share the idea
export function Slide74ShareWithOthers({ id = 74 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030b14] p-4 rounded-3xl overflow-hidden border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-mega-pulse { animation: m-pulse 2s ease-in-out infinite alternate; }
              .gsap-sound-wave { animation: s-wave 3s linear infinite; stroke-dasharray: 5 15; stroke-dashoffset: 0; }
              .gsap-node-activate { animation: n-act 3s step-end infinite; }
              @keyframes m-pulse { 0% { filter: drop-shadow(0 0 4px #06b6d4); stroke: #22d3ee; } 100% { filter: drop-shadow(0 0 15px #67e8f9); stroke: #a5f3fc; } }
              @keyframes s-wave { 100% { stroke-dashoffset: -20; } }
              @keyframes n-act { 0%, 50% { opacity: 0.3; filter: drop-shadow(0 0 0px #06b6d4); fill: #030b14; } 51%, 100% { opacity: 1; filter: drop-shadow(0 0 10px #22d3ee); fill: #0891b2; } }
            `}
          </style>
          <filter id="neon74">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Central Megaphone / Voice */}
        <g stroke="#22d3ee" strokeWidth="1.5" fill="#030b14" strokeLinejoin="round" transform="translate(40, 50)" className="gsap-mega-pulse" filter="url(#neon74)">
           <path d="M -10 -5 L 0 -5 L 15 -15 L 15 15 L 0 5 L -10 5 Z" />
           <path d="M 0 5 L -5 12 L -8 11 L -3 5 Z" fill="#0891b2"/>
           <line x1="0" y1="-5" x2="0" y2="5" />
           {/* Internal Speaker Lines */}
           <line x1="10" y1="-8" x2="10" y2="8" strokeWidth="1" />
           <line x1="5" y1="-4" x2="5" y2="4" strokeWidth="1" />
        </g>

        {/* Sound Waves / Pulses */}
        <g stroke="#67e8f9" strokeWidth="2" fill="none" transform="translate(58, 50)" className="gsap-sound-wave" strokeLinecap="round">
           <path d="M 0 -10 Q 5 0 0 10" />
           <path d="M 5 -15 Q 12 0 5 15" />
           <path d="M 10 -20 Q 20 0 10 20" />
        </g>

        {/* 3 User Nodes Activating */}
        <g stroke="#22d3ee" strokeWidth="1.5" strokeLinejoin="round">
           {/* Top Node */}
           <g transform="translate(80, 20)" className="gsap-node-activate" style={{ animationDelay: '0.5s' }}>
              <circle cx="0" cy="0" r="5" />
              <path d="M -6 12 C -6 6 6 6 6 12 Z" />
           </g>
           
           {/* Middle Node */}
           <g transform="translate(85, 50)" className="gsap-node-activate" style={{ animationDelay: '1s' }}>
              <circle cx="0" cy="0" r="5" />
              <path d="M -6 12 C -6 6 6 6 6 12 Z" />
           </g>

           {/* Bottom Node */}
           <g transform="translate(80, 80)" className="gsap-node-activate" style={{ animationDelay: '1.5s' }}>
              <circle cx="0" cy="0" r="5" />
              <path d="M -6 12 C -6 6 6 6 6 12 Z" />
           </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 75: Purchases in your network grow your ARC
export function Slide75MineFromNetwork({ id = 75 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070308] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/25 shadow-[0_0_35px_rgba(217,70,239,0.18)] animate-fade-in">
      {/* Absolute Header Overlay */}
      <div className="absolute top-4 right-4 text-fuchsia-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Active Network Multiplier // 75
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-grow-token-75 { animation: token-pulse 3s ease-in-out infinite alternate; transform-origin: 100px 48px; }
              .gsap-active-purchase-75 { animation: ripple-pulsate 2.4s cubic-bezier(0.25, 1, 0.5, 1) infinite; }
              .gsap-beam-flow-75 { animation: beam-flow-up 1.8s linear infinite; }
              @keyframes token-pulse {
                0% { filter: drop-shadow(0 0 4px #d946ef); transform: scale(1.0); }
                100% { filter: drop-shadow(0 0 16px #f5d0fe); transform: scale(1.07); }
              }
              @keyframes ripple-pulsate {
                0% { r: 6px; opacity: 0.9; stroke-width: 2.5; }
                100% { r: 18px; opacity: 0; stroke-width: 0.8; }
              }
              @keyframes beam-flow-up {
                100% { stroke-dashoffset: -20; }
              }
            `}
          </style>

          <filter id="neon75">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="gradient75-beam" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f0abfc" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Space Grid Coordinates background */}
        <g stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 7" opacity="0.12">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="100" y1="10" x2="100" y2="190" />
          <line x1="10" y1="100" x2="190" y2="100" />
        </g>

        {/* 1. Connections - Flowing Laser Beams from bottom terminals up to core token */}
        <g stroke="url(#gradient75-beam)" strokeWidth="1.6" fill="none">
          {/* Left path */}
          <path d="M 50 145 Q 65 95 100 70" strokeDasharray="5 5" className="gsap-beam-flow-75" />
          {/* Central path */}
          <path d="M 100 145 Q 100 100 100 70" strokeDasharray="5 5" className="gsap-beam-flow-75" />
          {/* Right path */}
          <path d="M 150 145 Q 135 95 100 70" strokeDasharray="5 5" className="gsap-beam-flow-75" />
        </g>

        {/* 2. Top Center core: Glowing Master ARC Token */}
        <g className="gsap-grow-token-75" filter="url(#neon75)">
          {/* Glowing Aura Rings */}
          <circle cx="100" cy="48" r="22" fill="#1b0825" stroke="#f0abfc" strokeWidth="1.2" opacity="0.8" />
          <circle cx="100" cy="48" r="16" fill="none" stroke="#e879f9" strokeWidth="1" strokeDasharray="3 3" />
          
          {/* Inner Coin */}
          <circle cx="100" cy="48" r="13" fill="#0e0413" stroke="#f59e0b" strokeWidth="1.4" />
          <path d="M 95 53 L 100 44 L 105 53" stroke="#fbbf24" strokeWidth="1.8" fill="none" />
          <line x1="97" y1="49" x2="103" y2="49" stroke="#fbbf24" strokeWidth="1" />
        </g>

        {/* 3. Bottom Row: active shopping node terminals */}
        {/* Terminal 1 (Active Left) */}
        <g transform="translate(50, 145)" stroke="#c084fc" strokeWidth="1.2" fill="none">
          {/* Pulse ripples */}
          <circle cx="0" cy="0" r="12" stroke="#e879f9" className="gsap-active-purchase-75" filter="url(#neon75)" />
          {/* Node base container */}
          <circle cx="0" cy="0" r="8" fill="#070308" strokeWidth="1.2" />
          
          {/* Symmetrical Mini Shopping Bag Icon */}
          <rect x="-4" y="-3" width="8" height="7" rx="1" stroke="#f0abfc" fill="#2e1035" />
          <path d="M -2.2 -3 Q 0 -6 2.2 -3" stroke="#f0abfc" />
        </g>

        {/* Terminal 2 (Active Center) */}
        <g transform="translate(100, 145)" stroke="#c084fc" strokeWidth="1.2" fill="none">
          {/* Pulse ripples */}
          <circle cx="0" cy="0" r="12" stroke="#e879f9" className="gsap-active-purchase-75" filter="url(#neon75)" />
          {/* Node base container */}
          <circle cx="0" cy="0" r="8" fill="#070308" strokeWidth="1.2" />
          
          {/* Symmetrical Mini Shopping Bag Icon */}
          <rect x="-4" y="-3" width="8" height="7" rx="1" stroke="#f0abfc" fill="#2e1035" />
          <path d="M -2.2 -3 Q 0 -6 2.2 -3" stroke="#f0abfc" />
        </g>

        {/* Terminal 3 (Active Right) */}
        <g transform="translate(150, 145)" stroke="#c084fc" strokeWidth="1.2" fill="none">
          {/* Pulse ripples */}
          <circle cx="0" cy="0" r="12" stroke="#e879f9" className="gsap-active-purchase-75" filter="url(#neon75)" />
          {/* Node base container */}
          <circle cx="0" cy="0" r="8" fill="#070308" strokeWidth="1.2" />
          
          {/* Symmetrical Mini Shopping Bag Icon */}
          <rect x="-4" y="-3" width="8" height="7" rx="1" stroke="#f0abfc" fill="#2e1035" />
          <path d="M -2.2 -3 Q 0 -6 2.2 -3" stroke="#f0abfc" />
        </g>

        {/* Overlay Labels for pristine local experience */}
        <foreignObject x="45" y="78" width="110" height="28">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.5px] font-bold text-fuchsia-400 font-sans tracking-wide">پاداش انباشته شبکه</span>
            <span className="text-[5.8px] text-zinc-500 font-mono mt-0.5">Multiplexed ARC Yield</span>
          </div>
        </foreignObject>

        <foreignObject x="30" y="165" width="140" height="28">
          <div className="w-full h-full flex flex-col items-center justify-center text-center select-none" style={{ direction: 'rtl' }}>
            <span className="text-[7.5px] font-bold text-slate-300 font-sans tracking-wide">خریدهای فعال کاربران شما</span>
            <span className="text-[5.8px] text-zinc-500 font-mono mt-0.5">In-Network Shopping Flow</span>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 76: Participated in development / Like Bitcoin
export function Slide76LikeBitcoinEarlyDays({ id = 76 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0f0902] p-4 rounded-3xl overflow-hidden border border-yellow-500/20 shadow-[0_0_30px_rgba(234,179,8,0.15)]">
      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-merging-piece { animation: merge-piece 3s ease-in-out infinite alternate; }
              .gsap-glow-coin-76 { animation: coin-glow-76 3s ease-in-out infinite alternate; transform-origin: 125px 100px; }
              .gsap-ray-line { animation: ray-flash 2s infinite ease-in-out; }
              @keyframes merge-piece {
                0% { transform: translateX(-15px); opacity: 0.6; }
                100% { transform: translateX(0px); opacity: 1; }
              }
              @keyframes coin-glow-76 {
                0% { filter: drop-shadow(0 0 3px #eab308); stroke: #eab308; }
                100% { filter: drop-shadow(0 0 15px #fef08a); stroke: #fde68a; }
              }
              @keyframes ray-flash {
                0%, 100% { stroke-width: 1; opacity: 0.3; }
                50% { stroke-width: 2; opacity: 0.9; }
              }
            `}
          </style>
          <filter id="neon76">
            <feGaussianBlur stdDeviation="2.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Network nodes in the background for a blockchain vibe */}
        <g stroke="#854d0e" strokeWidth="1" fill="none" opacity="0.45">
          <circle cx="45" cy="55" r="3" />
          <circle cx="35" cy="95" r="3" />
          <circle cx="55" cy="145" r="3" />
          <circle cx="155" cy="55" r="3" />
          <circle cx="165" cy="135" r="3" />
          
          <line x1="45" y1="58" x2="35" y2="92" strokeDasharray="2 3" />
          <line x1="35" y1="98" x2="55" y2="142" strokeDasharray="2 3" />
          <line x1="45" y1="55" x2="80" y2="85" />
          <line x1="55" y1="145" x2="85" y2="115" />
          <line x1="155" y1="58" x2="125" y2="95" />
          <line x1="165" y1="132" x2="125" y2="105" />
        </g>

        {/* Golden Glow Rays */}
        <g stroke="#fef08a" strokeLinecap="round" opacity="0.4">
          <line x1="125" y1="100" x2="160" y2="70" className="gsap-ray-line" />
          <line x1="125" y1="100" x2="165" y2="115" className="gsap-ray-line" style={{ animationDelay: '0.5s' }} />
          <line x1="125" y1="100" x2="135" y2="150" className="gsap-ray-line" style={{ animationDelay: '1s' }} />
          <line x1="125" y1="100" x2="115" y2="45" className="gsap-ray-line" style={{ animationDelay: '1.5s' }} />
        </g>

        {/* Blockchain Puzzle / Connecting Part on the left - slides in to merge with the coin */}
        <g className="gsap-merging-piece" stroke="#facc15" strokeWidth="1.8" fill="#17120a" strokeLinejoin="round">
          {/* Cryptographic block showing lock-in interaction */}
          <path d="M 45 80 L 75 80 A 6 6 0 0 1 81 74 A 6 6 0 0 1 87 80 L 93 80 L 93 92 A 6 6 0 0 0 99 98 A 6 6 0 0 0 93 104 L 93 120 L 75 120 L 75 110 A 6 6 0 0 1 69 104 L 63 104 A 6 6 0 0 1 57 110 L 57 120 L 45 120 Z" />
          {/* Inner details of the piece */}
          <line x1="57" y1="95" x2="75" y2="95" strokeWidth="1.2" opacity="0.7" />
          <line x1="57" y1="105" x2="71" y2="105" strokeWidth="1.2" opacity="0.7" />
        </g>

        {/* Early Gold Bitcoin Icon on the right */}
        <g className="gsap-glow-coin-76" filter="url(#neon76)" strokeWidth="2.2" strokeLinejoin="round" fill="#0f0902">
          {/* Coin Outer Rim */}
          <circle cx="125" cy="100" r="26" />
          {/* Coin Inner Rim */}
          <circle cx="125" cy="100" r="20" stroke="#facc15" strokeWidth="1" strokeDasharray="3 4" opacity="0.75" />
          
          {/* Elegant '₿' Bitcoin design in the center of the coin at (125, 100) */}
          <g stroke="#fef08a" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 119 90 L 127 90 C 131 90 131 95 127 95 C 132 95 132 101 127 101 L 119 101 Z" />
            <path d="M 119 101 L 127 101 C 131.5 101 131.5 107 127 107 L 119 107 Z" strokeWidth="2" />
            <line x1="122" y1="87" x2="122" y2="110" strokeWidth="2.2" />
            <line x1="125" y1="87" x2="125" y2="110" strokeWidth="2.2" />
            <line x1="119" y1="96" x2="127" y2="96" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 77: Satoshi developed with Word-of-Mouth / Email Marketing
export function Slide77SatoshiWordOfMouth({ id = 77 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030107] p-4 rounded-3xl overflow-hidden border border-indigo-500/25 shadow-[0_0_35px_rgba(99,102,241,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-indigo-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Organic Protocol Launch // Slide 77
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-broadcaster-pulsar { animation: wave-pulsar 3s ease-in-out infinite alternate; }
              .gsap-satellite-spin-77 { animation: satellite-orb-77 15s linear infinite; transform-origin: 100px 100px; }
              .gsap-data-flow-77 { animation: stream-flow-77 2s linear infinite; }
              .gsap-node-pulse-77 { animation: node-g-77 3.5s ease-in-out infinite alternate; }
              @keyframes wave-pulsar {
                0% { r: 12px; opacity: 0.9; stroke-width: 1.5; }
                100% { r: 32px; opacity: 0; stroke-width: 0.5; }
              }
              @keyframes satellite-orb-77 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes stream-flow-77 {
                100% { stroke-dashoffset: -16; }
              }
              @keyframes node-g-77 {
                0% { filter: drop-shadow(0 0 2px #6366f1); opacity: 0.8; }
                100% { filter: drop-shadow(0 0 10px #818cf8); opacity: 1; }
              }
            `}
          </style>

          <filter id="neon77-glow">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="indigoConduit" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#a5b4fc" />
          </linearGradient>
        </defs>

        {/* Technical drafting grid background */}
        <g stroke="#818cf8" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.15">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
          <line x1="100" y1="10" x2="100" y2="190" />
          <circle cx="100" cy="100" r="45" fill="none" strokeDasharray="1 4" />
        </g>

        {/* Base Central Broadcaster Node (Satoshi / Genesis email client) */}
        <g transform="translate(100, 100)" stroke="#6366f1" strokeWidth="1.2" fill="none">
          {/* Dynamic ripple waves of radio/email projection */}
          <circle cx="0" cy="0" r="22" stroke="#818cf8" className="gsap-broadcaster-pulsar" />
          <circle cx="0" cy="0" r="32" stroke="#4f46e5" className="gsap-broadcaster-pulsar" style={{ animationDelay: '1s' }} />

          {/* Core envelope server node */}
          <g filter="url(#neon77-glow)">
            <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#030107" stroke="#818cf8" strokeWidth="1.6" />
            <polyline points="-14,-10 0,0 14,-10" stroke="#818cf8" strokeWidth="1.4" />
            {/* Symmetrical little glow spark */}
            <circle cx="0" cy="4" r="2" fill="#a5b4fc" stroke="none" />
          </g>
        </g>

        {/* Distributed Satellite nodes with active data pathways */}
        <g className="gsap-node-pulse-77">
          {/* Satellite Top Left */}
          <g transform="translate(45, 45)" stroke="#6366f1" strokeWidth="1.2" fill="#030107">
            <circle cx="0" cy="0" r="8" filter="url(#neon77-glow)" />
            <circle cx="0" cy="0" r="4" fill="#818cf8" stroke="none" />
          </g>

          {/* Satellite Top Right */}
          <g transform="translate(155, 45)" stroke="#6366f1" strokeWidth="1.2" fill="#030107">
            <circle cx="0" cy="0" r="8" filter="url(#neon77-glow)" />
            <circle cx="0" cy="0" r="4" fill="#a5b4fc" stroke="none" />
          </g>

          {/* Satellite Bottom Left */}
          <g transform="translate(45, 155)" stroke="#6366f1" strokeWidth="1.2" fill="#030107">
            <circle cx="0" cy="0" r="8" filter="url(#neon77-glow)" />
            <circle cx="0" cy="0" r="4" fill="#818cf8" stroke="none" />
          </g>

          {/* Satellite Bottom Right */}
          <g transform="translate(155, 155)" stroke="#6366f1" strokeWidth="1.2" fill="#030107">
            <circle cx="0" cy="0" r="8" filter="url(#neon77-glow)" />
            <circle cx="0" cy="0" r="4" fill="#a5b4fc" stroke="none" />
          </g>
        </g>

        {/* Laser paths connecting Server to Satellite Nodes */}
        <g stroke="url(#indigoConduit)" strokeWidth="1.5" fill="none">
          <path d="M 86 90 L 53 53" strokeDasharray="4 4" className="gsap-data-flow-77" />
          <path d="M 114 90 L 147 53" strokeDasharray="4 4" className="gsap-data-flow-77" />
          <path d="M 86 110 L 53 147" strokeDasharray="4 4" className="gsap-data-flow-77" />
          <path d="M 114 110 L 147 147" strokeDasharray="4 4" className="gsap-data-flow-77" />
        </g>

        {/* Floating Mini Email packets flying outwards in Orbit */}
        <g className="gsap-satellite-spin-77">
          <g transform="translate(100, 25)" stroke="#a5b4fc" strokeWidth="1.2" fill="#030107" filter="url(#neon77-glow)">
            <rect x="-6" y="-4" width="12" height="8" rx="1" />
            <polyline points="-6,-4 0,0 6,-4" />
          </g>
          <g transform="translate(100, 175)" stroke="#a5b4fc" strokeWidth="1.2" fill="#030107" filter="url(#neon77-glow)">
            <rect x="-6" y="-4" width="12" height="8" rx="1" />
            <polyline points="-6,-4 0,0 6,-4" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 78: No need for investment / Shopping + Dev = Growth Unit
export function Slide78NoInvestmentNeeded({ id = 78 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020704] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_35px_rgba(16,185,129,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-emerald-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Organic Synergy // Slide 78
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-emerald-ripple { animation: em-ripple 3s ease-in-out infinite alternate; }
              .gsap-engine-spinning { animation: engine-spin 12s linear infinite; transform-origin: 150px 75px; }
              .gsap-organic-stream { animation: org-flow 1.8s linear infinite; }
              @keyframes em-ripple {
                0% { opacity: 0.6; filter: drop-shadow(0 0 2px #10b981); }
                100% { opacity: 1.0; filter: drop-shadow(0 0 12px #34d399); }
              }
              @keyframes engine-spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes org-flow {
                100% { stroke-dashoffset: -16; }
              }
            `}
          </style>

          <filter id="neon78-emerald">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="emeraldBridge" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>

        {/* Blueprint background lines */}
        <g stroke="#10b981" strokeWidth="0.5" strokeDasharray="3 7" opacity="0.12">
          <circle cx="100" cy="100" r="85" fill="none" />
          <line x1="100" y1="15" x2="100" y2="185" />
          <line x1="15" y1="100" x2="185" y2="100" />
        </g>

        {/* 1. Left Section: Redressed Block representing Zero ($0) Entry Cost */}
        <g transform="translate(50, 75)" stroke="#10b981" strokeWidth="1.2" fill="#020704">
          <rect x="-24" y="-24" width="48" height="48" rx="6" />
          {/* Prohibited line on gold capital representation */}
          <circle cx="0" cy="3" r="11" stroke="#ef4444" strokeWidth="1.5" />
          <line x1="-8" y1="-5" x2="8" y2="11" stroke="#ef4444" strokeWidth="2" />
          
          {/* Stylized "$0 USD" Text inside */}
          <text x="0" y="-13" fill="#94a3b8" fontSize="8" textAnchor="middle" fontWeight="bold" stroke="none" style={{ fontFamily: 'monospace' }}>$0 START</text>
        </g>

        {/* Math Plus Bridge symbol */}
        <g transform="translate(100, 75)" stroke="#34d399" strokeWidth="1.8">
          <line x1="-6" y1="0" x2="6" y2="0" />
          <line x1="0" y1="-6" x2="0" y2="6" />
        </g>

        {/* 2. Right Section: User shopping loop (gorgeous bag with gears inside) */}
        <g transform="translate(150, 75)" stroke="#34d399" strokeWidth="1.2" fill="#020704">
          {/* Base paper/carrier shopping bag profile */}
          <path d="M -18 18 L 18 18 L 14 -14 L -14 -14 Z" fill="#042014" fillOpacity="0.4" />
          {/* Standard handles */}
          <path d="M -7 -14 C -7 -22, 7 -22, 7 -14" fill="none" strokeWidth="1.5" />
          
          {/* Dynamic cog spinning inside representing mechanics */}
          <g className="gsap-engine-spinning" transform="translate(-150, -75)">
            <circle cx="150" cy="75" r="7" strokeDasharray="2 2" />
            <line x1="144" y1="75" x2="156" y2="75" />
            <line x1="150" y1="69" x2="150" y2="81" />
          </g>
        </g>

        {/* 3. Synthesis Flow: Laser conduits moving from left and right components to bottom central node */}
        <g stroke="url(#emeraldBridge)" strokeWidth="1.5" fill="none" opacity="0.8">
          <path d="M 50 99 Q 100 120 100 145" strokeDasharray="4 4" className="gsap-organic-stream" />
          <path d="M 150 99 Q 100 120 100 145" strokeDasharray="4 4" className="gsap-organic-stream" />
        </g>

        {/* 4. Bottom Section: Forged Sovereign ARC Token Chamber */}
        <g transform="translate(100, 150)" className="gsap-emerald-ripple" filter="url(#neon78-emerald)">
          <circle cx="0" cy="0" r="16" fill="#041b11" stroke="#34d399" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="11" fill="none" stroke="#6ee7b7" strokeWidth="1" strokeDasharray="2 3" />
          
          {/* Simple Clean Peak logo of ARC */}
          <path d="M -5 5 L 0 -4 L 5 5" fill="none" stroke="#a7f3d0" strokeWidth="1.8" />
          <line x1="-3.5" y1="2" x2="3.5" y2="2" fill="none" stroke="#a7f3d0" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}

// Slide 79: You become the owner / Professional to Crown
export function Slide79BecomeOwner({ id = 79 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070108] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/25 shadow-[0_0_35px_rgba(217,70,239,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-fuchsia-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Asset Sovereignty // Slide 79
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-owner-crown-pulse { animation: crown-levitate 3s ease-in-out infinite alternate; }
              .gsap-transition-ray-79 { animation: ray-sweep-79 2s linear infinite; }
              .gsap-rot-dial-79 { animation: spin-dial-79 16s linear infinite; transform-origin: 145px 100px; }
              @keyframes crown-levitate {
                0% { transform: translateY(0px) scale(0.96); filter: drop-shadow(0 0 4px #d946ef); }
                100% { transform: translateY(-6px) scale(1.04); filter: drop-shadow(0 0 16px #f0abfc); }
              }
              @keyframes ray-sweep-79 {
                100% { stroke-dashoffset: -20; }
              }
              @keyframes spin-dial-79 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}
          </style>

          <filter id="neon79-fuchsia">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="purpleGlowPath" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Tech Grid Coordinates */}
        <g stroke="#d946ef" strokeWidth="0.5" strokeDasharray="1 8" opacity="0.18">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="100" y1="15" x2="100" y2="185" />
          <circle cx="100" cy="100" r="60" fill="none" strokeDasharray="3 3" />
        </g>

        {/* Symmetrical Laser Connection Conduit with scrolling pulse */}
        <path d="M 55 100 Q 100 85 145 100" fill="none" stroke="#4a154b" strokeWidth="3" />
        <path d="M 55 100 Q 100 85 145 100" fill="none" stroke="url(#purpleGlowPath)" strokeWidth="3.2" strokeDasharray="6 14" className="gsap-transition-ray-79" filter="url(#neon79-fuchsia)" />

        {/* 1. Left Node: Standard Employee/Professional badge card */}
        <g stroke="#a78bfa" strokeWidth="1.2" fill="#070108" transform="translate(55, 100)">
          {/* Rounded Rect represent Security badge */}
          <rect x="-20" y="-22" width="40" height="44" rx="4" />
          <line x1="-15" y1="-12" x2="15" y2="-12" strokeWidth="0.8" />
          
          {/* Avatar frame */}
          <circle cx="0" cy="-2" r="6" />
          <path d="M -10 11 C -10 5, 10 5, 10 11 Z" fill="#2d1035" opacity="0.5" />
          <text x="0" y="18" fill="#a1a1aa" fontSize="5" textAnchor="middle" stroke="none" style={{ fontFamily: 'monospace' }}>STAFF</text>
        </g>

        {/* 2. Right Node: Sovereign Holder Station */}
        <g transform="translate(145, 100)">
          {/* Concentric protective alignment dials */}
          <circle cx="0" cy="0" r="24" stroke="#d946ef" strokeWidth="0.8" fill="#070108" opacity="0.6" />
          <g className="gsap-rot-dial-79" transform="translate(-145, -100)">
            <circle cx="145" cy="100" r="20" stroke="#f0abfc" strokeWidth="1.2" strokeDasharray="4 6" />
            <line x1="127" y1="100" x2="163" y2="100" stroke="#f0abfc" strokeWidth="0.6" />
            <line x1="145" y1="82" x2="145" y2="118" stroke="#f0abfc" strokeWidth="0.6" />
          </g>
          
          {/* Sovereign crown nested securely within coordinates */}
          <g className="gsap-owner-crown-pulse" filter="url(#neon79-fuchsia)" stroke="#fdf4ff" strokeWidth="1.4" fill="#1b0825" style={{ transformOrigin: '0px 0px' }}>
            <path d="M -12 8 Q 0 10 12 8 L 15 -7 L 7 1 L 0 -11 L -7 1 L -15 -7 Z" />
            <circle cx="0" cy="-12.5" r="1.5" fill="#fdf4ff" stroke="none" />
            <circle cx="-15" cy="-8.5" r="1.5" fill="#fdf4ff" stroke="none" />
            <circle cx="15" cy="-8.5" r="1.5" fill="#fdf4ff" stroke="none" />
            {/* Crown center node keyhole */}
            <circle cx="0" cy="1" r="2" stroke="#fbbf24" strokeWidth="1.2" fill="none" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 80: The $100k price is for 2031 / Time travel timeline
export function Slide80NewsPriceNotToday({ id = 80 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#060401] p-4 rounded-3xl overflow-hidden border border-amber-500/25 shadow-[0_0_35px_rgba(245,158,11,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-amber-500 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Temporal Projection // Slide 80
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-chrono-turn { animation: gear-spin-80 12s linear infinite; transform-origin: 145px 105px; }
              .gsap-hologram-pulse-80 { animation: holo-pulsate 3s ease-in-out infinite alternate; }
              .gsap-stream-wave-80 { animation: wave-flow-80 1.5s linear infinite; }
              @keyframes gear-spin-80 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes holo-pulsate {
                0% { opacity: 0.7; filter: drop-shadow(0 0 3px #fbbf24); }
                100% { opacity: 1.0; filter: drop-shadow(0 0 14px #fef08a); }
              }
              @keyframes wave-flow-80 {
                100% { stroke-dashoffset: -16; }
              }
            `}
          </style>

          <filter id="neon80-gold">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="timeConduitGlow" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#fcd34d" />
          </linearGradient>
        </defs>

        {/* Space Grid Coordinates */}
        <g stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.1">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="15" y1="100" x2="185" y2="100" />
        </g>

        {/* Temporal Wormhole Line */}
        <path d="M 55 105 Q 100 65 145 105" fill="none" stroke="#5f2a02" strokeWidth="3.2" />
        <path d="M 55 105 Q 100 65 145 105" fill="none" stroke="url(#timeConduitGlow)" strokeWidth="3.2" strokeDasharray="8 10" className="gsap-stream-wave-80" filter="url(#neon80-gold)" />

        {/* 1. Left Node: Present Year (2026 Calendar) */}
        <g stroke="#d97706" strokeWidth="1.2" fill="#060401" transform="translate(55, 105)">
          <rect x="-18" y="-18" width="36" height="36" rx="4" />
          <line x1="-18" y1="-8" x2="18" y2="-8" strokeWidth="1.5" />
          {/* Calendar spiral rings */}
          <line x1="-10" y1="-23" x2="-10" y2="-17" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="-23" x2="10" y2="-17" strokeWidth="2" strokeLinecap="round" />
          
          {/* Stylized "2026" inside */}
          <text x="0" y="8" fill="#d97706" fontSize="10" textAnchor="middle" fontWeight="bold" stroke="none" style={{ fontFamily: 'monospace' }}>2026</text>
        </g>

        {/* 2. Right Node: Horizon Year (2031 clock dials with absolute detail) */}
        <g transform="translate(0, 0)">
          {/* Main outer boundary */}
          <circle cx="145" cy="105" r="22" stroke="#fbbf24" strokeWidth="1.2" fill="#060401" filter="url(#neon80-gold)" />
          
          <g className="gsap-chrono-turn">
            {/* Clock numeric notches */}
            <circle cx="145" cy="105" r="17" stroke="#eab308" strokeWidth="0.8" strokeDasharray="2 4" />
            {/* Hands pointing to target horizon */}
            <line x1="145" y1="105" x2="145" y2="92" stroke="#eab308" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="145" y1="105" x2="155" y2="105" stroke="#eab308" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <circle cx="145" cy="105" r="3" fill="#ffffff" stroke="none" />
        </g>

        {/* Holographic Projection Above Hour Glass / Chronos node */}
        <g transform="translate(145, 62)" className="gsap-hologram-pulse-80" stroke="#fcd34d" fill="none">
          {/* Light Beams */}
          <line x1="-12" y1="20" x2="-30" y2="-20" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.6" />
          <line x1="12" y1="20" x2="30" y2="-20" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.6" />
          
          {/* Holograph floating box */}
          <rect x="-32" y="-24" width="64" height="22" rx="4" fill="#1c1103" strokeWidth="1.4" />
          
          {/* Target value label representing 100k valuation */}
          <text x="0" y="-10" fill="#fef08a" fontSize="11" textAnchor="middle" fontWeight="black" stroke="none" style={{ fontFamily: 'sans-serif' }}>$100,000</text>
        </g>
      </svg>
    </div>
  );
}

// Slide 81: Price is for 2031 / Time is the key
export function Slide81PriceFor2031({ id = 81 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010905] p-4 rounded-3xl overflow-hidden border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-sand-drop { animation: sand-fall 2s linear infinite; stroke-dasharray: 2 4; stroke-dashoffset: 0; }
              .gsap-graph-rise { animation: g-rise 4s ease-out infinite; stroke-dasharray: 100; stroke-dashoffset: 100; }
              .gsap-gl-box { animation: box-pulse 2s ease-in-out infinite alternate; }
              @keyframes sand-fall { 100% { stroke-dashoffset: 12; } }
              @keyframes g-rise { 30%, 100% { stroke-dashoffset: 0; } }
              @keyframes box-pulse { 0% { filter: drop-shadow(0 0 2px #10b981); stroke: #34d399; } 100% { filter: drop-shadow(0 0 15px #6ee7b7); stroke: #a7f3d0; } }
            `}
          </style>
          <filter id="neon81">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Hourglass */}
        <g stroke="#34d399" strokeWidth="1.5" fill="#010905" strokeLinejoin="round" transform="translate(25, 30)">
           <path d="M -10 -15 L 10 -15 L 10 -10 L 2 -2 L 2 2 L 10 10 L 10 15 L -10 15 L -10 10 L -2 2 L -2 -2 L -10 -10 Z" />
           <line x1="-12" y1="-15" x2="12" y2="-15" />
           <line x1="-12" y1="15" x2="12" y2="15" />
           
           {/* Top Sand */}
           <path d="M -6 -10 L 6 -10 L 1 -5 L -1 -5 Z" fill="#6ee7b7" opacity="0.6" stroke="none" />
           {/* Bottom Sand */}
           <path d="M -3 10 L 3 10 L 6 15 L -6 15 Z" fill="#6ee7b7" opacity="0.4" stroke="none" />
           
           {/* Dropping Sand Particles */}
           <line x1="0" y1="-5" x2="0" y2="10" stroke="#a7f3d0" strokeWidth="1" className="gsap-sand-drop" />
        </g>

        {/* Price Graph Rising */}
        <g stroke="#10b981" strokeWidth="1.5" fill="none" strokeLinecap="round" transform="translate(50, 60)">
           <line x1="0" y1="0" x2="0" y2="-40" opacity="0.4" />
           <line x1="0" y1="0" x2="40" y2="0" opacity="0.4" />
           <polyline points="0,0 15,-5 25,-15 35,-35" stroke="#a7f3d0" strokeWidth="2" className="gsap-graph-rise" filter="url(#neon81)"/>
        </g>

        {/* Floating Glowing "2031" Box / Badge on the graph */}
        <g stroke="#6ee7b7" strokeWidth="1" fill="#010905" transform="translate(75, 10)" className="gsap-gl-box" filter="url(#neon81)">
           <rect x="0" y="0" width="16" height="10" rx="1" fill="#10b981" fillOpacity="0.2"/>
           <g strokeWidth="0.8" transform="translate(2, 3)">
              <path d="M 0 0 C 1 0 1 2 0 3 L 0 4 L 1 4" /> {/* 2 */}
              <rect x="2" y="0" width="1" height="4" rx="0.5"/> {/* 0 */}
              <path d="M 4 0 C 5 0 5 2 4 2 C 5 2 5 4 4 4" /> {/* 3 */}
              <line x1="7" y1="0" x2="7" y2="4" /> {/* 1 */}
           </g>
        </g>
      </svg>
    </div>
  );
}
