import React, { useRef } from 'react';

// Slide 6: A platform that makes you an owner / with every purchase
export function Slide6PlatformOwnership({ id = 6 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010912] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_50px_rgba(16,185,129,0.18)]">
      {/* Background radial atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#051e12_1px,transparent_1px),linear-gradient(to_bottom,#051e12_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-dash-transfer { animation: path-flow-6 1.8s linear infinite; }
              .gsap-cart-bob { animation: bob-6 2.5s ease-in-out infinite alternate; }
              .gsap-crown-glow-breath { animation: crown-breath 2s ease-in-out infinite alternate; }
              .gsap-network-pulse { animation: net-pulse 2s ease-in-out infinite; }
              
              .gsap-purchasing-particle { animation: flow-purchasing 2.2s linear infinite; }
              .gsap-purchasing-particle-2 { animation: flow-purchasing 2.2s linear infinite; animation-delay: 1.1s; }

              @keyframes path-flow-6 { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
              @keyframes bob-6 { 0% { transform: translate(14px, 52px) translateY(-1.5px); } 100% { transform: translate(14px, 52px) translateY(1.5px); } }
              @keyframes crown-breath { 0% { filter: drop-shadow(0 0 2px #34d399); } 100% { filter: drop-shadow(0 0 10px #10b981) drop-shadow(0 0 3px #059669); } }
              @keyframes net-pulse {
                0% { r: 1.5; opacity: 1; }
                100% { r: 6; opacity: 0; }
              }
              @keyframes flow-purchasing {
                0% { transform: translate(15px, 52px); opacity: 0; scale: 0.8; }
                12% { opacity: 1; }
                80% { opacity: 1; }
                100% { transform: translate(50px, 55px); opacity: 0; scale: 0.4; }
              }
            `}
          </style>
          
          <filter id="neon6-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="crown-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="60%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>

          <linearGradient id="base-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#062217" />
            <stop offset="100%" stopColor="#010604" />
          </linearGradient>
        </defs>

        {/* Ambient background orbital coordinate decorations */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#0e2a1b" strokeWidth="0.5" opacity="0.6" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="1 4" opacity="0.25" />

        {/* Transition Bridge - Flows purchase value into centralized platform database (center) */}
        <path d="M 16 52 Q 33 42, 50 55" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" fill="none" className="gsap-dash-transfer" opacity="0.7" />
        <path d="M 84 52 Q 67 42, 50 55" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" fill="none" className="gsap-dash-transfer" opacity="0.7" style={{ animationDirection: 'reverse' }} />

        {/* Moving transaction value particles */}
        <circle cx="0" cy="0" r="1.2" fill="#38bdf8" className="gsap-purchasing-particle" filter="url(#neon6-glow)" />
        <circle cx="0" cy="0" r="1.2" fill="#38bdf8" className="gsap-purchasing-particle-2" filter="url(#neon6-glow)" />

        {/* Decentralized Network Connection Lines (GSAP targets crown-line) */}
        <g opacity="0.75">
          <line className="crown-line" x1="20" y1="28" x2="36" y2="40" stroke="#10b981" strokeWidth="0.8" strokeDasharray="2 2" />
          <line className="crown-line" x1="80" y1="28" x2="64" y2="40" stroke="#10b981" strokeWidth="0.8" strokeDasharray="2 2" />
          <line className="crown-line" x1="18" y1="52" x2="28" y2="58" stroke="#10b981" strokeWidth="0.8" />
          <line className="crown-line" x1="82" y1="52" x2="72" y2="58" stroke="#10b981" strokeWidth="0.8" />
          <line className="crown-line" x1="50" y1="58" x2="50" y2="35" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 2" />
        </g>

        {/* Decentralized Web User Nodes (GSAP targets user-dot circles) */}
        <g filter="url(#neon6-glow)">
          <circle className="user-dot" cx="20" cy="28" r="2.2" fill="#010c1e" stroke="#0ea5e9" strokeWidth="1.2" />
          <circle className="user-dot" cx="80" cy="28" r="2.2" fill="#010c1e" stroke="#0ea5e9" strokeWidth="1.2" />
          <circle className="user-dot" cx="18" cy="52" r="2.2" fill="#010c1e" stroke="#10b981" strokeWidth="1.2" />
          <circle className="user-dot" cx="82" cy="52" r="2.2" fill="#010c1e" stroke="#10b981" strokeWidth="1.2" />
          
          <circle cx="20" cy="28" r="0.8" fill="#0ea5e9" />
          <circle cx="80" cy="28" r="0.8" fill="#0ea5e9" />
          <circle cx="18" cy="52" r="0.8" fill="#10b981" />
          <circle cx="82" cy="52" r="0.8" fill="#10b981" />
        </g>

        {/* LEFT CLIENT REPRESENTATION: Shopping Cart (GSAP bobs) */}
        <g stroke="#38bdf8" strokeWidth="1.2" fill="none" strokeLinejoin="round" strokeLinecap="round" filter="url(#neon6-glow)" className="gsap-cart-bob" transform="translate(14, 52)">
          {/* Detailed technological shopping basket model */}
          <path d="M -6 -4 L -3 -4 M -3 -4 L -1.5 1 L 3.5 1 L 5 -3 M -3 -4 M -1.5 -1 L 4.5 -1" strokeWidth="0.8" />
          <path d="M -1.5 1 L 3.5 1 A 1.5 1.5 0 0 0 5 -0.5 M -5 -5 L -6 -5" />
          <circle cx="-1" cy="2.5" r="0.8" fill="#38bdf8" stroke="none" />
          <circle cx="3" cy="2.5" r="0.8" fill="#38bdf8" stroke="none" />
          {/* Centered network pulsing ring around local coordinate (0,0) */}
          <circle cx="0" cy="0" r="1.5" className="gsap-network-pulse" stroke="#38bdf8" strokeWidth="0.5" fill="none" />
        </g>

        {/* RIGHT CLIENT REPRESENTATION: Digital Share Certificate */}
        <g stroke="#10b981" strokeWidth="1.2" fill="none" strokeLinejoin="round" strokeLinecap="round" filter="url(#neon6-glow)" transform="translate(86, 52)">
          {/* Detail holographic stock paper certificate */}
          <rect x="-4" y="-5.5" width="8" height="11" rx="1" fill="#020906" stroke="#10b981" strokeWidth="1" />
          <line x1="-2.5" y1="-2.5" x2="2.5" y2="-2.5" stroke="#10b981" strokeWidth="0.6" />
          <line x1="-2.5" y1="-0.5" x2="1" y2="-0.5" stroke="#10b981" strokeWidth="0.6" />
          <line x1="-2.5" y1="1.5" x2="0" y2="1.5" stroke="#10b981" strokeWidth="0.6" />
          <path d="M -1.5 3.5 Q 0 2 1.5 3.5" stroke="#34d399" strokeWidth="0.6" />
          {/* Pulsing ring around local coordinate (0,0) */}
          <circle cx="0" cy="0" r="1.5" className="gsap-network-pulse" stroke="#10b981" strokeWidth="0.5" fill="none" />
        </g>

        {/* CENTER HIGH-TECH PLATFORM CORE */}
        <g>
          {/* Main platform base motherboard (GSAP scale/y enters platform-base) */}
          <rect className="platform-base" x="25" y="55" width="50" height="15" rx="3.5" fill="url(#base-grad)" stroke="#059669" strokeWidth="1.4" filter="url(#neon6-glow)" />
          {/* Decorative integrated circuits tracks on base */}
          <g stroke="#10b981" strokeWidth="0.6" opacity="0.7">
            <line x1="30" y1="62" x2="42" y2="62" strokeLinecap="round" />
            <circle cx="42" cy="62" r="0.6" fill="#10b981" />
            <line x1="70" y1="62" x2="58" y2="62" strokeLinecap="round" />
            <circle cx="58" cy="62" r="0.6" fill="#10b981" />
            <line x1="50" y1="66" x2="50" y2="61" strokeLinecap="round" />
          </g>

          {/* Majestic Glowing Ownership Crown - hovering above base (GSAP scale-glow interactive polygon.crown) */}
          <g className="gsap-crown-glow-breath" transform="translate(50, 42)">
            <polygon className="crown" points="-14,8 -11,-4 -6,2 0,-10 6,2 11,-4 14,8" fill="url(#crown-grad)" stroke="#34d399" strokeWidth="1.5" strokeLinejoin="round" filter="url(#neon6-glow)" />
            {/* Crown visual luxury gems on tips */}
            <circle cx="-11" cy="-4" r="1.0" fill="#fff" filter="url(#neon6-glow)" />
            <circle cx="0" cy="-10" r="1.0" fill="#fff" filter="url(#neon6-glow)" />
            <circle cx="11" cy="-4" r="1.0" fill="#fff" filter="url(#neon6-glow)" />
            
            {/* Center crown emerald core symbol */}
            <circle cx="0" cy="2" r="2" fill="none" stroke="#fff" strokeWidth="0.8" />
            <line x1="0" y1="0" x2="0" y2="4" stroke="#fff" strokeWidth="0.8" />
            <line x1="-2" y1="2" x2="2" y2="2" stroke="#fff" strokeWidth="0.8" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 7: E.g. Amazon / with every purchase, a piece of Amazon shares becomes yours
export function Slide7AmazonShare({ id = 7 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010309] p-4 rounded-3xl overflow-hidden border border-amber-500/25 shadow-[0_0_40px_rgba(245,158,11,0.14)] animate-fade-in">
      {/* Background cyber grid decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#110b03_1px,transparent_1px),linear-gradient(to_bottom,#110b03_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon7-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="neon7-glow-fuchsia" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="box-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffedd5" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="share-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbcfe8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#db2777" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Outer concentric technical layouts */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#100a16" strokeWidth="0.5" opacity="0.6" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#fb923c" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.2" />

        {/* 1. AMAZON COURIER CARGO BOX (Top) */}
        <g>
          {/* Main Container of purchase box */}
          <rect className="amazon-box" x="33" y="14" width="34" height="23" rx="4" fill="url(#box-grad)" stroke="#fb923c" strokeWidth="1.4" filter="url(#neon7-glow)" />
          
          {/* Parcel closure tapes / graphic details */}
          <path d="M 33 22 L 67 22" stroke="#ea580c" strokeWidth="0.8" opacity="0.4" />
          <path d="M 50 14 L 50 37" stroke="#fb923c" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
          
          {/* Amazon custom smile curvy vector */}
          <path d="M 43 27 Q 50 32 57 27" fill="none" stroke="#fb923c" strokeWidth="1.5" strokeLinecap="round" />
          <polygon points="57,27 55,24 58,25" fill="#fb923c" />
          
          {/* Symmetrical technical bracket corners inside box */}
          <path d="M 36 17 L 38 17 M 36 17 L 36 19" stroke="#fb923c" strokeWidth="0.6" opacity="0.7" />
          <path d="M 64 17 L 62 17 M 64 17 L 64 19" stroke="#fb923c" strokeWidth="0.6" opacity="0.7" />

          {/* Buying details & pricing text */}
          <text className="amazon-label" x="50" y="33" fill="#fdba74" fontSize="2.8" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'monospace' }}>AMZN</text>
        </g>

        {/* 2. VALUE DISTRIBUTION PIPELINE ARROW (Middle) */}
        <g>
          {/* The visual vector path */}
          <line className="arrow-down" x1="50" y1="37" x2="50" y2="61" stroke="#fb923c" strokeWidth="1.4" strokeDasharray="3 3" />
          
          {/* Glowing pulse core along the line */}
          <circle cx="50" cy="49" r="1.6" fill="#facc15" filter="url(#neon7-glow)" />
          
          {/* Glowing arrowhead */}
          <polygon points="50,61 47.5,57.5 52.5,57.5" fill="#fb923c" />
        </g>

        {/* 3. SHINY FRACTIONAL SHARE CERTIFICATE (Bottom) */}
        <g>
          {/* Certificate Container */}
          <rect className="share-box" x="25" y="61" width="50" height="25" rx="5" fill="url(#share-grad)" stroke="#ec4899" strokeWidth="1.4" filter="url(#neon7-glow-fuchsia)" />
          
          {/* Symmetrical border decals on certificate */}
          <rect x="27.5" y="63.5" width="45" height="20" rx="3" fill="none" stroke="#fbcfe8" strokeWidth="0.5" opacity="0.25" strokeDasharray="3 2" />
          
          {/* Tech crosshairs / registration marks on corners */}
          <circle cx="27.5" cy="63.5" r="1.2" fill="none" stroke="#ec4899" strokeWidth="0.6" opacity="0.5" />
          <circle cx="72.5" cy="63.5" r="1.2" fill="none" stroke="#ec4899" strokeWidth="0.6" opacity="0.5" />
          <circle cx="27.5" cy="83.5" r="1.2" fill="none" stroke="#ec4899" strokeWidth="0.6" opacity="0.5" />
          <circle cx="72.5" cy="83.5" r="1.2" fill="none" stroke="#ec4899" strokeWidth="0.6" opacity="0.5" />

          {/* Certificate Content - rendered perfectly with foreignObject */}
          <foreignObject className="share-label" x="25" y="67" width="50" height="10">
            <div className="w-full h-full flex items-center justify-center text-[#fbcfe8] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              مالکیت کسرى از سهم
            </div>
          </foreignObject>
          
          {/* Golden division share ratio highlighting ownership */}
          <g fill="#fdf2f8" transform="translate(36, 75)" opacity="0.9">
            <circle cx="14" cy="4" r="2.8" fill="#fb7185" filter="url(#neon7-glow)" />
            <text x="14" y="5.0" fill="#fff" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">%</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 8: Real, guaranteed, transparent and weekly
export function Slide8ShieldCheck({ id = 8 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020b0c] p-4 rounded-3xl overflow-hidden border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-shield-pulse { animation: shield-glow 2s ease-in-out infinite alternate; }
              .gsap-mag-wobble { animation: mag-wobble 3s ease-in-out infinite alternate; transform-origin: 50px 55px; }
              @keyframes shield-glow { 0% { filter: drop-shadow(0 0 2px #059669); } 100% { filter: drop-shadow(0 0 12px #34d399); } }
              @keyframes mag-wobble { 0% { transform: rotate(-15deg); } 100% { transform: rotate(15deg); } }
            `}
          </style>
          <filter id="neon8">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Background Calendar / Time / Weekly (Perfectly symmetrical and centered) */}
        <g stroke="#475569" strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity="0.5">
           <rect x="25" y="15" width="50" height="40" rx="3" />
           <line x1="25" y1="30" x2="75" y2="30" strokeLinecap="square" />
           {/* Rings symmetrical */}
           <line x1="35" y1="10" x2="35" y2="20" strokeLinecap="round" />
           <line x1="65" y1="10" x2="65" y2="20" strokeLinecap="round" />
           {/* Grid layout inside calendar properly centered */}
           <rect x="33" y="37" width="4" height="4" />
           <rect x="43" y="37" width="4" height="4" />
           <rect x="53" y="37" width="4" height="4" />
           <rect x="63" y="37" width="4" height="4" />
           <rect x="33" y="47" width="4" height="4" />
           <rect x="43" y="47" width="4" height="4" fill="#64748b" /> {/* Highlight a day */}
        </g>

        {/* Foreground Shield (Guaranteed) - Closed Z Path perfectly symmetrical */}
        <g stroke="#10b981" strokeWidth="1.5" fill="#022c22" strokeLinejoin="round" className="gsap-shield-pulse">
           <path d="M 50 30 L 75 42 L 75 62 C 75 80 50 95 50 95 C 50 95 25 80 25 62 L 25 42 Z" />
        </g>

        {/* Inside Shield: Magnifying Glass (Transparent) Centered completely */}
        <g stroke="#22d3ee" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#neon8)" className="gsap-mag-wobble">
           <circle cx="46" cy="55" r="8" />
           {/* Thicker handle line mimicking reality */}
           <line x1="52" y1="61" x2="62" y2="71" strokeWidth="2.5" />
           {/* Little glare on glass perfectly bounded */}
           <path d="M 42 52 Q 44 50 47 50" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

// Slide 9: Blockchain / Perspective Cubes
export function Slide9BlockchainNodes({ id = 9 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#05020b] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/25 shadow-[0_0_50px_rgba(217,70,239,0.18)]">
      {/* Background cyber grid decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.08)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f071a_1px,transparent_1px),linear-gradient(to_bottom,#0f071a_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon9-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <linearGradient id="block-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fdf4ff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-flow-nodes-1 { animation: pulse-node-f 2.2s linear infinite; }
              .gsap-flow-nodes-2 { animation: pulse-node-f 2.2s linear infinite; animation-delay: 1.1s; }
              @keyframes pulse-node-f {
                0% { transform: translate(18px, 50px); opacity: 0; scale: 0.8; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(50px, 50px); opacity: 0; scale: 0.6; }
              }
            `}
          </style>
        </defs>

        {/* Concentric high tech decoration circles */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#1c112e" strokeWidth="0.5" opacity="0.6" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#d946ef" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.25" />

        {/* Connecting Chains / Cables with class 'line.connector' */}
        <line className="connector" x1="18" y1="50" x2="50" y2="50" stroke="#f0abfc" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.8" />
        <line className="connector" x1="50" y1="50" x2="82" y2="50" stroke="#f0abfc" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.8" />

        {/* Real-time validating transaction impulses propagating */}
        <g fill="#f0abfc" stroke="none" filter="url(#neon9-glow)">
          <circle cx="0" cy="0" r="1.3" className="gsap-flow-nodes-1" />
          <circle cx="0" cy="0" r="1.3" className="gsap-flow-nodes-2" />
        </g>

        {/* BLOCK 1: NODE ALPHA (Left side) */}
        <g>
          <rect className="block" x="8" y="32" width="20" height="36" rx="4.5" fill="url(#block-grad)" stroke="#d946ef" strokeWidth="1.4" filter="url(#neon9-glow)" />
          {/* Internal hash chip layout */}
          <rect x="12" y="36" width="12" height="12" rx="2" fill="#2e0530" stroke="#f5d0fe" strokeWidth="0.8" opacity="0.7" />
          <line x1="18" y1="38" x2="18" y2="46" stroke="#f5d0fe" strokeWidth="1" strokeLinecap="round" />
          <line x1="14" y1="42" x2="22" y2="42" stroke="#f5d0fe" strokeWidth="1" strokeLinecap="round" />
          <circle cx="18" cy="42" r="1" fill="#fff" />
          
          <foreignObject className="block-label" x="8" y="54" width="20" height="8">
            <div className="w-full h-full flex items-center justify-center text-[#f5d0fe] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              گره ۱
            </div>
          </foreignObject>
          <text x="18" y="64" fill="#d946ef" fontSize="1.8" fontWeight="medium" textAnchor="middle" style={{ fontFamily: 'monospace' }} opacity="0.8">01_VAL</text>
        </g>

        {/* BLOCK 2: NODE BETA (Center block) */}
        <g>
          <rect className="block" x="40" y="32" width="20" height="36" rx="4.5" fill="url(#block-grad)" stroke="#d946ef" strokeWidth="1.4" filter="url(#neon9-glow)" />
          {/* Internal hash chip layout */}
          <rect x="44" y="36" width="12" height="12" rx="2" fill="#2e0530" stroke="#f5d0fe" strokeWidth="0.8" opacity="0.7" />
          <line x1="50" y1="38" x2="50" y2="46" stroke="#f5d0fe" strokeWidth="1" strokeLinecap="round" />
          <line x1="46" y1="42" x2="54" y2="42" stroke="#f5d0fe" strokeWidth="1" strokeLinecap="round" />
          <circle cx="50" cy="42" r="1" fill="#fff" />

          <foreignObject className="block-label" x="40" y="54" width="20" height="8">
            <div className="w-full h-full flex items-center justify-center text-[#f5d0fe] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              گره ۲
            </div>
          </foreignObject>
          <text x="50" y="64" fill="#d946ef" fontSize="1.8" fontWeight="medium" textAnchor="middle" style={{ fontFamily: 'monospace' }} opacity="0.8">02_VAL</text>
        </g>

        {/* BLOCK 3: NODE GAMMA (Right block) */}
        <g>
          <rect className="block" x="72" y="32" width="20" height="36" rx="4.5" fill="url(#block-grad)" stroke="#d946ef" strokeWidth="1.4" filter="url(#neon9-glow)" />
          {/* Internal hash chip layout */}
          <rect x="76" y="36" width="12" height="12" rx="2" fill="#2e0530" stroke="#f5d0fe" strokeWidth="0.8" opacity="0.7" />
          <line x1="82" y1="38" x2="82" y2="46" stroke="#f5d0fe" strokeWidth="1" strokeLinecap="round" />
          <line x1="78" y1="42" x2="86" y2="42" stroke="#f5d0fe" strokeWidth="1" strokeLinecap="round" />
          <circle cx="82" cy="42" r="1" fill="#fff" />

          <foreignObject className="block-label" x="72" y="54" width="20" height="8">
            <div className="w-full h-full flex items-center justify-center text-[#f5d0fe] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.4px', fontFamily: 'system-ui, sans-serif' }}>
              گره ۳
            </div>
          </foreignObject>
          <text x="82" y="64" fill="#d946ef" fontSize="1.8" fontWeight="medium" textAnchor="middle" style={{ fontFamily: 'monospace' }} opacity="0.8">03_VAL</text>
        </g>
      </svg>
    </div>
  );
}

// Slide 10: Surface View vs Depth
export function Slide10BitcoinIceberg({ id = 10 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#080402] p-4 rounded-3xl overflow-hidden border border-yellow-600/20 shadow-[0_0_40px_rgba(202,138,4,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-btc-float { animation: float 3s ease-in-out infinite alternate; }
              .gsap-server-blink { animation: blink 1s steps(2) infinite; }
              .gsap-gear-rot { animation: gears 6s linear infinite; transform-origin: 50px 70px; }
              .gsap-net-flow { animation: net-flow 2s linear infinite; }
              @keyframes float { 0% { transform: translateY(-2px); } 100% { transform: translateY(2px); filter: drop-shadow(0 0 6px #facc15); } }
              @keyframes blink { 0%, 100% { fill: none; } 50% { fill: #38bdf8; } }
              @keyframes gears { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes net-flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
            `}
          </style>
          <filter id="neon10">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* The Waterline (Surface vs Depth divider at y=40, subtle wave) */}
        <path d="M 0 40 Q 25 35 50 40 T 100 40" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" fill="none" strokeLinecap="round" opacity="0.6" />

        {/* TOP: Simple Bitcoin Icon (Surface) exactly centered above the line */}
        <g className="gsap-btc-float">
          <circle cx="50" cy="20" r="10" fill="#080402" stroke="#facc15" strokeWidth="1.5" />
          <path d="M 47 13 L 47 27 M 47 13 L 52 13 A 3 3 0 0 1 52 20 L 47 20 M 52 20 A 3 3 0 0 1 52 27 L 47 27 M 49 10 L 49 13 M 52 10 L 52 13 M 49 27 L 49 30 M 52 27 L 52 30" fill="none" stroke="#facc15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* BOTTOM: Dense Infrastructure (Depth) strictly aligned to grid under y=40 */}
        <g strokeLinecap="round" strokeLinejoin="round">
          
          {/* Server Rack 1 (Left: center x=25) */}
          <g stroke="#94a3b8" strokeWidth="1.5" fill="none">
            <rect x="15" y="55" width="20" height="30" rx="2" />
            <line x1="15" y1="65" x2="35" y2="65" />
            <line x1="15" y1="75" x2="35" y2="75" />
            {/* Blinking lights */}
            <circle cx="20" cy="60" r="1" className="gsap-server-blink" />
            <circle cx="20" cy="70" r="1" className="gsap-server-blink" style={{ animationDelay: '0.3s' }} />
            <circle cx="20" cy="80" r="1" className="gsap-server-blink" style={{ animationDelay: '0.6s' }} />
          </g>

          {/* Server Rack 2 (Right: center x=75) */}
          <g stroke="#94a3b8" strokeWidth="1.5" fill="none">
            <rect x="65" y="55" width="20" height="30" rx="2" />
            <line x1="65" y1="65" x2="85" y2="65" />
            <line x1="65" y1="75" x2="85" y2="75" />
            {/* Blinking lights */}
            <circle cx="70" cy="60" r="1" className="gsap-server-blink" style={{ animationDelay: '0.2s' }} />
            <circle cx="70" cy="70" r="1" className="gsap-server-blink" style={{ animationDelay: '0.8s' }} />
            <circle cx="70" cy="80" r="1" className="gsap-server-blink" style={{ animationDelay: '0.5s' }} />
          </g>

          {/* Core Crypto Node / Gears (Center x=50, y=70) meticulously centered, no transforms */}
          <g stroke="#cbd5e1" strokeWidth="1.5" fill="none">
            <circle cx="50" cy="70" r="8" />
            <circle cx="50" cy="70" r="3" />
            <g className="gsap-gear-rot">
              <line x1="50" y1="58" x2="50" y2="62" />
              <line x1="50" y1="78" x2="50" y2="82" />
              <line x1="38" y1="70" x2="42" y2="70" />
              <line x1="58" y1="70" x2="62" y2="70" />
              <line x1="41.5" y1="61.5" x2="44.3" y2="64.3" />
              <line x1="58.5" y1="78.5" x2="55.7" y2="75.7" />
              <line x1="58.5" y1="61.5" x2="55.7" y2="64.3" />
              <line x1="41.5" y1="78.5" x2="44.3" y2="75.7" />
            </g>
          </g>

          {/* Connectors with cleanly joined horizontal paths */}
          <line x1="35" y1="70" x2="42" y2="70" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="65" y1="70" x2="58" y2="70" stroke="#94a3b8" strokeWidth="1.5" />
          
          {/* Data Packets flowing through the mesh seamlessly */}
          <path d="M 25 55 L 25 45 L 75 45 L 75 55" stroke="#38bdf8" strokeWidth="1.5" fill="none" strokeDasharray="4 8" className="gsap-net-flow" opacity="0.6" />
          <path d="M 25 85 L 25 90 L 75 90 L 75 85" stroke="#38bdf8" strokeWidth="1.5" fill="none" strokeDasharray="4 8" className="gsap-net-flow" opacity="0.6" style={{ animationDirection: 'reverse' }} />
        </g>
      </svg>
    </div>
  );
}
