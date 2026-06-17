import React, { useRef } from 'react';

// Slide 42: Purchasing, selling, participating / Routine daily purchases
export function Slide42RoutineShopping({ id = 42 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#04010a] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/25 shadow-[0_0_40px_rgba(217,70,239,0.14)] animate-fade-in">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.06)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#100318_1px,transparent_1px),linear-gradient(to_bottom,#100318_1px,transparent_1px)] bg-[size:16px_16px] opacity-35" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon42-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="glow-node-42" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-loop-gradient { animation: dash-loop-glow 5s linear infinite; }
              .gsap-flow-packet-1 { animation: leg1-flow 3.6s linear infinite; opacity: 0; transform: translate(50px, 18px) scale(0.6); }
              .gsap-flow-packet-2 { animation: leg2-flow 3.6s linear infinite; animation-delay: 1.2s; opacity: 0; transform: translate(82px, 68px) scale(0.6); }
              .gsap-flow-packet-3 { animation: leg3-flow 3.6s linear infinite; animation-delay: 2.4s; opacity: 0; transform: translate(18px, 68px) scale(0.6); }
              
              @keyframes dash-loop-glow {
                from { stroke-dashoffset: 120; }
                to { stroke-dashoffset: 0; }
              }
              @keyframes leg1-flow {
                0% { transform: translate(50px, 18px) scale(0.6); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(82px, 68px) scale(0.6); opacity: 0; }
              }
              @keyframes leg2-flow {
                0% { transform: translate(82px, 68px) scale(0.6); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(18px, 68px) scale(0.6); opacity: 0; }
              }
              @keyframes leg3-flow {
                0% { transform: translate(18px, 68px) scale(0.6); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(50px, 18px) scale(0.6); opacity: 0; }
              }
            `}
          </style>
          
          <path id="tri-track" d="M 50,18 L 82,68 L 18,68 Z" fill="none" />
        </defs>

        {/* Dynamic cycling light along the triangular track */}
        <use href="#tri-track" stroke="#581c87" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
        <use href="#tri-track" stroke="#f0abfc" strokeWidth="2.2" strokeDasharray="16 104" className="gsap-loop-gradient" filter="url(#neon42-glow)" />

        {/* Active Flowing Packets carrying value across legs */}
        {/* Packet 1: Fiat Dollar Coin floating from Top to Bottom-Right */}
        <g className="gsap-flow-packet-1" fill="none" filter="url(#neon42-glow)">
          <circle cx="0" cy="0" r="4.5" fill="#1e1302" stroke="#fbbf24" strokeWidth="1" />
          <text x="0" y="1.2" fill="#fbbf24" fontSize="4.5" textAnchor="middle" fontWeight="bold" style={{ fontFamily: 'sans-serif' }}>$</text>
        </g>

        {/* Packet 2: Security Block floating from Bottom-Right to Bottom-Left */}
        <g className="gsap-flow-packet-2" fill="none" filter="url(#neon42-glow)">
          <rect x="-3" y="-3" width="6" height="6" rx="1.2" fill="#022c22" stroke="#34d399" strokeWidth="1" />
          <polyline points="-1.5,0 0,1.5 2,-1" stroke="#34d399" strokeWidth="0.8" />
        </g>

        {/* Packet 3: Golden ARC Token floating from Bottom-Left to Top */}
        <g className="gsap-flow-packet-3" fill="none" filter="url(#neon42-glow)">
          <circle cx="0" cy="0" r="4.5" fill="#042f2e" stroke="#06b6d4" strokeWidth="1" />
          <path d="M -1.8,1.6 L 0,-1.8 L 1.8,1.6" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* 1. TOP NODE: COMMERCE & SHOPPING (At absolute 50, 18) */}
        <g stroke="#d946ef" strokeWidth="1.2" fill="none" filter="url(#neon42-glow)">
          <rect x="38" y="6" width="24" height="24" rx="5" fill="url(#glow-node-42)" />
          {/* Detailed shopping bag icon */}
          <rect x="44" y="13" width="12" height="10" rx="1.5" fill="#1e1b4b" stroke="#f0abfc" strokeWidth="0.8" />
          <path d="M 47,13 C 47,9 53,9 53,13" stroke="#f0abfc" strokeWidth="0.8" />
          <circle cx="50" cy="18" r="1.5" fill="#f0abfc" />

          <foreignObject x="38" y="22" width="24" height="6">
            <div className="w-full h-full flex items-center justify-center text-[#f0abfc] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '1.8px', fontFamily: 'system-ui, sans-serif' }}>
              خرید روزمره
            </div>
          </foreignObject>
        </g>

        {/* 2. BOTTOM RIGHT NODE: MERCHANTS & ECONOMIC ACTIVITY (At absolute 82, 68) */}
        <g stroke="#d946ef" strokeWidth="1.2" fill="none" filter="url(#neon42-glow)">
          <rect x="70" y="56" width="24" height="24" rx="5" fill="url(#glow-node-42)" />
          {/* Symmetrical handshake merchant lines */}
          <path d="M 74,67 L 78,63 L 83,68 M 78,67 L 83,62 L 88,67" stroke="#f0abfc" strokeWidth="0.8" strokeLinecap="round" />
          <line x1="78" y1="63" x2="78" y2="71" stroke="#f0abfc" strokeWidth="0.8" />
          <line x1="83" y1="62" x2="83" y2="71" stroke="#f0abfc" strokeWidth="0.8" />

          <foreignObject x="70" y="72" width="24" height="6">
            <div className="w-full h-full flex items-center justify-center text-[#f0abfc] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '1.8px', fontFamily: 'system-ui, sans-serif' }}>
              امور تجاری
            </div>
          </foreignObject>
        </g>

        {/* 3. BOTTOM LEFT NODE: SECURE MINING/EXTRACTION (At absolute 18, 68) */}
        <g stroke="#8b5cf6" strokeWidth="1.2" fill="none" filter="url(#neon42-glow)">
          <rect x="6" y="56" width="24" height="24" rx="5" fill="url(#glow-node-42)" />
          {/* Symmetrical cryptographic coin */}
          <circle cx="18" cy="67" r="5" fill="#1b1230" stroke="#a78bfa" strokeWidth="0.8" />
          <path d="M 15,69 L 18,64 L 21,69" stroke="#c084fc" strokeWidth="1" />
          <line x1="16" y1="67" x2="20" y2="67" stroke="#c084fc" strokeWidth="0.8" />

          <foreignObject x="6" y="72" width="24" height="6">
            <div className="w-full h-full flex items-center justify-center text-[#c084fc] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '1.8px', fontFamily: 'system-ui, sans-serif' }}>
              استخراج موازی
            </div>
          </foreignObject>
        </g>
      </svg>
    </div>
  );
}

// Slide 43: And mine ARC / Without any extra cost
export function Slide43MineWithoutCost({ id = 43 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020617] p-4 rounded-3xl overflow-hidden border border-sky-500/20 shadow-[0_0_30px_rgba(14,165,233,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-fill-bar { animation: fill-up 3s ease-in-out infinite; stroke-dasharray: 20; stroke-dashoffset: 20; }
              .gsap-prohibit { animation: red-flash 2.5s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate; }
              @keyframes fill-up { 0% { stroke-dashoffset: 20; opacity: 0.5; } 50% { stroke-dashoffset: 0; opacity: 1; filter: drop-shadow(0 0 6px #38bdf8); } 100% { stroke-dashoffset: 0; opacity: 0; } }
              @keyframes red-flash { 0% { filter: drop-shadow(0 0 4px #ef4444); stroke: #ef4444; } 100% { filter: drop-shadow(0 0 15px #f87171); stroke: #fca5a5; } }
            `}
          </style>
          <filter id="neon43">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Smartphone Screen Center */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="#020617" strokeLinejoin="round" transform="translate(40, 20)">
           <rect x="0" y="0" width="20" height="40" rx="3" />
           <line x1="7" y1="3" x2="13" y2="3" />
           <circle cx="10" cy="37" r="1.5" fill="#3b82f6" />
           
           {/* Progress Bar Container */}
           <rect x="3" y="15" width="14" height="6" rx="2" stroke="#1e3a8a" fill="none" />
           {/* Progress Line animated */}
           <line x1="3" y1="18" x2="17" y2="18" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" className="gsap-fill-bar" />
        </g>

        {/* Plus Sign with Prohibited Line */}
        <g strokeWidth="2" fill="none" transform="translate(20, 60)">
           <line x1="5" y1="10" x2="15" y2="10" stroke="#94a3b8" />
           <line x1="10" y1="5" x2="10" y2="15" stroke="#94a3b8" />
           <circle cx="10" cy="10" r="12" stroke="#ef4444" className="gsap-prohibit" />
           <line x1="1.5" y1="1.5" x2="18.5" y2="18.5" stroke="#ef4444" className="gsap-prohibit" />
        </g>
        
        {/* Zero cost indicator */}
        <g strokeWidth="2" fill="none" transform="translate(60, 60)">
           <path d="M 6 4 C -2 4 -2 16 6 16 C 14 16 14 4 6 4" stroke="#94a3b8" />
           <line x1="2" y1="18" x2="10" y2="2" stroke="#94a3b8" />
           <circle cx="10" cy="10" r="12" stroke="#ef4444" className="gsap-prohibit" />
           <line x1="1.5" y1="1.5" x2="18.5" y2="18.5" stroke="#ef4444" className="gsap-prohibit" />
        </g>
      </svg>
    </div>
  );
}

// Slide 44: Where does ARC's value come from? / Margin
export function Slide44ARCValueOrigin({ id = 44 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030604] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_35px_rgba(16,185,129,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-emerald-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Value Origin // Slide 44
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-flow-pulsing-arc { animation: flow-dash-arc 2s linear infinite; }
              .gsap-token-floating-arc { animation: float-arc 3s ease-in-out infinite alternate; }
              @keyframes flow-dash-arc { to { stroke-dashoffset: -20; } }
              @keyframes float-arc {
                0% { transform: translateY(2px) rotate(0deg); filter: drop-shadow(0 0 4px #10b981); }
                100% { transform: translateY(-6px) rotate(3deg); filter: drop-shadow(0 0 16px #34d399); }
              }
            `}
          </style>
          <filter id="neon44-emerald">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* HUD Grid Coordinates */}
        <g stroke="#10b981" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.12">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
        </g>

        {/* 1. LEFT STATION: Digital Commerce Portal (Sales of goods & services) */}
        <g transform="translate(45, 100)">
          <rect x="-25" y="-30" width="50" height="60" rx="6" fill="#010f05" stroke="#10b981" strokeWidth="1.4" />
          <rect x="-19" y="-24" width="38" height="48" rx="3" fill="none" stroke="#059669" strokeWidth="0.8" strokeDasharray="2 3" />
          
          {/* Shopping bag detailed outline */}
          <path d="M -10 -4 L 10 -4 L 14 16 L -14 16 Z" fill="none" stroke="#34d399" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M -6 -4 C -6 -12 6 -12 6 -4" fill="none" stroke="#34d399" strokeWidth="1.6" />
          <circle cx="0" cy="6" r="3" fill="#059669" />
        </g>

        {/* 2. HIGH-WAY: Laser Margin Pulse Stream (Siphoning transaction fee margin) */}
        <g fill="none">
          <path d="M 70 100 L 130 100" stroke="#059669" strokeWidth="2.5" opacity="0.4" />
          <path d="M 70 100 L 130 100" stroke="#34d399" strokeWidth="3" strokeDasharray="6 8" className="gsap-flow-pulsing-arc" />
        </g>

        {/* 3. RIGHT STATION: The Active ARC Minting Ledger */}
        <g transform="translate(150, 100)">
          <g className="gsap-token-floating-arc" filter="url(#neon44-emerald)" style={{ transformOrigin: '0px 0px' }}>
            {/* Outer Token Core */}
            <circle cx="0" cy="0" r="22" fill="#020c04" stroke="#10b981" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
            
            {/* Central Stylized "A" Logo of ARC */}
            <path d="M -7 10 L 0 -9 L 7 10" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="-4" y1="3" x2="4" y2="3" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* Localized helper captions */}
        <text x="45" y="145" fill="#a7f3d0" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">فروش کالا و خدمات</text>
        <text x="100" y="88" fill="#a7f3d0" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">MARGIN %</text>
        <text x="150" y="145" fill="#facc15" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">پشتوانه ارزشمند ARC</text>
      </svg>
    </div>
  );
}

// Slide 45: Previously, this profit went to intermediaries
export function Slide45BypassIntermediaries({ id = 45 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07050a] p-4 rounded-3xl overflow-hidden border border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-prohibit { animation: red-flash 2.5s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate; }
              .gsap-bypass-arrow { animation: swoop 3s ease-in-out infinite; stroke-dasharray: 60; stroke-dashoffset: 60; }
              @keyframes swoop { 0% { stroke-dashoffset: 60; opacity: 0; } 20% { opacity: 1; filter: drop-shadow(0 0 8px #6366f1); } 80% { stroke-dashoffset: -60; opacity: 1; } 100% { stroke-dashoffset: -60; opacity: 0; } }
              @keyframes red-flash { 0% { filter: drop-shadow(0 0 4px #ef4444); stroke: #ef4444; } 100% { filter: drop-shadow(0 0 15px #f87171); stroke: #fca5a5; } }
            `}
          </style>
          <filter id="neon45">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Shopping Bag */}
        <g stroke="#c084fc" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(10, 40)">
           <rect x="0" y="8" width="16" height="16" rx="2" />
           <path d="M 4 8 C 4 2 12 2 12 8" />
        </g>

        {/* Traditional Middleman / Office Crossed out */}
        <g stroke="#64748b" strokeWidth="1.2" fill="none" transform="translate(40, 40)" opacity="0.6">
           <path d="M 10 0 L 2 10 L 2 24 L 18 24 L 18 10 Z" />
           <rect x="6" y="14" width="8" height="10" />
           <line x1="8" y1="18" x2="12" y2="18" />
        </g>
        <g stroke="#ef4444" strokeWidth="2" fill="none" className="gsap-prohibit" transform="translate(40, 40)">
           <path d="M -5 5 L 25 25" />
           <path d="M -5 25 L 25 5" />
        </g>

        {/* Transparent Treasury Vault */}
        <g stroke="#6366f1" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(75, 40)">
           <rect x="0" y="0" width="20" height="24" rx="2" opacity="0.5"/>
           <circle cx="10" cy="12" r="5" stroke="#818cf8"/>
           <circle cx="10" cy="12" r="2" fill="#818cf8"/>
           <line x1="15" y1="12" x2="18" y2="12" stroke="#818cf8"/>
           <line x1="2" y1="12" x2="5" y2="12" stroke="#818cf8"/>
           <line x1="10" y1="2" x2="10" y2="5" stroke="#818cf8"/>
           <line x1="10" y1="19" x2="10" y2="22" stroke="#818cf8"/>
           <line x1="10" y1="0" x2="10" y2="24" opacity="0.3" strokeDasharray="2 2" />
        </g>

        {/* Bypass Arrow Swoop */}
        <path d="M 28 45 C 50 15 50 75 72 45" stroke="#818cf8" strokeWidth="2" fill="none" className="gsap-bypass-arrow" strokeLinecap="round" filter="url(#neon45)" />
      </svg>
    </div>
  );
}

// Slide 46: A transparent glass treasury / Locked
export function Slide46TransparentVaultLocked({ id = 46 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#050b14] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-chain-glow { animation: chain-pulse 3s ease-in-out infinite alternate; }
              .gsap-lock-glow { animation: lock-pulse 2s ease-in-out infinite alternate; }
              @keyframes chain-pulse { 0% { filter: drop-shadow(0 0 2px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 10px #93c5fd); stroke: #bfdbfe; } }
              @keyframes lock-pulse { 0% { filter: drop-shadow(0 0 4px #f59e0b); stroke: #fcd34d; } 100% { filter: drop-shadow(0 0 15px #fde68a); stroke: #fef08a; } }
            `}
          </style>
        </defs>

        {/* Massive Glass Vault */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="#050b14" strokeLinejoin="round" opacity="0.6">
           <rect x="25" y="20" width="50" height="60" rx="4" fillOpacity="0.4" />
           <rect x="30" y="25" width="40" height="50" rx="3" fill="none" />
           <line x1="25" y1="40" x2="75" y2="40" />
           <line x1="25" y1="60" x2="75" y2="60" />
        </g>

        {/* Chain Wrapped Around Vault */}
        <g stroke="#60a5fa" strokeWidth="1.5" fill="none" strokeLinejoin="round" className="gsap-chain-glow">
           {/* Top Chain wrap */}
           <path d="M 20 30 Q 50 35 80 30" />
           <ellipse cx="30" cy="31" rx="4" ry="2" />
           <ellipse cx="40" cy="32" rx="4" ry="2" />
           <ellipse cx="50" cy="32.5" rx="4" ry="2" />
           <ellipse cx="60" cy="32" rx="4" ry="2" />
           <ellipse cx="70" cy="31" rx="4" ry="2" />
           
           {/* Bottom Chain wrap */}
           <path d="M 20 70 Q 50 75 80 70" />
           <ellipse cx="30" cy="71" rx="4" ry="2" />
           <ellipse cx="40" cy="72" rx="4" ry="2" />
           <ellipse cx="50" cy="72.5" rx="4" ry="2" />
           <ellipse cx="60" cy="72" rx="4" ry="2" />
           <ellipse cx="70" cy="71" rx="4" ry="2" />
        </g>

        {/* Glowing Padlock Center */}
        <g stroke="#fcd34d" strokeWidth="1.5" fill="#050b14" strokeLinejoin="round" className="gsap-lock-glow">
           <rect x="40" y="45" width="20" height="15" rx="2" />
           <path d="M 45 45 C 45 38 55 38 55 45" />
           <circle cx="50" cy="52" r="1.5" fill="#fde68a" />
           <line x1="50" y1="52" x2="50" y2="56" />
        </g>
      </svg>
    </div>
  );
}

// Slide 47: Every week ARC is minted / Based on treasury
export function Slide47WeeklyMinting({ id = 47 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070201] p-4 rounded-3xl overflow-hidden border border-rose-500/25 shadow-[0_0_40px_rgba(244,63,94,0.14)] animate-fade-in">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.06)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#140502_1px,transparent_1px),linear-gradient(to_bottom,#140502_1px,transparent_1px)] bg-[size:16px_16px] opacity-35" />

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon47-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="vault-grad-47" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-stamp-press { animation: stamp-hydraulics 2.4s cubic-bezier(0.25, 1, 0.5, 1) infinite; }
              .gsap-coin-emit { animation: coin-dispense 2.4s cubic-bezier(0.25, 1, 0.5, 1) infinite; }
              .gsap-shockwave { animation: ring-shock 2.4s cubic-bezier(0.25, 1, 0.5, 1) infinite; }
              
              @keyframes stamp-hydraulics {
                0% { transform: translate(100px, 65px) translateY(-16px); opacity: 0.1; }
                20% { transform: translate(100px, 65px) translateY(0px) scaleY(1); opacity: 1; }
                45% { transform: translate(100px, 65px) translateY(0px) scaleY(0.95); opacity: 1; }
                65% { transform: translate(100px, 65px) translateY(-16px); opacity: 0.1; }
                100% { transform: translate(100px, 65px) translateY(-16px); opacity: 0.1; }
              }
              @keyframes coin-dispense {
                0%, 15% { transform: translate(100px, 65px) scale(0.3) translateY(-10px); opacity: 0; }
                30% { transform: translate(100px, 65px) scale(1.1) translateY(18px); opacity: 1; filter: drop-shadow(0 0 10px #fbbf24); }
                70% { transform: translate(100px, 65px) scale(1) translateY(42px); opacity: 0.9; }
                100% { transform: translate(100px, 65px) scale(0.7) translateY(68px); opacity: 0; }
              }
              @keyframes ring-shock {
                0%, 20% { r: 6px; opacity: 0; stroke-width: 3.5; }
                25% { opacity: 0.9; stroke-width: 2.5; }
                70% { r: 48px; opacity: 0; stroke-width: 0.5; }
                100% { opacity: 0; }
              }
            `}
          </style>
        </defs>

        {/* Outer hud orbits */}
        <circle cx="100" cy="100" r="92" fill="none" stroke="#2c050a" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="#f43f5e" strokeWidth="0.8" strokeDasharray="2 6" opacity="0.3" />

        {/* 1. CENTRAL GLOWING VAULT RESERVOIR (خزانه مرکزی) */}
        <g transform="translate(68, 80)">
          <rect x="0" y="0" width="64" height="42" rx="8" fill="url(#vault-grad-47)" stroke="#f43f5e" strokeWidth="1.6" filter="url(#neon47-glow)" />
          {/* Symmetrical vault door details */}
          <circle cx="32" cy="21" r="14" fill="#070201" stroke="#fb7185" strokeWidth="1" />
          <path d="M 32,7 L 32,35 M 18,21 L 46,21" stroke="#e11d48" strokeWidth="0.6" strokeDasharray="2 2" />
          <circle cx="32" cy="21" r="4" fill="#fb7185" />
        </g>

        {/* Shockwave expanding ring when the hydraulic stamp strikes */}
        <circle cx="100" cy="65" r="10" fill="none" stroke="#f43f5e" className="gsap-shockwave" />

        {/* 2. AUTOMATED MINT STAMP MACHINE OVERHEAD */}
        <g className="gsap-stamp-press">
          {/* Hydraulic steel shaft */}
          <line x1="0" y1="-80" x2="0" y2="0" stroke="#f43f5e" strokeWidth="4" />
          
          {/* Mold template plate */}
          <polygon points="-18,-6 18,-6 12,0 -12,0" fill="#4c0519" stroke="#fb7185" strokeWidth="1.2" />
          
          {/* Laser sparks at template center */}
          <circle cx="0" cy="-2.5" r="1.5" fill="#fff" />
        </g>

        {/* 3. EMITTED / NEWLY CONSTITUTED ARC GOLDEN COIN */}
        <g className="gsap-coin-emit">
          {/* Coin structure */}
          <circle cx="0" cy="0" r="18" fill="#1e1302" stroke="#f59e0b" strokeWidth="2.2" filter="url(#neon47-glow)" />
          <circle cx="0" cy="0" r="13" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
          
          {/* Stylized ARC logo inside newly minted coins */}
          <path d="M -7,8 L 0,-6 L 7,8" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-4.5" y1="3" x2="4.5" y2="3" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Informational telemetry text labels */}
        <foreignObject x="40" y="160" width="120" height="24">
          <div className="w-full h-full flex flex-col items-center justify-center text-[#f43f5e] font-black text-center" style={{ direction: 'rtl', fontSize: '5.2px', fontFamily: 'system-ui, sans-serif' }}>
            <div>ضرب هفتگی توکن ARC</div>
            <div className="text-rose-400 font-bold" style={{ fontSize: '4.2px', marginTop: '3px' }}>پشتیبانی خزانه مرکزی</div>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 48: Distributed fairly / Between those who participated
export function Slide48FairDistribution({ id = 48 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070502] p-4 rounded-3xl overflow-hidden border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-shoot-all { animation: blast 2s cubic-bezier(0.2, 0, 0.8, 1) infinite; }
              .gsap-user-glow { animation: user-pulse 2s cubic-bezier(0.2, 0, 0.8, 1) infinite; animation-delay: 1.5s; }
              @keyframes blast { 0% { stroke-dashoffset: 40; opacity: 1; filter: drop-shadow(0 0 4px #f59e0b); } 100% { stroke-dashoffset: 0; opacity: 0; filter: drop-shadow(0 0 12px #fcd34d); } }
              @keyframes user-pulse { 0% { filter: drop-shadow(0 0 2px #d97706); stroke: #f59e0b; } 50% { filter: drop-shadow(0 0 10px #fcd34d); stroke: #fde68a; } 100% { filter: drop-shadow(0 0 2px #d97706); stroke: #f59e0b; } }
            `}
          </style>
          <filter id="neon48">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <g stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 35" className="gsap-shoot-all" fill="none" strokeLinecap="round" filter="url(#neon48)">
           <line x1="50" y1="50" x2="50" y2="15" />
           <line x1="50" y1="50" x2="82" y2="38" />
           <line x1="50" y1="50" x2="70" y2="80" />
           <line x1="50" y1="50" x2="30" y2="80" />
           <line x1="50" y1="50" x2="18" y2="38" />
        </g>

        <g stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.3">
           <line x1="50" y1="50" x2="50" y2="15" />
           <line x1="50" y1="50" x2="82" y2="38" />
           <line x1="50" y1="50" x2="70" y2="80" />
           <line x1="50" y1="50" x2="30" y2="80" />
           <line x1="50" y1="50" x2="18" y2="38" />
        </g>

        {/* Central Minting Vault */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#070502" transform="translate(42, 42)">
           <rect x="0" y="0" width="16" height="16" rx="2" />
           <circle cx="8" cy="8" r="4" />
           <circle cx="8" cy="8" r="1.5" fill="#f59e0b" />
        </g>

        {/* 5 Users in Circle */}
        <g stroke="#fbbf24" strokeWidth="1.2" fill="#070502" strokeLinecap="round" className="gsap-user-glow">
           <g transform="translate(44, 4)">
              <circle cx="6" cy="4" r="3" />
              <path d="M 1 12 C 1 8 11 8 11 12" />
           </g>
           <g transform="translate(76, 32)">
              <circle cx="6" cy="4" r="3" />
              <path d="M 1 12 C 1 8 11 8 11 12" />
           </g>
           <g transform="translate(64, 76)">
              <circle cx="6" cy="4" r="3" />
              <path d="M 1 12 C 1 8 11 8 11 12" />
           </g>
           <g transform="translate(24, 76)">
              <circle cx="6" cy="4" r="3" />
              <path d="M 1 12 C 1 8 11 8 11 12" />
           </g>
           <g transform="translate(12, 32)">
              <circle cx="6" cy="4" r="3" />
              <path d="M 1 12 C 1 8 11 8 11 12" />
           </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 49: Each ARC represents real wealth / Public ownership
export function Slide49PublicWealth({ id = 49 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010609] p-4 rounded-3xl overflow-hidden border border-sky-500/20 shadow-[0_0_30px_rgba(14,165,233,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-globe-spin { animation: spin 8s linear infinite; }
              .gsap-arc-center { animation: arc-pulse 2s ease-in-out infinite alternate; }
              @keyframes spin { 100% { transform: rotate(360deg); } }
              @keyframes arc-pulse { 0% { filter: drop-shadow(0 0 5px #f59e0b); stroke: #fbbf24; transform: scale(1); } 100% { filter: drop-shadow(0 0 15px #fde68a); stroke: #fef08a; transform: scale(1.1); } }
            `}
          </style>
          <filter id="neon49">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <g stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.6">
           <line x1="50" y1="50" x2="20" y2="20" />
           <line x1="50" y1="50" x2="80" y2="20" />
           <line x1="50" y1="50" x2="20" y2="80" />
           <line x1="50" y1="50" x2="80" y2="80" />
        </g>

        <g stroke="#38bdf8" strokeWidth="1.2" fill="none" strokeLinejoin="round" opacity="0.8">
           <g transform="translate(10, 10)">
              <path d="M 2 8 L 8 2 L 14 8 M 4 7 L 4 14 L 12 14 L 12 7" />
              <rect x="7" y="10" width="2" height="4" />
           </g>
           <g transform="translate(75, 10)">
              <path d="M 2 10 L 4 6 L 12 6 L 14 10 L 14 14 L 2 14 Z" />
              <circle cx="5" cy="14" r="1.5" />
              <circle cx="11" cy="14" r="1.5" />
           </g>
           <g transform="translate(10, 75)">
              <path d="M 2 4 L 14 4 L 14 14 L 2 14 Z" />
              <path d="M 2 4 L 4 2 L 12 2 L 14 4" />
              <rect x="6" y="8" width="4" height="6" />
           </g>
           <g transform="translate(75, 75)">
              <path d="M 3 2 L 13 2 L 13 6 C 13 12 8 15 8 15 C 8 15 3 12 3 6 Z" />
           </g>
        </g>

        {/* Global Hub/Globe */}
        <g stroke="#0284c7" strokeWidth="1" fill="#010609" className="gsap-globe-spin" style={{ transformOrigin: '50px 50px' }} opacity="0.5">
           <circle cx="50" cy="50" r="25" />
           <ellipse cx="50" cy="50" rx="10" ry="25" />
           <ellipse cx="50" cy="50" rx="25" ry="10" />
           <line x1="25" y1="50" x2="75" y2="50" />
           <line x1="50" y1="25" x2="50" y2="75" />
        </g>

        {/* Central ARC Token containing the 'A' */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#010609" strokeLinejoin="round" className="gsap-arc-center" filter="url(#neon49)" style={{ transformOrigin: '50px 50px' }}>
           <circle cx="50" cy="50" r="12" />
           <circle cx="50" cy="50" r="9" strokeDasharray="2 2" opacity="0.6"/>
           <path d="M 46 54 L 50 45 L 54 54" stroke="#fbbf24"/>
           <line x1="48" y1="51" x2="52" y2="51" stroke="#fbbf24"/>
        </g>
      </svg>
    </div>
  );
}

// Slide 50: A numerical example / Calculate exactly
export function Slide50NumericalExample({ id = 50 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#071110] p-4 rounded-3xl overflow-hidden border border-teal-500/20 shadow-[0_0_30px_rgba(20,184,166,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-calc-glow { animation: c-pulse 3s ease-in-out infinite alternate; }
              @keyframes c-pulse { 0% { filter: drop-shadow(0 0 2px #14b8a6); stroke: #2dd4bf; } 100% { filter: drop-shadow(0 0 12px #5eead4); stroke: #99f6e4; } }
            `}
          </style>
          <filter id="neon50">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Calculator Body */}
        <g stroke="#0f766e" strokeWidth="1.5" fill="#071110" strokeLinejoin="round">
           <rect x="25" y="15" width="50" height="70" rx="4" />
           <line x1="25" y1="40" x2="75" y2="40" />
           
           <rect x="32" y="48" width="8" height="6" rx="1" />
           <rect x="46" y="48" width="8" height="6" rx="1" />
           <rect x="60" y="48" width="8" height="6" rx="1" />

           <rect x="32" y="58" width="8" height="6" rx="1" />
           <rect x="46" y="58" width="8" height="6" rx="1" />
           <rect x="60" y="58" width="8" height="6" rx="1" />

           <rect x="32" y="68" width="8" height="6" rx="1" />
           <rect x="46" y="68" width="8" height="6" rx="1" />
           <rect x="60" y="68" width="8" height="6" rx="1" />
        </g>

        {/* Digital Screen with "0.00x" */}
        <g stroke="#14b8a6" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="gsap-calc-glow" filter="url(#neon50)">
           <rect x="30" y="22" width="40" height="12" rx="1" opacity="0.3"/>
           <rect x="34" y="24" width="4" height="8" rx="1" />
           <circle cx="41" cy="31" r="0.5" strokeWidth="2" />
           <rect x="45" y="24" width="4" height="8" rx="1" />
           <rect x="52" y="24" width="4" height="8" rx="1" />
           <line x1="60" y1="26" x2="64" y2="30" />
           <line x1="64" y1="26" x2="60" y2="30" />
        </g>
      </svg>
    </div>
  );
}

// Slide 51: 1000 USD purchase / How much ARC do you mine?
export function Slide51PurchaseToMining({ id = 51 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07030c] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/25 shadow-[0_0_35px_rgba(217,70,239,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-fuchsia-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Purchase Conversion // Slide 51
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-receipt-bounce-51 { animation: receipt-float-51 3s ease-in-out infinite alternate; }
              .gsap-arrow-flow-51 { animation: flow-dash-51 2s linear infinite; }
              .gsap-token-pulse-51 { animation: token-glow-51 2.5s ease-in-out infinite alternate; }
              @keyframes receipt-float-51 {
                0% { transform: translateY(2px); }
                100% { transform: translateY(-5px); }
              }
              @keyframes flow-dash-51 { to { stroke-dashoffset: -24; } }
              @keyframes token-glow-51 {
                0% { filter: drop-shadow(0 0 4px #ec4899); transform: scale(0.97); }
                100% { filter: drop-shadow(0 0 16px #f43f5e); transform: scale(1.03); }
              }
            `}
          </style>
          <filter id="neon51-fuchsia">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* HUD Grid alignment */}
        <g stroke="#d946ef" strokeWidth="0.5" strokeDasharray="3 8" opacity="0.12">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
        </g>

        {/* 1. LEFT STATION: The Purchase Transaction Document */}
        <g transform="translate(45, 100)">
          <g className="gsap-receipt-bounce-51" style={{ transformOrigin: '0px 0px' }}>
            <rect x="-22" y="-32" width="44" height="64" rx="4" fill="#040108" stroke="#cbd5e1" strokeWidth="1.2" />
            {/* Header invoice receipt lines */}
            <line x1="-14" y1="-22" x2="14" y2="-22" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="-14" y1="-15" x2="4" y2="-15" stroke="#94a3b8" strokeWidth="1" />
            
            {/* Main "$1000" stamp */}
            <rect x="-16" y="-8" width="32" height="16" rx="2" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
            <text x="0" y="2.5" fill="#34d399" fontSize="6.5" fontWeight="black" textAnchor="middle" fontFamily="monospace">$1,000</text>
            
            {/* Dotted lines */}
            <line x1="-14" y1="14" x2="14" y2="14" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="-14" y1="20" x2="8" y2="20" stroke="#94a3b8" strokeWidth="1" />
          </g>
        </g>

        {/* 2. TRANSMISSION HIGHWAY: Algorithmic Fusion Stream */}
        <g fill="none">
          <path d="M 70 100 L 130 100" stroke="#d946ef" strokeWidth="2.5" opacity="0.4" />
          <path d="M 70 100 L 130 100" stroke="#f472b6" strokeWidth="3" strokeDasharray="6 8" className="gsap-arrow-flow-51" />
        </g>

        {/* 3. RIGHT STATION: The Resulting ARC Token Yield */}
        <g transform="translate(150, 100)">
          <g className="gsap-token-pulse-51" filter="url(#neon51-fuchsia)" style={{ transformOrigin: '0px 0px' }}>
            {/* Majestic Core Halo */}
            <circle cx="0" cy="0" r="22" fill="#0c0214" stroke="#d946ef" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="none" stroke="#f472b6" strokeWidth="1" strokeDasharray="2 3" opacity="0.8" />
            
            {/* Glowing "A" logo */}
            <path d="M -6 7 L 0 -8 L 6 7" fill="none" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="-3" y1="1" x2="3" y2="1" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Visual caption keys */}
        <text x="45" y="148" fill="#cbd5e1" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">خرید ملموس روزمره</text>
        <text x="150" y="148" fill="#fb7185" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">استخراج پاداش ARC</text>
      </svg>
    </div>
  );
}
