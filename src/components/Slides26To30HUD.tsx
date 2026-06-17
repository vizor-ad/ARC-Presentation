import React, { useRef } from 'react';

// Slide 26: Many ideas formed / Blockchain-based startups
export function Slide26BlockchainStartups({ id = 26 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#05040a] p-4 rounded-3xl overflow-hidden border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-bulb-pulse { animation: bulb-glow 2.5s ease-in-out infinite alternate; }
              .gsap-ray-flow { animation: dash-flow 2s linear infinite; }
              @keyframes bulb-glow { 0% { filter: drop-shadow(0 0 4px #c084fc); transform: scale(0.95); } 100% { filter: drop-shadow(0 0 16px #e879f9); transform: scale(1.05); } }
              @keyframes dash-flow { from { stroke-dashoffset: 16; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon26a">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Emit glowing lines to 5 icons */}
        <g stroke="#d8b4fe" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.6" className="gsap-ray-flow">
          <line x1="50" y1="50" x2="50" y2="15" /> {/* Top */}
          <line x1="50" y1="50" x2="83" y2="38" /> {/* Top Right */}
          <line x1="50" y1="50" x2="70" y2="80" /> {/* Bottom Right */}
          <line x1="50" y1="50" x2="30" y2="80" /> {/* Bottom Left */}
          <line x1="50" y1="50" x2="17" y2="38" /> {/* Top Left */}
        </g>

        {/* Central Spark / Idea Bulb */}
        <g stroke="#c084fc" strokeWidth="1.5" fill="#05040a" strokeLinejoin="round" className="gsap-bulb-pulse" filter="url(#neon26a)">
           {/* Lightbulb glass */}
           <path d="M 42 45 C 42 35 58 35 58 45 C 58 50 53 52 53 56 L 47 56 C 47 52 42 50 42 45 Z" />
           {/* Base */}
           <line x1="47" y1="56" x2="53" y2="56" />
           <line x1="48" y1="58" x2="52" y2="58" />
           <path d="M 49 58 L 49 61 C 49 62 51 62 51 61 L 51 58" />
           {/* Inner filament */}
           <polyline points="47,45 49,42 51,42 53,45" fill="none" stroke="#e879f9" />
        </g>

        {/* 5 Distinct Startup Icons */}
        <g stroke="#a855f7" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
           {/* 1. Top: Shopping Cart (50, 15) */}
           <g transform="translate(42, 7)">
             <path d="M 2 2 L 5 2 L 7 10 L 14 10 L 15 4 L 6 4" />
             <circle cx="7" cy="13" r="1.5" />
             <circle cx="13" cy="13" r="1.5" />
           </g>
           
           {/* 2. Top Right: Chart (83, 38) */}
           <g transform="translate(75, 30)">
             <polyline points="2,14 14,14" />
             <polyline points="2,14 2,2" />
             <polyline points="4,10 7,6 10,9 14,3" />
             <circle cx="14" cy="3" r="1" fill="#a855f7" />
           </g>

           {/* 3. Bottom Right: Shield (70, 80) */}
           <g transform="translate(62, 72)">
             <path d="M 3 2 L 13 2 L 13 8 C 13 12 8 15 8 15 C 8 15 3 12 3 8 Z" />
             <path d="M 8 5 L 8 10" strokeDasharray="1 2" />
           </g>

           {/* 4. Bottom Left: Globe (30, 80) */}
           <g transform="translate(22, 72)">
             <circle cx="8" cy="8" r="6" />
             <ellipse cx="8" cy="8" rx="2.5" ry="6" />
             <line x1="2" y1="8" x2="14" y2="8" />
           </g>

           {/* 5. Top Left: Gear (17, 38) */}
           <g transform="translate(9, 30)">
             <circle cx="8" cy="8" r="4" />
             <circle cx="8" cy="8" r="1.5" />
             <line x1="8" y1="2" x2="8" y2="4" />
             <line x1="8" y1="12" x2="8" y2="14" />
             <line x1="2" y1="8" x2="4" y2="8" />
             <line x1="12" y1="8" x2="14" y2="8" />
             <line x1="3.5" y1="3.5" x2="5" y2="5" />
             <line x1="11" y1="11" x2="12.5" y2="12.5" />
             <line x1="3.5" y1="12.5" x2="5" y2="11" />
             <line x1="11" y1="5" x2="12.5" y2="3.5" />
           </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 27: How to obtain cryptocurrency? / Three main methods
export function Slide27CryptoMethods({ id = 27 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020617] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-glow-1 { animation: box-pulse 3s ease-in-out infinite alternate; animation-delay: 0s; }
              .gsap-glow-2 { animation: box-pulse 3s ease-in-out infinite alternate; animation-delay: 1s; }
              .gsap-glow-3 { animation: box-pulse 3s ease-in-out infinite alternate; animation-delay: 2s; }
              @keyframes box-pulse { 0% { filter: drop-shadow(0 0 2px #3b82f6); stroke: #3b82f6; } 100% { filter: drop-shadow(0 0 12px #60a5fa); stroke: #93c5fd; } }
            `}
          </style>
        </defs>

        {/* 3 Horizontal Category Blocks Container */}
        
        {/* Method 1: Bank / Exchange */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(10, 35)" className="gsap-glow-1">
           <rect x="0" y="0" width="22" height="30" rx="3" fill="#020617" />
           <path d="M 11 6 L 5 11 L 17 11 Z" />
           <line x1="7" y1="11" x2="7" y2="20" />
           <line x1="11" y1="11" x2="11" y2="20" />
           <line x1="15" y1="11" x2="15" y2="20" />
           <line x1="5" y1="20" x2="17" y2="20" />
           <line x1="3" y1="22" x2="19" y2="22" />
        </g>

        {/* Method 2: Mining Rig */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(39, 35)" className="gsap-glow-2">
           <rect x="0" y="0" width="22" height="30" rx="3" fill="#020617" />
           <rect x="4" y="6" width="14" height="18" rx="1" />
           <circle cx="11" cy="11" r="3" />
           <circle cx="11" cy="19" r="3" />
        </g>

        {/* Method 3: Wallet / Digital Transfer */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(68, 35)" className="gsap-glow-3">
           <rect x="0" y="0" width="22" height="30" rx="3" fill="#020617" />
           <path d="M 5 10 L 13 10 A 3 3 0 0 1 16 13 L 16 17 A 3 3 0 0 1 13 20 L 5 20 Z" />
           <line x1="5" y1="12" x2="9" y2="12" />
           <circle cx="12" cy="15" r="1.5" />
        </g>

        {/* Soft connecting lines / underlying structure */}
        <g stroke="#475569" strokeWidth="1" opacity="0.4">
           <line x1="5" y1="50" x2="95" y2="50" strokeDasharray="2 2" />
        </g>
      </svg>
    </div>
  );
}

// Slide 28: First method: Buying from an exchange
export function Slide28ExchangePurchase({ id = 28 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070101] p-4 rounded-3xl overflow-hidden border border-red-500/25 shadow-[0_0_40px_rgba(239,68,68,0.14)] animate-fade-in">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.06)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#140303_1px,transparent_1px),linear-gradient(to_bottom,#140303_1px,transparent_1px)] bg-[size:16px_16px] opacity-35" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon28-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="vault-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f87171" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#991b1b" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="ex-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fca5a5" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#b91c1c" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-barrier-pulse { animation: barrier-warn 1.8s ease-in-out infinite alternate; }
              .gsap-flow-blocked { animation: stream-block 3s linear infinite; }
              @keyframes barrier-warn {
                0% { filter: drop-shadow(0 0 2px #ef4444); stroke: #f87171; }
                100% { filter: drop-shadow(0 0 12px #ef4444); stroke: #fca5a5; }
              }
              @keyframes stream-block {
                0% { transform: translate(42px, 50px) translate(-12px, 0px); opacity: 0; }
                10% { opacity: 1; }
                45% { opacity: 1; }
                50% { transform: translate(42px, 50px) translate(8px, 0px); opacity: 0; }
                100% { opacity: 0; }
              }
            `}
          </style>
        </defs>

        {/* Ambient background Orbits */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="#220505" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="41" fill="none" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.2" />

        {/* 1. LEFT PANEL: FIAT WALLET / BANK VAULT */}
        <g stroke="#ef4444" strokeWidth="1.2" fill="none" filter="url(#neon28-glow)">
          <rect x="6" y="32" width="22" height="36" rx="4.5" fill="url(#vault-grad)" />
          <rect x="10" y="37" width="6" height="4" rx="1" fill="#450a0a" stroke="#f87171" strokeWidth="0.5" opacity="0.7" />
          <line x1="10" y1="46" x2="24" y2="46" opacity="0.4" strokeWidth="0.6" />
          <line x1="10" y1="50" x2="20" y2="50" opacity="0.4" strokeWidth="0.6" />
          <foreignObject x="6" y="55" width="22" height="8">
            <div className="w-full h-full flex items-center justify-center text-[#f87171] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              پول فیات (ریال)
            </div>
          </foreignObject>
        </g>

        {/* CONNECTING TRANSMISSION PIPELINE WITH BLOCKED FLOW */}
        <g fill="none">
          <line x1="28" y1="50" x2="42" y2="50" stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.7" />
          <line x1="58" y1="50" x2="72" y2="50" stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.4" />
          
          {/* Blocked dollar coin trying to cross but stopping at barrier */}
          <g className="gsap-flow-blocked">
            <circle cx="0" cy="0" r="2.5" fill="#450a0a" stroke="#ef4444" strokeWidth="0.8" />
            <text x="0" y="1" fill="#ef4444" fontSize="3" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'sans-serif' }}>$</text>
          </g>
        </g>

        {/* 2. BARRIER SHIELD RED WALL IN CENTER (At 50, 50, drawn at absolute positions) */}
        <g stroke="#ef4444" strokeWidth="1.4" fill="none" className="gsap-barrier-pulse" filter="url(#neon28-glow)">
          <polygon points="50,38 58,43 58,53 50,60 42,53 42,43" fill="#2d0606" />
          <line x1="50" y1="43" x2="50" y2="49" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="50" cy="53" r="1.3" fill="#ef4444" />
          
          <foreignObject x="30" y="61" width="40" height="9">
            <div className="w-full h-full flex items-center justify-center text-[#fca5a5] font-black text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              موانع ورود شدید
            </div>
          </foreignObject>
        </g>

        {/* 3. RIGHT PANEL: CENTRALIZED EXCHANGE SERVER (EX) */}
        <g stroke="#ef4444" strokeWidth="1.2" fill="none" transform="translate(72, 32)">
          <rect x="0" y="0" width="22" height="36" rx="4.5" fill="url(#ex-grad)" filter="url(#neon28-glow)" />
          <path d="M 4,24 L 9,18 L 13,21 L 18,14" strokeWidth="1" />
          <circle cx="18" cy="14" r="1.2" fill="#fff" />
          <rect x="4" y="5" width="14" height="4" rx="1" fill="#300505" stroke="#fca5a5" strokeWidth="0.5" />
          <circle cx="7" cy="7" r="0.8" fill="#ef4444" />
          <circle cx="11" cy="7" r="0.8" fill="#ef4444" />
          <circle cx="15" cy="7" r="0.8" fill="#a1a1aa" />
          <foreignObject x="0" y="27" width="22" height="8">
            <div className="w-full h-full flex items-center justify-center text-[#f87171] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              صرافی متمرکز
            </div>
          </foreignObject>
        </g>
      </svg>
    </div>
  );
}

// Slide 29: Second method: Mining / Extraction
export function Slide29MiningRig({ id = 29 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#01050a] p-4 rounded-3xl overflow-hidden border border-cyan-500/25 shadow-[0_0_40px_rgba(6,182,212,0.14)] animate-fade-in">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.06)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#021016_1px,transparent_1px),linear-gradient(to_bottom,#021016_1px,transparent_1px)] bg-[size:16px_16px] opacity-35" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon29-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="mining-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-fan-rotate-1 { animation: fan-spin 0.4s linear infinite; transform-origin: 50px 42px; }
              .gsap-fan-rotate-2 { animation: fan-spin 0.4s linear infinite; transform-origin: 50px 58px; }
              .gsap-energy-zap { animation: energy-pulse 1.8s ease-in-out infinite; transform-origin: 0px 0px; }
              
              @keyframes fan-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes energy-pulse {
                0% { opacity: 0.3; transform: scale(0.9); filter: drop-shadow(0 0 1px #eab308); }
                50% { opacity: 1; transform: scale(1.1); filter: drop-shadow(0 0 10px #facc15); }
                100% { opacity: 0.3; transform: scale(0.9); filter: drop-shadow(0 0 1px #eab308); }
              }
            `}
          </style>
        </defs>

        {/* Grid decorations */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#041f26" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#22d3ee" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.25" />

        {/* 1. ASIC DATA CABINET CHASSIS (Center) */}
        <g stroke="#06b6d4" strokeWidth="1.4" fill="none">
          <rect x="28" y="24" width="44" height="52" rx="4.5" fill="url(#mining-grad)" filter="url(#neon29-glow)" />
          <rect x="31" y="27" width="38" height="46" rx="2" stroke="#0891b2" strokeWidth="0.6" opacity="0.4" />
          <line x1="33" y1="31" x2="67" y2="31" strokeWidth="0.8" opacity="0.3" strokeDasharray="2 1" />
          <line x1="33" y1="69" x2="67" y2="69" strokeWidth="0.8" opacity="0.3" strokeDasharray="2 1" />
        </g>

        {/* 2. RAPID ROTATION COOLING FANS */}
        {/* Fan 1 (Top) */}
        <g fill="none">
          <circle cx="50" cy="42" r="8" fill="#010712" stroke="#06b6d4" strokeWidth="0.8" />
          <circle cx="50" cy="42" r="5" stroke="#22d3ee" strokeWidth="0.5" opacity="0.5" />
          <g className="gsap-fan-rotate-1">
             <line x1="44.5" y1="42" x2="55.5" y2="42" stroke="#22d3ee" strokeWidth="1.2" />
             <line x1="50" y1="36.5" x2="50" y2="47.5" stroke="#22d3ee" strokeWidth="1.2" />
             <line x1="46" y1="38" x2="54" y2="46" stroke="#22d3ee" strokeWidth="1.2" />
             <line x1="46" y1="46" x2="54" y2="38" stroke="#22d3ee" strokeWidth="1.2" />
          </g>
          <circle cx="50" cy="42" r="1.5" fill="#fff" />
        </g>

        {/* Fan 2 (Bottom) */}
        <g fill="none">
          <circle cx="50" cy="58" r="8" fill="#010712" stroke="#06b6d4" strokeWidth="0.8" />
          <circle cx="50" cy="58" r="5" stroke="#22d3ee" strokeWidth="0.5" opacity="0.5" />
          <g className="gsap-fan-rotate-2">
             <line x1="44.5" y1="58" x2="55.5" y2="58" stroke="#22d3ee" strokeWidth="1.2" />
             <line x1="50" y1="52.5" x2="50" y2="63.5" stroke="#22d3ee" strokeWidth="1.2" />
             <line x1="46" y1="54" x2="54" y2="62" stroke="#22d3ee" strokeWidth="1.2" />
             <line x1="46" y1="62" x2="54" y2="54" stroke="#22d3ee" strokeWidth="1.2" />
          </g>
          <circle cx="50" cy="58" r="1.5" fill="#fff" />
        </g>

        {/* 3. HIGH VOLTAGE ELECTRICITY ZAP INLET (Top center) */}
        <g transform="translate(50, 14)">
          <g className="gsap-energy-zap">
            <polygon points="0,-10 4,-3 1,-3 3,4 -3,-2 0,-2" fill="#facc15" stroke="none" />
          </g>
        </g>

        {/* Symmetrical label info at corners */}
        <foreignObject x="20" y="78" width="60" height="10">
          <div className="w-full h-full flex items-center justify-center text-[#22d3ee] font-black text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
            دستگاه ماینر (رایانه سنگین)
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 30: Proof of Work / High electricity consumption
export function Slide30ProofOfWork({ id = 30 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#060301] p-4 rounded-3xl overflow-hidden border border-amber-500/25 shadow-[0_0_40px_rgba(245,158,11,0.14)] animate-fade-in">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.06)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#140b03_1px,transparent_1px),linear-gradient(to_bottom,#140b03_1px,transparent_1px)] bg-[size:16px_16px] opacity-35" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon30-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="cpu-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffed05" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-engine-core { animation: heat-pulsation 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite alternate; }
              .gsap-rot-gear-left { animation: spin 2.8s linear infinite; transform-origin: 43px 50px; }
              .gsap-rot-gear-right { animation: spin 2.8s linear infinite reverse; transform-origin: 57px 50px; }
              
              @keyframes heat-pulsation {
                0% { filter: drop-shadow(0 0 1px #ea580c); stroke: #f97316; }
                100% { filter: drop-shadow(0 0 14px #fb923c); stroke: #ffedd5; }
              }
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}
          </style>
        </defs>

        {/* Ambient technical elements */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#1f1004" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.25" />

        {/* High Voltage Inlet Cables from both left & right margins */}
        <path d="M 6,50 H 30" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
        <path d="M 70,50 H 94" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />

        {/* 1. COMPILATION INTOLERANT CPU CHIP FRAME */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="none">
          <rect className="gsap-engine-core" x="30" y="30" width="40" height="40" rx="6" fill="url(#cpu-grad)" filter="url(#neon30-glow)" />
          
          {/* Inner motherboard wiring trails */}
          <rect x="34" y="34" width="32" height="32" rx="3" fill="#1b0b02" stroke="#ea580c" strokeWidth="0.6" opacity="0.5" />
          
          {/* Transistors on sides (Left, Right, Top, Bottom pins) */}
          <line x1="38" y1="30" x2="38" y2="27" />
          <line x1="50" y1="30" x2="50" y2="27" />
          <line x1="62" y1="30" x2="62" y2="27" />

          <line x1="38" y1="70" x2="38" y2="73" />
          <line x1="50" y1="70" x2="50" y2="73" />
          <line x1="62" y1="70" x2="62" y2="73" />

          <line x1="30" y1="38" x2="27" y2="38" />
          <line x1="30" y1="50" x2="27" y2="50" />
          <line x1="30" y1="62" x2="27" y2="62" />

          <line x1="70" y1="38" x2="73" y2="38" />
          <line x1="70" y1="50" x2="73" y2="50" />
          <line x1="70" y1="62" x2="73" y2="62" />
        </g>

        {/* 2. SPINNING ENGAGEMENT GEAR CORES INSIDE CPU */}
        {/* Gear 1 (Left) */}
        <g className="gsap-rot-gear-left" fill="none">
          <circle cx="43" cy="50" r="4.5" stroke="#fb923c" strokeWidth="1" />
          <circle cx="43" cy="50" r="1.5" fill="#f59e0b" />
          <line x1="43" y1="44" x2="43" y2="56" stroke="#fb923c" strokeWidth="1" />
          <line x1="37" y1="50" x2="49" y2="50" stroke="#fb923c" strokeWidth="1" />
        </g>

        {/* Gear 2 (Right) */}
        <g className="gsap-rot-gear-right" fill="none">
          <circle cx="57" cy="50" r="4.5" stroke="#fb923c" strokeWidth="1" />
          <circle cx="57" cy="50" r="1.5" fill="#f59e0b" />
          <line x1="57" y1="44" x2="57" y2="56" stroke="#fb923c" strokeWidth="1" />
          <line x1="51" y1="50" x2="63" y2="50" stroke="#fb923c" strokeWidth="1" />
        </g>

        {/* Telemetry info labels */}
        <foreignObject x="10" y="78" width="80" height="10">
          <div className="w-full h-full flex items-center justify-center text-[#f59e0b] font-black text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
            اثبات کار (مصرف بسیار زیاد برق)
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}
