import React, { useRef } from 'react';

// Slide 16: Vitalik Buterin / Ethereum (The next generation)
export function Slide16EthereumGeneration({ id = 16 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#04020c] p-4 rounded-3xl overflow-hidden border border-violet-500/25 shadow-[0_0_35px_rgba(139,92,246,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-violet-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        ETH Sandbox // Slide 16
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-eth-gem-16 { animation: eth-hover-16 4s ease-in-out infinite alternate; }
              .gsap-contract-line-16 { animation: line-dash-16 2.5s linear infinite; }
              .gsap-pulse-bead-16 { animation: bead-stream-16 2s linear infinite; }
              @keyframes eth-hover-16 {
                0% { transform: translateY(3px) scale(0.98); filter: drop-shadow(0 0 5px #7c3aed); }
                100% { transform: translateY(-7px) scale(1.03); filter: drop-shadow(0 0 18px #a78bfa); }
              }
              @keyframes line-dash-16 {
                0% { stroke-dashoffset: 24; }
                100% { stroke-dashoffset: 0; }
              }
              @keyframes bead-stream-16 {
                0% { offset-distance: 0%; }
                100% { offset-distance: 100%; }
              }
            `}
          </style>

          <filter id="neon16-violet">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Global Space Blueprint Overlay */}
        <g stroke="#8b5cf6" strokeWidth="0.5" strokeDasharray="3 9" opacity="0.15">
          <circle cx="100" cy="100" r="90" fill="none" />
          <circle cx="100" cy="100" r="45" fill="none" />
          <line x1="10" y1="100" x2="190" y2="100" />
          <line x1="100" y1="10" x2="100" y2="190" />
        </g>

        {/* 1. Underlying Smart Contract Code Infrastructure */}
        <g stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.4" strokeDasharray="2 3">
          {/* Horizontal tracking tracks */}
          <line x1="20" y1="50" x2="180" y2="50" />
          <line x1="20" y1="150" x2="180" y2="150" />
          
          {/* Symmetrical digital framework */}
          <path d="M 35 35 L 55 35 L 55 165 C 55 165, 145 165, 145 165" />
          <path d="M 165 35 L 145 35 L 145 165" />
        </g>

        {/* 2. Micro Circuit Traces with glowing packets */}
        <g stroke="#a78bfa" strokeWidth="1.2" fill="none">
          <path d="M 30 100 L 70 100 L 90 120" strokeDasharray="4 4" className="gsap-contract-line-16" />
          <path d="M 170 100 L 130 100 L 110 80" strokeDasharray="4 4" className="gsap-contract-line-16" style={{ animationDirection: 'reverse' }} />
          
          <circle cx="30" cy="100" r="2.5" fill="#c084fc" />
          <circle cx="170" cy="100" r="2.5" fill="#c084fc" />
        </g>

        {/* 3. Center: Giant Holographic 3D-styled Ethereum Diamond */}
        <g transform="translate(100, 100)">
          <g className="gsap-eth-gem-16" filter="url(#neon16-violet)" style={{ transformOrigin: '0px 0px' }}>
            {/* Top segment (Main body) coordinates of Ethereum emblem */}
            <polygon points="0,-48 24,-13 0,-2" fill="#04020c" stroke="#d8b4fe" strokeWidth="1.8" />
            <polygon points="0,-48 -24,-13 0,-2" fill="#04020c" stroke="#a78bfa" strokeWidth="1.8" />
            {/* Reflective top facet */}
            <polygon points="0,-48 0,-2" stroke="#f5d0fe" strokeWidth="1" opacity="0.6" />

            {/* Bottom segment (Base) coordinates */}
            <polygon points="24,6 0,44 0,6" fill="#04020c" stroke="#818cf8" strokeWidth="1.8" />
            <polygon points="-24,6 0,44 0,6" fill="#04020c" stroke="#4f46e5" strokeWidth="1.8" />
            
            {/* Refraction partition */}
            <polygon points="0,6 0,44" stroke="#e0e7ff" strokeWidth="1" opacity="0.6" />
          </g>
        </g>

        {/* Ambient floating parameters representing "programmable code block" */}
        <text x="35" y="40" fill="#a78bfa" fontSize="6.5" fontWeight="bold" fontFamily="monospace" opacity="0.8">IF (TRUE)</text>
        <text x="135" y="40" fill="#60a5fa" fontSize="6.5" fontWeight="bold" fontFamily="monospace" opacity="0.8">MNT_OK = 1</text>
        
        <text x="100" y="175" fill="#d8b4fe" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">اتریوم: قراردادهای هوشمند</text>
      </svg>
    </div>
  );
}

// Slide 17: Smart Contracts / Digital, automated, and permanent agreements
export function Slide17SmartContractAutomated({ id = 17 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020909] p-4 rounded-3xl overflow-hidden border border-teal-500/20 shadow-[0_0_30px_rgba(20,184,166,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-line-flow { animation: active-flow 2s linear infinite; }
              .gsap-lock-pulse { animation: central-lock 2.5s ease-in-out infinite alternate; }
              /* Offset -20 makes a flawless infinite data pulse along length */
              @keyframes active-flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
              @keyframes central-lock { 0% { filter: drop-shadow(0 0 4px #22c55e); } 100% { filter: drop-shadow(0 0 14px #4ade80); stroke: #86efac; } }
            `}
          </style>
          <filter id="neon17">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Pulse lines running along the main gripper arms */}
        <g stroke="#34d399" strokeWidth="2" strokeDasharray="4 6" className="gsap-line-flow" opacity="0.7">
          {/* Left Flow */}
          <line x1="5" y1="53" x2="28" y2="53" />
          {/* Right Flow (flows in from 95 to 72 natively) */}
          <line x1="95" y1="53" x2="72" y2="53" style={{ animationDirection: 'reverse' }} />
        </g>

        {/* Central Automated Padlock / Gear Hub */}
        <g stroke="#22c55e" strokeWidth="1.5" fill="#020909" strokeLinejoin="round" strokeLinecap="round" className="gsap-lock-pulse">
           {/* Shackle */}
           <path d="M 47 48 L 47 44 A 3 3 0 0 1 53 44 L 53 48" fill="none" />
           {/* Lock Box */}
           <rect x="44" y="48" width="12" height="10" rx="1.5" />
           {/* Keyhole */}
           <circle cx="50" cy="52" r="1.2" fill="none" />
           <line x1="50" y1="53.2" x2="50" y2="55.5" />
        </g>

        {/* Digital Handshake (Robotic Pincers forming an unbreakable grip around the lock) */}
        <g stroke="#0ea5e9" strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round" filter="url(#neon17)">
          
          {/* Left Grid Arm */}
          <line x1="5" y1="53" x2="28" y2="53" />
          <circle cx="28" cy="53" r="2" />
          <path d="M 29 52 L 35 44 L 43 44 L 43 47 L 37 47 L 31 53" />
          <path d="M 29 54 L 35 62 L 43 62 L 43 59 L 37 59 L 31 53" />
          {/* Outer Circuit Traces */}
          <path d="M 10 35 L 20 35 L 26 41" opacity="0.6" />
          <path d="M 10 71 L 20 71 L 26 65" opacity="0.6" />
          
          {/* Right Grid Arm perfectly mirrored */}
          <line x1="95" y1="53" x2="72" y2="53" />
          <circle cx="72" cy="53" r="2" />
          <path d="M 71 52 L 65 44 L 57 44 L 57 47 L 63 47 L 69 53" />
          <path d="M 71 54 L 65 62 L 57 62 L 57 59 L 63 59 L 69 53" />
          {/* Outer Circuit Traces */}
          <path d="M 90 35 L 80 35 L 74 41" opacity="0.6" />
          <path d="M 90 71 L 80 71 L 74 65" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

// Slide 18: No human intervention / No company, no CEO, no middleman
export function Slide18MiddlemanReplacement({ id = 18 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#090508] p-4 rounded-3xl overflow-hidden border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-mesh-glow { animation: mesh-breathe 4s ease-in-out infinite alternate; }
              .gsap-red-flash { animation: deny 2s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate; }
              @keyframes mesh-breathe { 0% { filter: drop-shadow(0 0 2px #06b6d4); opacity: 0.6; } 100% { filter: drop-shadow(0 0 12px #22d3ee); opacity: 1; } }
              @keyframes deny { 0% { filter: drop-shadow(0 0 4px #ef4444); } 100% { filter: drop-shadow(0 0 15px #f87171); stroke: #fca5a5; } }
            `}
          </style>
        </defs>

        {/* Deep Background Decentralized Mesh Replacing the human structure */}
        <g stroke="#06b6d4" strokeWidth="1.5" fill="none" strokeLinejoin="round" className="gsap-mesh-glow">
          {/* Outer Grid Outline */}
          <path d="M 15 35 L 50 10 L 85 35 L 75 80 L 25 80 Z" />
          {/* Internal Connectors */}
          <line x1="15" y1="35" x2="85" y2="35" />
          <line x1="15" y1="35" x2="75" y2="80" />
          <line x1="85" y1="35" x2="25" y2="80" />
          <line x1="25" y1="80" x2="50" y2="10" />
          <line x1="75" y1="80" x2="50" y2="10" />
          
          {/* Glowing Nodes representing algorithmic sovereignity */}
          <g fill="#090508">
            <circle cx="50" cy="10" r="3" />
            <circle cx="15" cy="35" r="3" />
            <circle cx="85" cy="35" r="3" />
            <circle cx="25" cy="80" r="3" />
            <circle cx="75" cy="80" r="3" />
          </g>
        </g>

        {/* Layer 2: The Middleman/CEO elements cleanly blocked against background */}
        <g stroke="#64748b" strokeWidth="1.5" fill="#090508" strokeLinejoin="round" opacity="0.6">
          {/* Behind Desk Chair */}
          <path d="M 46 45 L 54 45 L 54 58 L 46 58 Z" />
          
          {/* CEO / Human Figure completely faded */}
          <circle cx="50" cy="35" r="5" />
          <path d="M 42 48 C 42 42 58 42 58 48 L 58 58 L 42 58 Z" />
          
          {/* Desk frame directly up front */}
          <path d="M 33 58 L 67 58 L 67 62 L 33 62 Z" />
          <line x1="36" y1="62" x2="36" y2="78" />
          <line x1="64" y1="62" x2="64" y2="78" />
        </g>

        {/* Foreground Cancel / Prohibition Overlay destroying the middleman */}
        <g stroke="#ef4444" strokeWidth="2.5" fill="none" className="gsap-red-flash">
           <circle cx="50" cy="48" r="22" />
           <line x1="34.45" y1="32.45" x2="65.55" y2="63.55" />
        </g>
      </svg>
    </div>
  );
}

// Slide 19: Fully automated / Code executes the rules perfectly
export function Slide19CodeExecution({ id = 19 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030805] p-4 rounded-3xl overflow-hidden border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-pulse-gear { animation: gear-heartbeat 2s ease-in-out infinite alternate; transform-origin: 50px 50px; }
              /* Strict matching offset multi to provide silky looping belts/beams */
              .gsap-active-belt { animation: left-belt 2s linear infinite; }
              .gsap-right-belt { animation: left-belt 2s linear infinite; }
              .gsap-laser-down { animation: laser-drop 1.5s linear infinite; }
              
              @keyframes gear-heartbeat { 0% { transform: scale(0.95); filter: drop-shadow(0 0 2px #22c55e); } 100% { transform: scale(1.05); filter: drop-shadow(0 0 14px #4ade80); } }
              @keyframes left-belt { from { stroke-dashoffset: -20; } to { stroke-dashoffset: 0; } }
              @keyframes laser-drop { from { stroke-dashoffset: 20; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon19">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Top Processing Input Funnel with dropping Data Cube */}
        <g stroke="#64748b" strokeWidth="1.5" strokeLinejoin="round" fill="none">
          <path d="M 42 10 L 42 20 L 46 25 L 46 32" />
          <path d="M 58 10 L 58 20 L 54 25 L 54 32" />
          
          {/* Isometric Data Packet descending gracefully */}
          <path d="M 50 12 L 53 14 L 50 16 L 47 14 Z" fill="#0ea5e9" stroke="#38bdf8" strokeWidth="1" />
          <path d="M 47 14 L 50 16 L 50 20 L 47 18 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          <path d="M 50 16 L 53 14 L 53 18 L 50 20 Z" fill="#0369a1" stroke="#38bdf8" strokeWidth="1" />
        </g>

        {/* Sub-Beams shooting code execution mandates perfectly symmetrically down */}
        <g stroke="#f0abfc" strokeWidth="2" strokeDasharray="4 6" className="gsap-laser-down" filter="url(#neon19)">
           <line x1="38" y1="61" x2="20" y2="72" />
           <line x1="62" y1="61" x2="80" y2="72" style={{ animationDirection: 'reverse' }} />
        </g>

        {/* Central Core: Glowing Automated Gear and Execute Button */}
        <g stroke="#22c55e" strokeWidth="1.5" fill="none" className="gsap-pulse-gear" filter="url(#neon19)">
          <circle cx="50" cy="50" r="15" />
          <circle cx="50" cy="50" r="10" />
          {/* Perfectly Distributed Robotic Gear Teeth */}
          <line x1="65" y1="50" x2="68" y2="50" strokeWidth="2" />
          <line x1="60.6" y1="60.6" x2="62.7" y2="62.7" strokeWidth="2" />
          <line x1="50" y1="65" x2="50" y2="68" strokeWidth="2" />
          <line x1="39.4" y1="60.6" x2="37.3" y2="62.7" strokeWidth="2" />
          <line x1="35" y1="50" x2="32" y2="50" strokeWidth="2" />
          <line x1="39.4" y1="39.4" x2="37.3" y2="37.3" strokeWidth="2" />
          <line x1="50" y1="35" x2="50" y2="32" strokeWidth="2" />
          <line x1="60.6" y1="39.4" x2="62.7" y2="37.3" strokeWidth="2" />
          
          {/* Internal Play / Execution Code Logic Icon */}
          <path d="M 47 44 L 47 56 L 56 50 Z" fill="#22c55e" stroke="#86efac" />
        </g>

        {/* Left Conveyor Array & Processed Cube */}
        <g>
          {/* Flow Belt line indicating automation direction seamlessly */}
          <path d="M 5 76 L 35 76 A 3 3 0 0 1 35 82 L 5 82 A 3 3 0 0 1 5 76" stroke="#94a3b8" strokeWidth="1.5" fill="#030805" />
          <line x1="10" y1="76" x2="30" y2="76" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 4" className="gsap-active-belt" />
          <circle cx="10" cy="79" r="1.5" fill="#64748b" />
          <circle cx="30" cy="79" r="1.5" fill="#64748b" />
          
          {/* Processed Isometric Block Ready for execution block */}
          <g stroke="#38bdf8" strokeLinejoin="round" strokeWidth="1">
            <path d="M 22 64 L 27 67 L 22 70 L 17 67 Z" fill="#0ea5e9" />
            <path d="M 17 67 L 22 70 L 22 76 L 17 73 Z" fill="#0284c7" />
            <path d="M 22 70 L 27 67 L 27 73 L 22 76 Z" fill="#0369a1" />
          </g>
        </g>

        {/* Right Conveyor Array & Processed Cube */}
        <g>
          <path d="M 95 76 L 65 76 A 3 3 0 0 0 65 82 L 95 82 A 3 3 0 0 0 95 76" stroke="#94a3b8" strokeWidth="1.5" fill="#030805" />
          <line x1="90" y1="76" x2="70" y2="76" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 4" className="gsap-active-belt" /> {/* Inherits flow visual purely by negative spacing mapping */}
          <circle cx="90" cy="79" r="1.5" fill="#64748b" />
          <circle cx="70" cy="79" r="1.5" fill="#64748b" />

          {/* Processed Isometric Block completely symmetrical relative coordinate axis */}
          <g stroke="#38bdf8" strokeLinejoin="round" strokeWidth="1">
            <path d="M 78 64 L 83 67 L 78 70 L 73 67 Z" fill="#0ea5e9" />
            <path d="M 73 67 L 78 70 L 78 76 L 73 73 Z" fill="#0284c7" />
            <path d="M 78 70 L 83 67 L 83 73 L 78 76 Z" fill="#0369a1" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 20: Decentralized Finance (DeFi) / The new global financial system
export function Slide20DeFiArchitecture({ id = 20 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#040812] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-bank-pulse { animation: base-pulse 3s ease-in-out infinite alternate; }
              /* Smooth orbit flow perfectly matched to dash array blocks */
              .gsap-orbit-h { animation: pass-h 4s linear infinite; }
              .gsap-orbit-v { animation: pass-v 4s linear infinite; }
              .gsap-assets-float { animation: asset-float 2s ease-in-out infinite alternate; }
              
              @keyframes base-pulse { 0% { filter: drop-shadow(0 0 4px #1d4ed8); } 100% { filter: drop-shadow(0 0 15px #3b82f6); stroke: #60a5fa; } }
              @keyframes pass-h { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
              @keyframes pass-v { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -20; } }
              @keyframes asset-float { 0% { filter: drop-shadow(0 0 4px #10b981); } 100% { filter: drop-shadow(0 0 12px #34d399); } }
            `}
          </style>
          <filter id="neon20">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Orbit Background Layers (Drawn BEFORE the Bank for 3D depth wrapping) */}
        <g fill="none">
           {/* Horizontal Ring Back half (Y < 50), drawn from left to right */}
           <path d="M 5 50 A 45 15 0 0 1 95 50" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="4 6" className="gsap-orbit-h" opacity="0.5" />
           {/* Vertical Ring Back left half (X < 50), drawn top to bottom */}
           <path d="M 50 5 A 15 45 0 0 0 50 95" stroke="#1d4ed8" strokeWidth="1" strokeDasharray="4 6" className="gsap-orbit-v" opacity="0.5" />
        </g>

        {/* The Central Bank / Decentralized Vault Anchor */}
        <g stroke="#3b82f6" strokeWidth="1.5" fill="#040812" strokeLinejoin="round" className="gsap-bank-pulse" filter="url(#neon20)">
           {/* Majestic Roof */}
           <path d="M 50 20 L 30 30 L 70 30 Z" />
           {/* Supporting Pillars */}
           <line x1="35" y1="30" x2="35" y2="65" />
           <line x1="45" y1="30" x2="45" y2="65" />
           <line x1="55" y1="30" x2="55" y2="65" />
           <line x1="65" y1="30" x2="65" y2="65" />
           {/* Secure Base Stairs */}
           <path d="M 30 65 L 70 65 L 70 70 L 30 70 Z" />
           <path d="M 25 70 L 75 70 L 75 75 L 25 75 Z" />
        </g>

        {/* Orbit Foreground Layers (Drawn AFTER the Bank for popping front elements) */}
        <g fill="none" filter="url(#neon20)">
           {/* Horizontal Ring Front half (Y > 50) */}
           <path d="M 95 50 A 45 15 0 0 1 5 50" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 6" className="gsap-orbit-h" opacity="0.9" />
           {/* Vertical Ring Front right half (X > 50) */}
           <path d="M 50 95 A 15 45 0 0 0 50 5" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 6" className="gsap-orbit-v" opacity="0.9" style={{ animationDirection: 'reverse' }} />
        </g>

        {/* Orbiting Global Assets (Coins & Trend Charts directly on Extrema Boundaries) */}
        <g stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="gsap-assets-float">
          
          {/* Left Currency Coin representing Global Staking (x=5, y=50) */}
          <circle cx="5" cy="50" r="5" fill="#040812" />
          <line x1="3.5" y1="48.5" x2="6.5" y2="51.5" />
          <circle cx="3.5" cy="51.5" r="0.5" fill="#10b981" stroke="none" />
          <circle cx="6.5" cy="48.5" r="0.5" fill="#10b981" stroke="none" />
          
          {/* Right Currency Coin perfectly mirrored (x=95, y=50) */}
          <circle cx="95" cy="50" r="5" fill="#040812" />
          <line x1="93.5" y1="48.5" x2="96.5" y2="51.5" />
          <circle cx="93.5" cy="51.5" r="0.5" fill="#10b981" stroke="none" />
          <circle cx="96.5" cy="48.5" r="0.5" fill="#10b981" stroke="none" />

          {/* Top Trending Upward Value Chart block (x=50, y=5) */}
          <path d="M 45 1 L 55 1 L 55 9 L 45 9 Z" fill="#040812" />
          <path d="M 47 7 L 49 5 L 51 6 L 53 3" />
          <polyline points="51,3 53,3 53,5" />

          {/* Bottom Trending Upward Value Chart block cleanly mapped (x=50, y=95) */}
          <path d="M 45 91 L 55 91 L 55 99 L 45 99 Z" fill="#040812" />
          <path d="M 47 97 L 49 95 L 51 96 L 53 93" />
          <polyline points="51,93 53,93 53,95" />
        </g>
      </svg>
    </div>
  );
}
