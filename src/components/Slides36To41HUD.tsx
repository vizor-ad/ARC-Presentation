import React, { useRef } from 'react';

// Slide 36: Just register your purchase/sale information
export function Slide36RegisterPurchase({ id = 36 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020908] p-4 rounded-3xl overflow-hidden border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-scan-beam { animation: scan-pass 2s ease-in-out infinite alternate; }
              .gsap-block-pulse { animation: b-pulse 2.5s ease-in-out infinite alternate; }
              .gsap-data-transfer { animation: flow 1.5s linear infinite; }
              @keyframes scan-pass { 0% { transform: translateY(0px); opacity: 0; } 10% { opacity: 1; filter: drop-shadow(0 0 4px #10b981); } 90% { opacity: 1; filter: drop-shadow(0 0 4px #10b981); } 100% { transform: translateY(20px); opacity: 0; } }
              @keyframes b-pulse { 0% { filter: drop-shadow(0 0 2px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 12px #93c5fd); stroke: #bfdbfe; } }
              @keyframes flow { from { stroke-dashoffset: 16; } to { stroke-dashoffset: 0; } }
            `}
          </style>
        </defs>

        {/* Receipt / Invoice */}
        <g stroke="#94a3b8" strokeWidth="1.5" fill="#020908" strokeLinejoin="round" opacity="0.8">
           <path d="M 20 25 L 45 25 L 45 65 L 40 60 L 35 65 L 30 60 L 25 65 L 20 60 Z" />
           <line x1="25" y1="32" x2="40" y2="32" strokeDasharray="2 2" />
           <line x1="25" y1="38" x2="35" y2="38" />
           <line x1="25" y1="44" x2="38" y2="44" />
           <line x1="25" y1="50" x2="33" y2="50" />
           {/* Barcode area */}
           <line x1="25" y1="56" x2="25" y2="58" />
           <line x1="28" y1="56" x2="28" y2="58" />
           <line x1="30" y1="56" x2="30" y2="58" />
           <line x1="33" y1="56" x2="33" y2="58" />
        </g>

        {/* Scanner / Smartphone Overlay */}
        <g stroke="#a7f3d0" strokeWidth="1" fill="none" opacity="0.6">
           <rect x="15" y="20" width="35" height="35" rx="3" />
           {/* Target corners */}
           <path d="M 20 25 L 20 22 L 23 22" />
           <path d="M 45 25 L 45 22 L 42 22" />
           <path d="M 20 40 L 20 43 L 23 43" />
           <path d="M 45 40 L 45 43 L 42 43" />
        </g>
        
        {/* Animated Laser Scan Line */}
        <line x1="15" y1="22" x2="50" y2="22" stroke="#34d399" strokeWidth="1.5" className="gsap-scan-beam" />

        {/* Data Transfer Flow */}
        <path d="M 45 40 C 60 40 60 50 75 50" stroke="#34d399" strokeWidth="1.5" fill="none" strokeDasharray="4 4" className="gsap-data-transfer" opacity="0.8" />

        {/* Block on Blockchain */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="#020908" strokeLinejoin="round" className="gsap-block-pulse">
           {/* Isometric Block */}
           <path d="M 75 35 L 85 40 L 85 55 L 75 60 L 65 55 L 65 40 Z" />
           <path d="M 75 35 L 75 45 L 85 40 M 75 45 L 65 40 M 75 45 L 75 60" fill="none" />
           <circle cx="75" cy="45" r="2" fill="#60a5fa" />
        </g>

        {/* Blockchain connection lines */}
        <g stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="3 3">
           <line x1="85" y1="47.5" x2="95" y2="42.5" />
           <line x1="65" y1="47.5" x2="55" y2="42.5" />
        </g>
      </svg>
    </div>
  );
}

// Slide 37: And mine ARC cryptocurrency
export function Slide37MineARCToken({ id = 37 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0a0601] p-4 rounded-3xl overflow-hidden border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-arc-massive { animation: massive-glow 3s ease-in-out infinite alternate; }
              .gsap-data-shoot { animation: shoot-in 1.5s cubic-bezier(0.2, 0, 0.8, 1) infinite; }
              @keyframes massive-glow { 0% { filter: drop-shadow(0 0 5px #d97706); transform: scale(1); } 100% { filter: drop-shadow(0 0 25px #fcd34d); stroke: #fde68a; transform: scale(1.05); } }
              @keyframes shoot-in { 0% { stroke-dashoffset: 20; opacity: 1; } 100% { stroke-dashoffset: -20; opacity: 0; } }
            `}
          </style>
          <filter id="neon37">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Left Side: Silhouette of Purchase/Receipt */}
        <g stroke="#94a3b8" strokeWidth="1" fill="none" opacity="0.3">
           <path d="M 5 35 L 20 35 L 20 65 L 17 62 L 13 65 L 9 62 L 5 65 Z" />
           <line x1="8" y1="42" x2="17" y2="42" strokeDasharray="2 2" />
           <line x1="8" y1="48" x2="15" y2="48" strokeDasharray="2 2" />
        </g>

        {/* Data particles flowing into ARC Core */}
        <path d="M 22 50 Q 35 50 40 50" stroke="#f59e0b" strokeWidth="2" fill="none" strokeDasharray="4 8" className="gsap-data-shoot" filter="url(#neon37)" />
        <path d="M 22 40 Q 35 30 46 41" stroke="#fbbf24" strokeWidth="1" fill="none" strokeDasharray="4 8" className="gsap-data-shoot" style={{ animationDelay: '0.5s' }} />
        <path d="M 22 60 Q 35 70 46 59" stroke="#fbbf24" strokeWidth="1" fill="none" strokeDasharray="4 8" className="gsap-data-shoot" style={{ animationDelay: '1s' }} />

        {/* Massive ARC Coin Center */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#0a0601" strokeLinejoin="round" className="gsap-arc-massive" transformOrigin="60px 50px">
           <circle cx="65" cy="50" r="28" />
           <circle cx="65" cy="50" r="23" strokeDasharray="4 4" opacity="0.5" />
           {/* Geometric A inside */}
           <path d="M 52 62 L 65 37 L 78 62" />
           <line x1="57" y1="53" x2="73" y2="53" />
           <circle cx="65" cy="45" r="1.5" fill="#fcd34d" />
        </g>
      </svg>
    </div>
  );
}

// Slide 38: ARC stands for Asset Right Coin / Your right to an asset
export function Slide38ARCAssetRight({ id = 38 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07050e] p-4 rounded-3xl overflow-hidden border border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-shield-rise { animation: shield-glow 3s ease-in-out infinite alternate; }
              @keyframes shield-glow { 0% { filter: drop-shadow(0 0 4px #4f46e5); stroke: #818cf8; transform: translateY(0px); } 100% { filter: drop-shadow(0 0 15px #818cf8); stroke: #c7d2fe; transform: translateY(-5px); } }
            `}
          </style>
          <filter id="neon38">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Contract / Official Document */}
        <g stroke="#6366f1" strokeWidth="1.5" fill="#07050e" strokeLinejoin="round" opacity="0.8">
           <path d="M 25 15 L 60 15 L 75 30 L 75 85 L 25 85 Z" />
           <path d="M 60 15 L 60 30 L 75 30" />
           {/* Document Lines */}
           <line x1="35" y1="35" x2="65" y2="35" />
           <line x1="35" y1="45" x2="60" y2="45" />
           <line x1="35" y1="55" x2="65" y2="55" />
           {/* Signature placeholder */}
           <path d="M 35 75 Q 40 70 42 76 T 48 72" stroke="#818cf8" strokeWidth="1.5" fill="none" strokeDasharray="1 1" />
        </g>

        {/* Legal Shield Seal Emerging from document */}
        <g stroke="#a5b4fc" strokeWidth="1.5" fill="#07050e" strokeLinejoin="round" className="gsap-shield-rise" filter="url(#neon38)">
           <path d="M 65 60 L 80 65 L 80 75 C 80 85 65 95 65 95 C 65 95 50 85 50 75 L 50 65 Z" />
           <path d="M 65 65 L 76 69 L 76 75 C 76 83 65 90 65 90 C 65 90 54 83 54 75 L 54 69 Z" stroke="#818cf8" opacity="0.6" fill="none" />
           {/* Embedded 'A' for ARC */}
           <path d="M 61 80 L 65 72 L 69 80" />
           <line x1="63" y1="77" x2="67" y2="77" />
        </g>
      </svg>
    </div>
  );
}

// Slide 39: ARC is not just an asset / Ownership share
export function Slide39ARCOwnershipShare({ id = 39 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#050b0f] p-4 rounded-3xl overflow-hidden border border-sky-500/20 shadow-[0_0_30px_rgba(14,165,233,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-pie-glow { animation: pie-pulse 3s ease-in-out infinite alternate; }
              .gsap-radial-flow { animation: hub-flow 2s linear infinite; }
              @keyframes pie-pulse { 0% { filter: drop-shadow(0 0 2px #0ea5e9); } 100% { filter: drop-shadow(0 0 12px #38bdf8); stroke: #7dd3fc; } }
              @keyframes hub-flow { from { stroke-dashoffset: 16; } to { stroke-dashoffset: 0; } }
            `}
          </style>
        </defs>

        {/* 6 Storefront/Shop outline icons (30 deg offsets around center) */}
        {/* Using math for coordinates: cx + r*cos, cy + r*sin where r=35 */}
        <g stroke="#0284c7" strokeWidth="1" fill="#050b0f" strokeLinejoin="round" opacity="0.6">
           {/* Store 1: Top (50, 15) */}
           <path d="M 45 10 L 55 10 L 55 18 L 45 18 Z" />
           <path d="M 44 14 L 56 14" />
           <line x1="48" y1="18" x2="48" y2="20" /> <line x1="52" y1="18" x2="52" y2="20" />
           <line x1="45" y1="20" x2="55" y2="20" />

           {/* Store 2: Top Right (80, 32) */}
           <path d="M 75 27 L 85 27 L 85 35 L 75 35 Z" />
           <path d="M 74 31 L 86 31" />
           <line x1="78" y1="35" x2="78" y2="37" /> <line x1="82" y1="35" x2="82" y2="37" />
           <line x1="75" y1="37" x2="85" y2="37" />

           {/* Store 3: Bottom Right (80, 68) */}
           <path d="M 75 63 L 85 63 L 85 71 L 75 71 Z" />
           <path d="M 74 67 L 86 67" />
           <line x1="78" y1="71" x2="78" y2="73" /> <line x1="82" y1="71" x2="82" y2="73" />
           <line x1="75" y1="73" x2="85" y2="73" />

           {/* Store 4: Bottom (50, 85) */}
           <path d="M 45 80 L 55 80 L 55 88 L 45 88 Z" />
           <path d="M 44 84 L 56 84" />
           <line x1="48" y1="88" x2="48" y2="90" /> <line x1="52" y1="88" x2="52" y2="90" />
           <line x1="45" y1="90" x2="55" y2="90" />

           {/* Store 5: Bottom Left (20, 68) */}
           <path d="M 15 63 L 25 63 L 25 71 L 15 71 Z" />
           <path d="M 14 67 L 26 67" />
           <line x1="18" y1="71" x2="18" y2="73" /> <line x1="22" y1="71" x2="22" y2="73" />
           <line x1="15" y1="73" x2="25" y2="73" />

           {/* Store 6: Top Left (20, 32) */}
           <path d="M 15 27 L 25 27 L 25 35 L 15 35 Z" />
           <path d="M 14 31 L 26 31" />
           <line x1="18" y1="35" x2="18" y2="37" /> <line x1="22" y1="35" x2="22" y2="37" />
           <line x1="15" y1="37" x2="25" y2="37" />
        </g>

        {/* Connecting Data paths */}
        <g stroke="#0ea5e9" strokeWidth="1" strokeDasharray="4 4" className="gsap-radial-flow" opacity="0.6">
           <line x1="50" y1="30" x2="50" y2="20" />
           <line x1="68" y1="40" x2="76" y2="35" />
           <line x1="68" y1="60" x2="76" y2="65" />
           <line x1="50" y1="70" x2="50" y2="80" />
           <line x1="32" y1="60" x2="24" y2="65" />
           <line x1="32" y1="40" x2="24" y2="35" />
        </g>

        {/* Central Pie Chart / Ownership Core */}
        <g stroke="#38bdf8" strokeWidth="1.5" fill="#050b0f" strokeLinejoin="round" className="gsap-pie-glow">
           <circle cx="50" cy="50" r="18" />
           <path d="M 50 32 A 18 18 0 0 1 68 50 L 50 50 Z" fill="#0284c7" fillOpacity="0.3" stroke="#7dd3fc" />
           {/* Slices */}
           <line x1="50" y1="50" x2="38" y2="62" />
           <line x1="50" y1="50" x2="35" y2="40" />
           <circle cx="50" cy="50" r="2" fill="#38bdf8" />
        </g>
      </svg>
    </div>
  );
}

// Slide 40: ARC unit value today / Increasing
export function Slide40ARCUnitValue({ id = 40 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020b08] p-4 rounded-3xl overflow-hidden border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-trend-draw { animation: dash-draw 3s ease-out forwards; stroke-dasharray: 100; stroke-dashoffset: 100; }
              .gsap-100k-glow { animation: boom 3s ease-in-out infinite alternate; animation-delay: 2s; }
              @keyframes dash-draw { to { stroke-dashoffset: 0; } }
              @keyframes boom { 0% { filter: drop-shadow(0 0 4px #22c55e); transform: scale(1); } 100% { filter: drop-shadow(0 0 16px #4ade80); transform: scale(1.05); } }
            `}
          </style>
          <filter id="neon40">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Clean Bar Chart Background */}
        <g stroke="#334155" strokeWidth="1" fill="none" strokeDasharray="2 2" opacity="0.5">
           <line x1="15" y1="80" x2="85" y2="80" strokeDasharray="none" strokeWidth="1.5" />
           <line x1="15" y1="60" x2="85" y2="60" />
           <line x1="15" y1="40" x2="85" y2="40" />
           <line x1="15" y1="20" x2="85" y2="20" />
        </g>
        
        {/* Bars */}
        <g stroke="#16a34a" strokeWidth="6" strokeLinecap="square" opacity="0.3">
           <line x1="25" y1="80" x2="25" y2="70" />
           <line x1="40" y1="80" x2="40" y2="55" />
           <line x1="55" y1="80" x2="55" y2="45" />
        </g>

        {/* Upward Trend Line */}
        <polyline points="15,75 25,68 40,50 55,40 75,25" stroke="#4ade80" strokeWidth="2" fill="none" strokeLinejoin="round" className="gsap-trend-draw" />

        {/* Final Vertex glowing ARC coin with "100k" outline */}
        <g transformOrigin="75px 25px" className="gsap-100k-glow" filter="url(#neon40)">
           <circle cx="75" cy="25" r="14" fill="#020b08" stroke="#4ade80" strokeWidth="1.5" />
           {/* "100k" visually mapped with lines instead of text */}
           <g stroke="#a7f3d0" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(64, 21)">
              {/* 1 */}
              <line x1="3" y1="2" x2="3" y2="8" />
              {/* 0 */}
              <rect x="5" y="2" width="3" height="6" rx="1" />
              {/* 0 */}
              <rect x="10" y="2" width="3" height="6" rx="1" />
              {/* K */}
              <line x1="15" y1="2" x2="15" y2="8" />
              <line x1="19" y1="2" x2="15" y2="5" />
              <line x1="15" y1="5" x2="19" y2="8" />
           </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 41: How does this platform work? / Cycle of daily routine
export function Slide41PlatformHowItWorks({ id = 41 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07040e] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.15)] animate-fade-in">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-loop-arr { animation: arr-spin 4s linear infinite; transform-origin: 50px 50px; }
              .gsap-icon-fade-1 { animation: cycle-op-1 6s infinite; transform-origin: 50px 18px; }
              .gsap-icon-fade-2 { animation: cycle-op-2 6s infinite; animation-delay: 2s; transform-origin: 76px 72px; }
              .gsap-icon-fade-3 { animation: cycle-op-3 6s infinite; animation-delay: 4s; transform-origin: 24px 72px; }
              
              @keyframes arr-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              
              @keyframes cycle-op-1 {
                0%, 20% { opacity: 1; filter: drop-shadow(0 0 8px #e879f9); stroke: #f0abfc; transform: scale(1.1); }
                33.33%, 100% { opacity: 0.35; filter: none; stroke: #a855f7; transform: scale(1); }
              }
              @keyframes cycle-op-2 {
                0%, 20% { opacity: 1; filter: drop-shadow(0 0 8px #e879f9); stroke: #f0abfc; transform: scale(1.1); }
                33.33%, 100% { opacity: 0.35; filter: none; stroke: #a855f7; transform: scale(1); }
              }
              @keyframes cycle-op-3 {
                0%, 20% { opacity: 1; filter: drop-shadow(0 0 8px #e879f9); stroke: #f0abfc; transform: scale(1.1); }
                33.33%, 100% { opacity: 0.35; filter: none; stroke: #a855f7; transform: scale(1); }
              }
            `}
          </style>
        </defs>

        {/* Circular Loop Background Arrows */}
        <g stroke="#701a75" strokeWidth="1.5" fill="none" strokeDasharray="10 15" className="gsap-loop-arr">
           <circle cx="50" cy="50" r="30" />
        </g>
        <g stroke="#c084fc" fill="#c084fc" className="gsap-loop-arr">
           <polygon points="50,18 54,20 50,22" />
           <polygon points="82,50 80,46 78,50" />
           <polygon points="50,82 46,80 50,78" />
           <polygon points="18,50 20,54 22,50" />
        </g>

        {/* Top: Weekly Calendar (Days cycle) - Rendered with absolute positions */}
        <g stroke="#a855f7" strokeWidth="1.5" fill="#07040e" strokeLinejoin="round" className="gsap-icon-fade-1">
           <rect x="42" y="10" width="16" height="16" rx="2" />
           <line x1="42" y1="15" x2="58" y2="15" />
           <line x1="46" y1="8" x2="46" y2="12" />
           <line x1="54" y1="8" x2="54" y2="12" />
           {/* Dots for days */}
           <circle cx="46" cy="19" r="0.5" /> 
           <circle cx="50" cy="19" r="0.5" /> 
           <circle cx="54" cy="19" r="0.5" />
           <circle cx="46" cy="23" r="0.5" /> 
           <circle cx="50" cy="23" r="0.5" fill="#f0abfc" stroke="none" />
        </g>

        {/* Bottom Right: Shopping Cart - Rendered with absolute positions */}
        <g stroke="#a855f7" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="gsap-icon-fade-2">
           <path d="M 68 65 L 71 65 L 73 75 L 83 75 L 84 68 L 72 68" />
           <circle cx="74" cy="79" r="1.5" />
           <circle cx="81" cy="79" r="1.5" />
        </g>

        {/* Bottom Left: ARC Coin - Rendered with absolute positions */}
        <g stroke="#a855f7" strokeWidth="1.5" fill="#07040e" strokeLinejoin="round" className="gsap-icon-fade-3">
           <circle cx="24" cy="72" r="8" />
           <path d="M 20 75 L 24 68 L 28 75" />
           <line x1="22" y1="72" x2="26" y2="72" />
        </g>

        {/* Center: A glowing sync emblem */}
        <circle cx="50" cy="50" r="4" fill="none" stroke="#e879f9" strokeWidth="1.5" strokeDasharray="2 2" className="gsap-loop-arr" />
      </svg>
    </div>
  );
}
