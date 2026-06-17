import React, { useRef } from 'react';

// Slide 11: Let’s simplify Blockchain / A chain of interconnected blocks
export function Slide11BlockchainSimplified({ id = 11 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07040a] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-data-pulse { animation: flow 2s linear infinite; }
              @keyframes flow { from { stroke-dashoffset: 40; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon11">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Chain Links Background */}
        <g stroke="#701a75" strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* Link 1-2 */}
          <path d="M 26 48 L 44 48 A 2 2 0 0 1 46 50 A 2 2 0 0 1 44 52 L 26 52 A 2 2 0 0 1 24 50 A 2 2 0 0 1 26 48 Z" />
          {/* Link 2-3 */}
          <path d="M 56 48 L 74 48 A 2 2 0 0 1 76 50 A 2 2 0 0 1 74 52 L 56 52 A 2 2 0 0 1 54 50 A 2 2 0 0 1 56 48 Z" />
        </g>

        {/* Data Pulse through the links */}
        <line x1="20" y1="50" x2="80" y2="50" stroke="#f0abfc" strokeWidth="2" strokeDasharray="10 10" fill="none" className="gsap-data-pulse" filter="url(#neon11)" />

        {/* Isometric Cubes perfectly symmetrical without transform */}
        <g stroke="#d946ef" strokeWidth="1.5" strokeLinejoin="round">
          {/* Cube 1 (cx:20, cy:50, s:8) */}
          <path d="M 20 36 L 32 43 L 20 50 L 8 43 Z" fill="#4a044e" />
          <path d="M 8 43 L 20 50 L 20 64 L 8 57 Z" fill="#701a75" />
          <path d="M 20 50 L 32 43 L 32 57 L 20 64 Z" fill="#4a044e" />
          <circle cx="20" cy="50" r="2.5" fill="none" stroke="#f5d0fe" />

          {/* Cube 2 (cx:50, cy:50, s:8) */}
          <path d="M 50 36 L 62 43 L 50 50 L 38 43 Z" fill="#4a044e" />
          <path d="M 38 43 L 50 50 L 50 64 L 38 57 Z" fill="#701a75" />
          <path d="M 50 50 L 62 43 L 62 57 L 50 64 Z" fill="#4a044e" />
          <circle cx="50" cy="50" r="2.5" fill="none" stroke="#f5d0fe" />

          {/* Cube 3 (cx:80, cy:50, s:8) */}
          <path d="M 80 36 L 92 43 L 80 50 L 68 43 Z" fill="#4a044e" />
          <path d="M 68 43 L 80 50 L 80 64 L 68 57 Z" fill="#701a75" />
          <path d="M 80 50 L 92 43 L 92 57 L 80 64 Z" fill="#4a044e" />
          <circle cx="80" cy="50" r="2.5" fill="none" stroke="#f5d0fe" />
        </g>
      </svg>
    </div>
  );
}

// Slide 12: Information encrypted, processed, and stored / Transparently and decentrally
export function Slide12DecentralizedServers({ id = 12 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020b0c] p-4 rounded-3xl overflow-hidden border border-teal-500/20 shadow-[0_0_30px_rgba(20,184,166,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-stream { animation: stream 2s linear infinite; }
              .gsap-chip-glow { animation: chip 2s ease-in-out infinite alternate; }
              @keyframes stream { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
              @keyframes chip { 0% { filter: drop-shadow(0 0 2px #0ea5e9); } 100% { filter: drop-shadow(0 0 10px #38bdf8); } }
            `}
          </style>
          <filter id="neon12">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Data Streams */}
        <g stroke="#2dd4bf" strokeWidth="1.5" fill="none" strokeDasharray="3 7" className="gsap-stream" filter="url(#neon12)" opacity="0.8">
          <line x1="40" y1="40" x2="22" y2="22" />
          <line x1="60" y1="40" x2="78" y2="22" />
          <line x1="40" y1="60" x2="22" y2="78" />
          <line x1="60" y1="60" x2="78" y2="78" />
        </g>

        {/* 4 Server Racks cleanly separated in corners */}
        <g stroke="#94a3b8" strokeWidth="1.5" fill="#020b0c">
          {/* Top Left */}
          <rect x="10" y="10" width="12" height="15" rx="1.5" />
          <line x1="10" y1="15" x2="22" y2="15" />
          <line x1="10" y1="20" x2="22" y2="20" />
          {/* Top Right */}
          <rect x="78" y="10" width="12" height="15" rx="1.5" />
          <line x1="78" y1="15" x2="90" y2="15" />
          <line x1="78" y1="20" x2="90" y2="20" />
          {/* Bottom Left */}
          <rect x="10" y="75" width="12" height="15" rx="1.5" />
          <line x1="10" y1="80" x2="22" y2="80" />
          <line x1="10" y1="85" x2="22" y2="85" />
          {/* Bottom Right */}
          <rect x="78" y="75" width="12" height="15" rx="1.5" />
          <line x1="78" y1="80" x2="90" y2="80" />
          <line x1="78" y1="85" x2="90" y2="85" />
        </g>
        
        {/* Blinking lights on servers mapped natively */}
        <g fill="#2dd4bf">
          <circle cx="13" cy="12.5" r="1.5" />
          <circle cx="81" cy="12.5" r="1.5" />
          <circle cx="13" cy="77.5" r="1.5" />
          <circle cx="81" cy="77.5" r="1.5" />
        </g>

        {/* Central CPU Chip */}
        <g stroke="#0ea5e9" strokeWidth="1.5" fill="#020617" className="gsap-chip-glow">
          <rect x="36" y="36" width="28" height="28" rx="3" />
          {/* Inner core */}
          <rect x="42" y="42" width="16" height="16" rx="1" fill="none" stroke="#38bdf8" />
          {/* Chip Pins cleanly positioned absolute */}
          {/* Top */}
          <line x1="41" y1="36" x2="41" y2="33" />
          <line x1="50" y1="36" x2="50" y2="33" />
          <line x1="59" y1="36" x2="59" y2="33" />
          {/* Bottom */}
          <line x1="41" y1="64" x2="41" y2="67" />
          <line x1="50" y1="64" x2="50" y2="67" />
          <line x1="59" y1="64" x2="59" y2="67" />
          {/* Left */}
          <line x1="36" y1="41" x2="33" y2="41" />
          <line x1="36" y1="50" x2="33" y2="50" />
          <line x1="36" y1="59" x2="33" y2="59" />
          {/* Right */}
          <line x1="64" y1="41" x2="67" y2="41" />
          <line x1="64" y1="50" x2="67" y2="50" />
          <line x1="64" y1="59" x2="67" y2="59" />
        </g>
      </svg>
    </div>
  );
}

// Slide 13: Information cannot be changed / Unhackable and immutable
export function Slide13ImmutableSecurity({ id = 13 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070512] p-4 rounded-3xl overflow-hidden border border-violet-500/20 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-shield-cw { animation: rot-cw 10s linear infinite; transform-origin: 50px 50px; }
              .gsap-shield-ccw { animation: rot-ccw 12s linear infinite; transform-origin: 50px 50px; }
              .gsap-spark-hit { animation: spark 2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
              @keyframes rot-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes rot-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
              @keyframes spark { 0% { opacity: 0; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1); filter: drop-shadow(0 0 6px #ef4444); } 60% { opacity: 0; transform: scale(1.1); } 100% { opacity: 0; } }
            `}
          </style>
          <filter id="neon13">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Concentric Cyber Security Shield */}
        <g strokeLinecap="round" filter="url(#neon13)">
          <circle cx="50" cy="50" r="32" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="6 8" className="gsap-shield-cw" opacity="0.6" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="12 12" className="gsap-shield-ccw" opacity="0.4" />
        </g>

        {/* Digital Padlock Box */}
        <g stroke="#a855f7" strokeWidth="1.5" fill="#020617" strokeLinejoin="round">
          <path d="M 42 42 L 42 32 A 8 8 0 0 1 58 32 L 58 42" fill="none" strokeLinecap="round" />
          <rect x="38" y="42" width="24" height="24" rx="3" />
          {/* Keyhole */}
          <circle cx="50" cy="51" r="2.5" fill="none" stroke="#d8b4fe" />
          <line x1="50" y1="53.5" x2="50" y2="58" stroke="#d8b4fe" strokeLinecap="round" />
        </g>

        {/* Red sparks hitting the outer shield (r=38) */}
        <g stroke="#ef4444" strokeWidth="2" strokeLinecap="round">
          {/* Spark Top Left striking circle r=38 (which crosses around x=23, y=23) */}
          <g className="gsap-spark-hit" style={{ animationDelay: '0s', transformOrigin: '23px 23px' }}>
            <line x1="12" y1="12" x2="20" y2="20" />
            <polyline points="23,23 18,25" fill="none" />
            <polyline points="23,23 25,18" fill="none" />
          </g>
          {/* Spark Bottom Right */}
          <g className="gsap-spark-hit" style={{ animationDelay: '1s', transformOrigin: '77px 77px' }}>
            <line x1="88" y1="88" x2="80" y2="80" />
            <polyline points="77,77 82,75" fill="none" />
            <polyline points="77,77 75,82" fill="none" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 14: Satoshi Nakamoto / Genesis Key
export function Slide14GenesisKey({ id = 14 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#080602] p-4 rounded-3xl overflow-hidden border border-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-glow-lines { animation: draw-lines 3s ease-in-out infinite alternate; }
              .gsap-key-float { animation: float-key 3s ease-in-out infinite alternate; }
              @keyframes draw-lines { 0% { opacity: 0.2; stroke-dashoffset: 100; } 100% { opacity: 0.8; stroke-dashoffset: 0; filter: drop-shadow(0 0 6px #fcd34d); } }
              @keyframes float-key { 0% { transform: translateY(-2px); filter: drop-shadow(0 0 4px #f59e0b); } 100% { transform: translateY(2px); filter: drop-shadow(0 0 12px #fbbf24); } }
            `}
          </style>
        </defs>

        {/* Network lines branching from base */}
        <g fill="none" stroke="#fcd34d" strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="100 100" className="gsap-glow-lines">
          {/* From Key base at (50, 70) outwards */}
          <path d="M 50 70 L 30 85 L 15 80" />
          <path d="M 50 70 L 50 90 L 40 95" />
          <path d="M 50 70 L 70 85 L 85 80" />
          <path d="M 50 70 L 50 90 L 60 95" />
          {/* Top branches */}
          <path d="M 50 20 L 30 10 L 20 15" />
          <path d="M 50 20 L 70 10 L 80 15" />
        </g>

        {/* Genesis Key cleanly aligned */}
        <g stroke="#fbbf24" strokeWidth="1.5" fill="#080602" strokeLinecap="round" strokeLinejoin="round" className="gsap-key-float">
          {/* Head */}
          <polygon points="50,20 60,30 50,40 40,30 Z" />
          <circle cx="50" cy="30" r="3" fill="none" stroke="#fde047" />
          {/* Shaft */}
          <line x1="50" y1="40" x2="50" y2="70" />
          {/* Teeth */}
          <line x1="50" y1="62" x2="58" y2="62" />
          <line x1="58" y1="62" x2="58" y2="68" />
          <line x1="50" y1="52" x2="56" y2="52" />
        </g>
      </svg>
    </div>
  );
}

// Slide 15: Bitcoin / Decentralized Digital Asset
export function Slide15BitcoinAsset({ id = 15 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070a0f] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-btc-breath { animation: breath 4s ease-in-out infinite alternate; transform-origin: 50px 50px; }
              .gsap-grid-pulse { animation: hex 4s ease-in-out infinite alternate; }
              @keyframes breath { 0% { transform: scale(0.95); filter: drop-shadow(0 0 10px #facc15); } 100% { transform: scale(1.05); filter: drop-shadow(0 0 25px #fef08a); } }
              @keyframes hex { 0% { opacity: 0.2; } 100% { opacity: 0.6; filter: drop-shadow(0 0 4px #38bdf8); } }
            `}
          </style>
          <filter id="neon15">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Elegant Geometric Network Grid (Hexagon Base centered at 50,50) */}
        <g stroke="#38bdf8" strokeWidth="1" fill="none" strokeLinejoin="round" className="gsap-grid-pulse">
          {/* Main Hexagon (radius 40) */}
          <polygon points="50,10 84.6,30 84.6,70 50,90 15.4,70 15.4,30 Z" />
          {/* Inner Hexagon (radius 26) */}
          <polygon points="50,24 72.5,37 72.5,63 50,76 27.5,63 27.5,37 Z" />
          {/* Connectors */}
          <line x1="50" y1="10" x2="50" y2="24" />
          <line x1="84.6" y1="30" x2="72.5" y2="37" />
          <line x1="84.6" y1="70" x2="72.5" y2="63" />
          <line x1="50" y1="90" x2="50" y2="76" />
          <line x1="15.4" y1="70" x2="27.5" y2="63" />
          <line x1="15.4" y1="30" x2="27.5" y2="37" />
        </g>

        {/* Pristine Large Bitcoin Coin in exactly the focal point */}
        <g className="gsap-btc-breath">
          {/* Outer Ring */}
          <circle cx="50" cy="50" r="20" fill="#070a0f" stroke="#facc15" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="17" fill="none" stroke="#fef08a" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.6" />
          
          {/* B Core Symbol */}
          <path d="M 46 36 L 46 64 M 46 36 L 53 36 A 7 7 0 0 1 53 50 L 46 50 M 53 50 A 7 7 0 0 1 53 64 L 46 64 M 49 32 L 49 36 M 53 32 L 53 36 M 49 64 L 49 68 M 53 64 L 53 68" fill="none" stroke="#facc15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
