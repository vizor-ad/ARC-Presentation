import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// ==========================================
// 1. Slide 1 (Global Money Flow - type: pulse_circles)
// ==========================================
export function Slide1GlobalMoneyFlow({ id = 1 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#0d163f] p-4 rounded-3xl overflow-hidden border-2 border-cyan-400 select-none shadow-[0_0_40px_rgba(34,211,238,0.6)]">
      {/* Intense Glowing Backdrop Halo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.45),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[#030614] opacity-20" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[225px] sm:h-[225px] md:w-[255px] md:h-[255px] select-none">
        <defs>
          <radialGradient id="s1Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#059669" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0d163f" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="gradientCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>

          <linearGradient id="gradientGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          <linearGradient id="gradientGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        <style>{`
          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes spin-reverse {
            0% { transform: rotate(360deg); }
            100% { transform: rotate(0deg); }
          }
          @keyframes flow {
            0% { stroke-dashoffset: 24; }
            100% { stroke-dashoffset: 0; }
          }
          .animate-spin-slow {
            animation: spin-slow 15s linear infinite;
          }
          .animate-spin-reverse {
            animation: spin-reverse 10s linear infinite;
          }
          .animate-flow-fast {
            animation: flow 1s linear infinite;
          }
          .animate-flow-reverse {
            animation: flow 1.5s linear infinite reverse;
          }
          .animate-flow-mid {
            animation: flow 2s linear infinite;
          }
          .animate-flow-mid-reverse {
            animation: flow 1.8s linear infinite reverse;
          }
          .animate-flow-gold {
            animation: flow 0.9s linear infinite;
          }
          .animate-flow-gold-slow {
            animation: flow 1.6s linear infinite;
          }
        `}</style>

        {/* High-Contrast Cyber Grid Background */}
        <g opacity="0.55">
          <line x1="10" y1="0" x2="10" y2="100" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="30" y1="0" x2="30" y2="100" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="70" y1="0" x2="70" y2="100" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="90" y1="0" x2="90" y2="100" stroke="#22d3ee" strokeWidth="0.35" />
          
          <line x1="0" y1="10" x2="100" y2="10" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="0" y1="30" x2="100" y2="30" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="0" y1="70" x2="100" y2="70" stroke="#22d3ee" strokeWidth="0.35" />
          <line x1="0" y1="90" x2="100" y2="90" stroke="#22d3ee" strokeWidth="0.35" />
        </g>

        {/* Central ambient high-tech glow */}
        <circle cx="50" cy="50" r="45" fill="url(#s1Glow)" opacity="1.0" />

        {/* Concentric HUD Circles & Tech Markers */}
        <g opacity="0.8">
          <circle cx="50" cy="50" r="38" fill="none" stroke="#22d3ee" strokeWidth="0.6" strokeDasharray="5, 3" className="animate-spin-slow" style={{ transformOrigin: '50px 50px' }} />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#34d399" strokeWidth="0.75" strokeDasharray="12, 8, 4, 8" className="animate-spin-reverse" style={{ transformOrigin: '50px 50px' }} />
          <circle cx="50" cy="50" r="20" fill="none" stroke="#fbbf24" strokeWidth="0.5" strokeDasharray="2, 1" />
        </g>

        {/* Global Wealth Flow Digital Arteries (Thicker, Super Radiant Curves) */}
        <g fill="none" strokeLinecap="round">
          {/* Main Artery Cyan */}
          <path d="M 5,25 Q 25,45 50,20 T 95,35" stroke="url(#gradientCyan)" strokeWidth="2.5" opacity="1.0" />
          <path d="M 5,25 Q 25,45 50,20 T 95,35" stroke="#ffffff" strokeWidth="2.2" opacity="1.0" strokeDasharray="6, 12" strokeDashoffset="0" className="animate-flow-fast" />

          {/* Artery Neon Green */}
          <path d="M 5,75 Q 35,50 50,80 T 95,65" stroke="url(#gradientGreen)" strokeWidth="2.5" opacity="1.0" />
          <path d="M 5,75 Q 35,50 50,80 T 95,65" stroke="#ffffff" strokeWidth="2.2" opacity="1.0" strokeDasharray="5, 15" strokeDashoffset="0" className="animate-flow-reverse" />

          {/* Crossing Artery 1 (Connecting top and bottom diagonally) */}
          <path d="M 15,10 C 35,30 65,70 85,90" stroke="url(#gradientCyan)" strokeWidth="1.8" opacity="1.0" />
          <path d="M 15,10 C 35,30 65,70 85,90" stroke="#22d3ee" strokeWidth="2.0" opacity="1.0" strokeDasharray="3, 8" className="animate-flow-mid" />

          {/* Crossing Artery 2 (Opposite diagonal) */}
          <path d="M 85,15 C 65,35 35,65 15,85" stroke="url(#gradientGreen)" strokeWidth="1.8" opacity="1.0" />
          <path d="M 85,15 C 65,35 35,65 15,85" stroke="#34d399" strokeWidth="2.0" opacity="1.0" strokeDasharray="3, 6" className="animate-flow-mid-reverse" />
          
          {/* Liquid Gold Trails (Always visible, intensified when active) */}
          <g opacity={id === 2 ? "1.0" : "0.95"}>
            <path d="M 10,48 Q 40,40 50,50 T 90,52" stroke="url(#gradientGold)" strokeWidth="2.5" strokeDasharray="12, 35" className="animate-flow-gold" />
            <path d="M 50,10 C 45,35 55,65 50,90" stroke="url(#gradientGold)" strokeWidth="2.0" strokeDasharray="8, 25" className="animate-flow-gold-slow" />
          </g>
        </g>

        {/* Glowing Pulsating Cyber Nodes */}
        <g>
          {/* Node 1 */}
          <circle cx="25" cy="35" r="5.5" fill="none" stroke="#22d3ee" strokeWidth="1.25" className="animate-pulse" />
          <circle cx="25" cy="35" r="2.8" fill="#ffffff" />

          {/* Node 2 */}
          <circle cx="72" cy="30" r="5.5" fill="none" stroke="#34d399" strokeWidth="1.25" className="animate-pulse" />
          <circle cx="72" cy="30" r="2.8" fill="#ffffff" />

          {/* Node 3 */}
          <circle cx="28" cy="62" r="5.5" fill="none" stroke="#34d399" strokeWidth="1.25" className="animate-pulse" />
          <circle cx="28" cy="62" r="2.8" fill="#ffffff" />

          {/* Node 4 */}
          <circle cx="75" cy="72" r="5.5" fill="none" stroke="#22d3ee" strokeWidth="1.25" className="animate-pulse" />
          <circle cx="75" cy="72" r="2.8" fill="#ffffff" />

          {/* Central Convergence Point */}
          <circle cx="50" cy="50" r="11" fill="none" stroke="#fbbf24" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: '2s' }} />
          <circle cx="50" cy="50" r="5" fill="#fbbf24" />
          
          {/* Enhanced golden transfer indicator */}
          <g>
            <circle cx="50" cy="50" r="14" fill="url(#nodeGlow)" opacity="0.8" className="animate-pulse" />
            <circle cx="50" cy="33" r="3.5" fill="#fbbf24" className="animate-bounce" />
            <circle cx="50" cy="67" r="3.5" fill="#fbbf24" className="animate-bounce" />
          </g>
        </g>
        
        {/* Decorative Compass/HUD lines */}
        <path d="M 45,5 L 55,5" stroke="#22d3ee" strokeWidth="1.0" />
        <path d="M 45,95 L 55,95" stroke="#22d3ee" strokeWidth="1.0" />
        <path d="M 5,45 L 5,55" stroke="#22d3ee" strokeWidth="1.0" />
        <path d="M 95,45 L 95,55" stroke="#22d3ee" strokeWidth="1.0" />
      </svg>
      
      {/* Dynamic Info Tag showing different state between Scene 1 and Scene 2 */}
      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-[#22d3ee] font-extrabold max-w-[280px]">
        <span>SYS.MONITOR // ACTIVE</span>
        <span className="text-yellow-400 font-bold">{id === 1 ? "MASSIVE_GLOBAL_FLOW" : "TRANSACTIONS_INTENSIVE"}</span>
      </div>
    </div>
  );
}

// ==========================================
// 2. Slide 2 (You Buy, They Get Rich - type: slide_contrast)
// ==========================================
export function Slide2CentralizedExploitation({ id = 3 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#130b2c] p-4 rounded-3xl overflow-hidden border-2 border-purple-400 select-none shadow-[0_0_40px_rgba(168,85,247,0.6)]">
      {/* Radiant Glowing Background */}
      <div className="absolute inset-0 bg-[#02030a] opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(168,85,247,0.45),transparent_70%)] pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <radialGradient id="monolithGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#130b2c" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="smallNodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="drainStreamGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        <style>{`
          @keyframes line-draw {
            0% { stroke-dashoffset: 30; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes pulsing-glow {
            0%, 100% { opacity: 0.7; }
            50% { opacity: 1; }
          }
          @keyframes float-cube {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-4px) rotate(2deg); }
          }
          .animate-line-fast {
            animation: line-draw 1s linear infinite;
          }
          .animate-line-furious {
            animation: line-draw 0.5s linear infinite;
          }
          .animate-pulsing {
            animation: pulsing-glow 1.5s ease-in-out infinite;
          }
          .animate-monolith {
            animation: float-cube 4s ease-in-out infinite;
            transform-origin: 75px 25px;
          }
        `}</style>

        {/* Highly Visible Diagonal grid lines */}
        <g opacity="0.5" stroke="#a259ec" strokeWidth="0.4">
          <line x1="0" y1="100" x2="100" y2="0" />
          <line x1="-20" y1="100" x2="80" y2="0" />
          <line x1="20" y1="100" x2="120" y2="0" strokeWidth="0.5" />
          <line x1="0" y1="80" x2="80" y2="0" />
          <line x1="20" y1="120" x2="100" y2="40" />
        </g>

        {/* Intensely Glowing User Node (Bottom Left) */}
        <g opacity="0.95">
          <circle cx="20" cy="80" r="18" fill="url(#smallNodeGlow)" className="animate-pulsing" />
          
          <circle cx="20" cy="80" r="8" fill="none" stroke="#22d3ee" strokeWidth="1.25" />
          <circle cx="20" cy="80" r="4.5" fill="#ffffff" />
          
          {/* Subtle label as clean high tech coordinate */}
          
        </g>

        {/* Powerful Saturated Data Drain Streams (Strictly Unidirectional) */}
        <g fill="none" strokeLinecap="round">
          {/* Base stream 1 */}
          <path d="M 20,80 Q 40,75 75,25" stroke="url(#drainStreamGrad)" strokeWidth="2.2" opacity="1.0" />
          <path d="M 20,80 Q 40,75 75,25" stroke="#ffffff" strokeWidth="2.8" strokeDasharray="6, 12" className="animate-line-fast" />

          {/* Aggressive secondary streams */}
          <path d="M 20,80 Q 45,55 75,25" stroke="url(#drainStreamGrad)" strokeWidth="2.5" strokeDasharray="8, 8" className="animate-line-furious" opacity="0.95" />
          
          <path d="M 20,80 Q 30,90 50,65 T 75,25" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="4, 10" className="animate-line-furious" />
          <path d="M 20,80 Q 60,30 75,25" stroke="#a855f7" strokeWidth="1.8" strokeDasharray="5, 12" className="animate-line-furious" />
        </g>

        {/* Imposing Neon Monolith (Top Right) */}
        <g className="animate-monolith" style={{ transformOrigin: '75px 25px' }}>
          {/* Monolith Ambient Violet Shadow / Gravity Well */}
          <circle cx="75" cy="25" r="22" fill="url(#monolithGlow)" />

          {/* Complex Monolith Geometry - High visibility neon facets */}
          {/* Back shadow layer */}
          <polygon points="75,8 92,25 75,42 58,25" fill="#2d1261" stroke="#e9d5ff" strokeWidth="1.5" />
          
          {/* Dark high-density Core with radiant border */}
          <polygon points="75,12 88,25 75,38 62,25" fill="#4a187a" stroke="#f472b6" strokeWidth="2.0" />
          
          {/* Inner data blocks representing centralized corporate vault */}
          <rect x="71" y="21" width="8" height="8" fill="#ec4899" opacity="1.0" />
          <line x1="71" y1="25" x2="79" y2="25" stroke="#f59e0b" strokeWidth="1.0" strokeDasharray="1,1" />
          <line x1="75" y1="21" x2="75" y2="29" stroke="#22d3ee" strokeWidth="1.0" strokeDasharray="1,1" />

          {/* Outer floating accents denoting heavy technological authority */}
          <polygon points="75,4 96,25 75,46 54,25" fill="none" stroke="#ec4899" strokeWidth="0.8" opacity="0.85" strokeDasharray="2, 4" />
          
          {/* High-tech target lines */}
          <line x1="51" y1="25" x2="57" y2="25" stroke="#ec4899" strokeWidth="1.5" />
          <line x1="93" y1="25" x2="99" y2="25" stroke="#ec4899" strokeWidth="1.5" />
          <line x1="75" y1="1" x2="75" y2="7" stroke="#ec4899" strokeWidth="1.5" />
          <line x1="75" y1="43" x2="75" y2="49" stroke="#ec4899" strokeWidth="1.5" />

          
        </g>
        
        {/* Value takeover vacuum loops */}
        <g>
          <circle cx="75" cy="25" r="16" fill="none" stroke="#fbbf24" strokeWidth="0.8" strokeDasharray="6, 8" className="animate-bounce" style={{ transformOrigin: '75px 25px' }} />
          <circle cx="75" cy="25" r="12" fill="none" stroke="#d97706" strokeWidth="0.6" className="animate-pulse" />
        </g>
      </svg>

      {/* Cyber stats */}
      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-purple-300 font-extrabold max-w-[280px]">
        <span>CENTRALIZED_PROTOCOL</span>
        <span className="text-pink-400 font-bold">DRAIN_RATE: MAX_EXTRACTION</span>
      </div>
    </div>
  );
}

// ==========================================
// 3. Slide 3 (Disconnected Effort and Profit - type: rotate_glow)
// ==========================================
export function Slide3LaborSurplus() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#0d2720] p-4 rounded-3xl overflow-hidden border-2 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.55)]">
      {/* HUD Background grid with powerful atmosphere */}
      <div className="absolute inset-0 bg-[#020605] opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.45),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.35),transparent_65%)] pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <linearGradient id="energyColGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="40%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <radialGradient id="topAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0d2720" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes hf-scan {
            0% { stroke-dashoffset: 20; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes energy-surge {
            0%, 100% { transform: scaleY(0.95) translateY(1px); opacity: 0.9; filter: drop-shadow(0 0 6px rgb(52,211,153)); }
            50% { transform: scaleY(1.05) translateY(-1px); opacity: 1; filter: drop-shadow(0 0 14px rgb(251,191,36)); }
          }
          @keyframes float-particles {
            0% { transform: translateY(0px) scale(0.8); opacity: 0.3; }
            50% { opacity: 0.95; }
            100% { transform: translateY(-30px) scale(1.2); opacity: 0; }
          }
          .animate-hf-scan-1 {
            animation: hf-scan 1.2s linear infinite;
          }
          .animate-hf-scan-2 {
            animation: hf-scan 0.7s linear infinite;
          }
          .animate-energy-surge {
            animation: energy-surge 2s ease-in-out infinite;
          }
          .particle-flow {
            animation: float-particles 3s infinite linear;
          }
        `}</style>

        {/* BRIGHT RED/ORANGE WARNING SYSTEM DIVIDER (Extremely Visible) */}
        <line x1="5" y1="52" x2="95" y2="52" stroke="#ef4444" strokeWidth="1.6" strokeDasharray="4 2" />
        <rect x="18" y="49" width="64" height="6" fill="#991b1b" rx="1.5" stroke="#fca5a5" strokeWidth="0.5" />
        

        {/* BOTTOM HALF: Glowing Neon Grid - User Base Labor / Effort */}
        <g stroke="#10b981" strokeWidth="0.8" opacity="0.8">
          {/* Grid Lines */}
          <line x1="10" y1="62" x2="90" y2="62" />
          <line x1="10" y1="74" x2="90" y2="74" />
          <line x1="10" y1="86" x2="90" y2="86" />
          
          <line x1="20" y1="56" x2="20" y2="92" />
          <line x1="35" y1="56" x2="35" y2="92" />
          <line x1="50" y1="56" x2="50" y2="92" />
          <line x1="65" y1="56" x2="65" y2="92" />
          <line x1="80" y1="56" x2="80" y2="92" />

          {/* Animated Energy Processing streams */}
          <line x1="15" y1="68" x2="85" y2="68" stroke="#059669" strokeWidth="1.5" strokeDasharray="1 3" className="animate-hf-scan-1" />
          <line x1="15" y1="80" x2="85" y2="80" stroke="#10b981" strokeWidth="1.8" strokeDasharray="3 2" className="animate-hf-scan-2" />
        </g>
        
        {/* Active electronic terminal nodes at bottom */}
        <circle cx="20" cy="74" r="2.2" fill="#10b981" className="animate-ping" style={{ animationDuration: '3s' }} />
        <circle cx="20" cy="74" r="1.5" fill="#ffffff" />
        <circle cx="35" cy="86" r="2.2" fill="#fbbf24" className="animate-pulse" style={{ animationDuration: '1.5s' }} />
        <circle cx="65" cy="62" r="1.8" fill="#34d399" />
        <circle cx="80" cy="74" r="1.8" fill="#10b981" />
        <circle cx="50" cy="80" r="2.2" fill="#34d399" className="animate-bounce" />

        {/* UPPER HALF: Giant Luminous Corporate Siphon Accumulating Massive Value */}
        <circle cx="50" cy="24" r="22" fill="url(#topAura)" className="animate-pulse" />

        <g className="animate-energy-surge" style={{ transformOrigin: '50% 24px' }}>
          {/* Thick shielding */}
          <rect x="45" y="6" width="10" height="34" rx="2" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x="43" y="4" width="14" height="38" rx="2.5" fill="none" stroke="#10b981" strokeWidth="0.8" />

          {/* Blazing central column representing captured wealth */}
          <rect x="46" y="7" width="8" height="32" rx="1.5" fill="url(#energyColGrad)" />
          
          {/* Inner crystal core */}
          <line x1="50" y1="9" x2="50" y2="37" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="2 2" />
        </g>

        {/* Orbit halos around the corporate accumulator */}
        <ellipse cx="50" cy="6" rx="9" ry="2.5" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
        <ellipse cx="50" cy="12" rx="11" ry="3" fill="none" stroke="#34d399" strokeWidth="1.0" />

        {/* Blazing rising particles */}
        <circle cx="49" cy="30" r="1.5" fill="#fbbf24" className="particle-flow" style={{ animationDelay: '0s', transformOrigin: '50% 50%' }} />
        <circle cx="51" cy="23" r="1.2" fill="#34d399" className="particle-flow" style={{ animationDelay: '1s', transformOrigin: '50% 50%' }} />
        <circle cx="50" cy="15" r="1.5" fill="#ffffff" className="particle-flow" style={{ animationDelay: '2s', transformOrigin: '50% 50%' }} />

        {/* Descriptive HUD Labels */}
        
        
      </svg>
    </div>
  );
}

// ==========================================
// 4. Slide 4 (Centralized Ownership Vs User Value - type: slide_contrast)
// ==========================================
export function Slide4CorporateMonopoly() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center p-4 rounded-3xl overflow-hidden bg-[#0a0e28] border-2 border-cyan-400 select-none shadow-[0_0_30px_rgba(6,182,212,0.25)]">
      {/* Background highly radiant cybernetics */}
      <div className="absolute inset-0 bg-[#030612]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(168,85,247,0.25),transparent_65%)] pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <radialGradient id="fortressGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0a0e28" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes drift-shard-1 {
            0% { transform: translate(0px, 0px) rotate(0deg); opacity: 0.95; }
            80% { transform: translate(32px, -8px) rotate(45deg); opacity: 0.95; }
            100% { transform: translate(40px, -10px) rotate(90deg); opacity: 0; }
          }
          @keyframes drift-shard-2 {
            0% { transform: translate(0px, 0px) rotate(15deg); opacity: 0.9; }
            85% { transform: translate(34px, 12px) rotate(-30deg); opacity: 0.9; }
            100% { transform: translate(41px, 14px) rotate(-45deg); opacity: 0; }
          }
          @keyframes drift-shard-3 {
            0% { transform: translate(0px, 0px) scale(1); opacity: 0.85; }
            90% { transform: translate(38px, 2px) scale(0.85); opacity: 0.9; }
            100% { transform: translate(42px, 3px) scale(0.5); opacity: 0; }
          }
          @keyframes fortress-pulse {
            0%, 100% { transform: scale(1); filter: drop-shadow(0 0 4px rgba(168,85,247,0.5)); }
            50% { transform: scale(1.04); filter: drop-shadow(0 0 12px rgba(168,85,247,0.8)); }
          }
          @keyframes pull-beam-scroll {
            0% { stroke-dashoffset: 15; }
            100% { stroke-dashoffset: 0; }
          }
          .float-shard-a {
            animation: drift-shard-1 2.5s infinite linear;
          }
          .float-shard-b {
            animation: drift-shard-2 3.5s infinite linear;
          }
          .float-shard-c {
            animation: drift-shard-3 3s infinite linear;
          }
          .animate-fortress {
            animation: fortress-pulse 2s ease-in-out infinite;
          }
          .animate-pull-beam {
            animation: pull-beam-scroll 1s linear infinite;
          }
        `}</style>

        {/* Ambient Grid Background with higher contrast */}
        <path d="M 5,10 L 95,10 M 5,90 L 95,90 M 10,5 L 10,95 M 90,5 L 90,95" stroke="#1d4ed8" strokeWidth="0.25" strokeDasharray="1 1" opacity="0.4" />

        {/* LEFT SIDE: Large, Blazing Floating Geometric Data Shards (User Value) */}
        {/* Shard A */}
        <g className="float-shard-a" style={{ transformOrigin: '20px 35px' }}>
          <polygon points="17,33 25,30 22,38 15,36" fill="#22d3ee" filter="drop-shadow(0 0 3px #22d3ee)" />
          <circle cx="20" cy="34" r="0.8" fill="#ffffff" />
        </g>
        {/* Shard B */}
        <g className="float-shard-b" style={{ transformOrigin: '14px 62px' }}>
          <polygon points="11,58 18,60 15,67 9,63" fill="#3b82f6" filter="drop-shadow(0 0 3px #3b82f6)" />
          <circle cx="14" cy="62" r="0.8" fill="#ffffff" />
        </g>
        {/* Shard C */}
        <g className="float-shard-c" style={{ transformOrigin: '25px 47px' }}>
          <polygon points="22,45 28,47 25,53 20,49" fill="#34d399" filter="drop-shadow(0 0 3px #34d399)" />
          <circle cx="24" cy="48" r="0.8" fill="#ffffff" />
        </g>
        
        {/* Static support shards in background */}
        <polygon points="8,25 12,23 9,28" fill="#0891b2" opacity="0.6" />
        <polygon points="28,75 32,73 30,79" fill="#059669" opacity="0.6" />

        {/* THICK GRAVITATIONAL PULL VECTORS (Highly stark visual paths drawing value to center) */}
        <g fill="none" strokeWidth="0.8">
          <line x1="22" y1="35" x2="65" y2="45" stroke="#c084fc" strokeDasharray="3 3" className="animate-pull-beam" opacity="0.8" />
          <line x1="25" y1="49" x2="63" y2="50" stroke="#f43f5e" strokeDasharray="2 2" className="animate-pull-beam" opacity="0.9" style={{ animationDuration: '0.6s' }} />
          <line x1="15" y1="62" x2="65" y2="55" stroke="#a855f7" strokeDasharray="4 2" className="animate-pull-beam" opacity="0.75" />
        </g>

        {/* RIGHT SIDE: Heavy Glowing Cybernetic Monolithic Fortress (Mega Corp Core) */}
        <circle cx="75" cy="50" r="22" fill="url(#fortressGlow)" />
        
        <g className="animate-fortress" style={{ transformOrigin: '75px 50px' }}>
          {/* Impenetrable Hexagonal Outer Fortress Wall */}
          <polygon points="75,25 96,37 96,63 75,75 54,63 54,37" fill="#0f0826" stroke="#c084fc" strokeWidth="1.2" />
          
          {/* Segmented inner laser grid */}
          <polygon points="75,29 92,39 92,61 75,71 58,61 58,39" fill="none" stroke="#a855f7" strokeWidth="0.75" strokeDasharray="4 1" />
          
          {/* Protected Vault Center Column */}
          <polygon points="75,34 88,41 88,59 75,66 62,59 62,41" fill="#1c0a35" stroke="#f43f5e" strokeWidth="1.2" />

          {/* Locked / Absorbed value nodes representing stolen fragments */}
          <g opacity="0.95">
            <polygon points="71,41 75,39 73,45" fill="#22d3ee" stroke="#fbbf24" strokeWidth="0.3" />
            <polygon points="79,47 83,50 78,54" fill="#34d399" stroke="#fbbf24" strokeWidth="0.3" />
            <polygon points="69,53 73,55 71,59" fill="#3b82f6" stroke="#f43f5e" strokeWidth="0.3" />
          </g>

          {/* Bright Electronic core lock lock indicators */}
          <rect x="73" y="47" width="4" height="4" fill="#f43f5e" rx="0.5" />
          <circle cx="75" cy="49" r="1.2" fill="#ffffff" className="animate-pulse" />
        </g>

        {/* Decorative Compass crosshairs */}
        <path d="M 51,47 H 59" stroke="#f43f5e" strokeWidth="1" />
        <path d="M 55,43 V 51" stroke="#f43f5e" strokeWidth="0.5" opacity="0.8" />
        
        
      </svg>
    </div>
  );
}

// ==========================================
// 5. Slide 5 (System Fracture and New Network - type: zoom_burst)
// ==========================================
export function Slide5TheBigShift() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#030614] p-4 rounded-3xl overflow-hidden border-2 border-emerald-400 select-none shadow-[0_0_30px_rgba(16,185,129,0.35)]">
      {/* Intense Glowing Backdrop Halo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.22),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[#02040c] opacity-40" />

      <svg viewBox="0 0 100 100" className="w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] md:w-[250px] md:h-[250px] select-none font-sans">
        <defs>
          <radialGradient id="s5BgGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#030614" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes break-topleft {
            0% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; }
            100% { transform: translate(-15px, -15px) rotate(-12deg); opacity: 0.15; }
          }
          @keyframes break-topright {
            0% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; }
            100% { transform: translate(15px, -13px) rotate(16deg); opacity: 0.15; }
          }
          @keyframes break-bottom {
            0% { transform: translate(0px, 0px) opacity: 1; }
            100% { transform: translate(1px, 18px) rotate(6deg); opacity: 0.15; }
          }
          @keyframes network-scale {
            0% { transform: scale(0.65); opacity: 0.2; }
            100% { transform: scale(1.08); opacity: 1; }
          }
          @keyframes pulse-node-glow {
            0%, 100% { filter: drop-shadow(0 0 2px #06b6d4) drop-shadow(0 0 4px #22c55e); transform: scale(1); }
            50% { filter: drop-shadow(0 0 6px #06b6d4) drop-shadow(0 0 10px #22c55e); transform: scale(1.1); }
          }
          .shatter-tl {
            animation: break-topleft 5s infinite alternate ease-in-out;
          }
          .shatter-tr {
            animation: break-topright 5s infinite alternate ease-in-out;
          }
          .shatter-b {
            animation: break-bottom 5s infinite alternate ease-in-out;
          }
          .intense-net {
            animation: network-scale 5s infinite alternate ease-in-out;
            transform-origin: 50px 50px;
          }
          .pulse-node-glow-act {
            animation: pulse-node-glow 1.8s infinite ease-in-out;
          }
        `}</style>

        {/* Central ambient high-tech visual glow */}
        <circle cx="50" cy="50" r="40" fill="url(#s5BgGradient)" opacity="0.9" />

        {/* UNDERNEATH NETWORK (Blinding Node Web revealed through gaps) */}
        <g className="intense-net">
          {/* Dense laser connection lines */}
          <g stroke="#22d3ee" strokeWidth="0.55" opacity="0.9">
            <line x1="50" y1="50" x2="25" y2="25" />
            <line x1="50" y1="50" x2="75" y2="25" />
            <line x1="50" y1="50" x2="80" y2="55" />
            <line x1="50" y1="50" x2="20" y2="60" />
            <line x1="50" y1="50" x2="50" y2="85" />
            
            {/* Outer rings connecting peripheral nodes */}
            <line x1="25" y1="25" x2="75" y2="25" stroke="#34d399" strokeWidth="0.45" />
            <line x1="75" y1="25" x2="80" y2="55" stroke="#34d399" strokeWidth="0.45" />
            <line x1="80" y1="55" x2="50" y2="85" stroke="#34d399" strokeWidth="0.45" />
            <line x1="50" y1="85" x2="20" y2="60" stroke="#34d399" strokeWidth="0.45" />
            <line x1="20" y1="60" x2="25" y2="25" stroke="#34d399" strokeWidth="0.45" />
          </g>

          {/* Central ultra dynamic nodes */}
          <circle cx="50" cy="50" r="5" fill="#34d399" className="pulse-node-glow-act" />
          <circle cx="50" cy="50" r="2" fill="#ffffff" />

          {/* Outward decentralized nodes */}
          <circle cx="25" cy="25" r="3" fill="#22d3ee" className="animate-pulse" />
          <circle cx="25" cy="25" r="1.2" fill="#ffffff" />
          
          <circle cx="75" cy="25" r="3" fill="#22d3ee" className="animate-pulse" />
          <circle cx="75" cy="25" r="1.2" fill="#ffffff" />
          
          <circle cx="80" cy="55" r="3" fill="#34d399" className="animate-pulse" />
          <circle cx="80" cy="55" r="1.2" fill="#ffffff" />
          
          <circle cx="50" cy="85" r="3.5" fill="#22d3ee" className="animate-pulse" />
          <circle cx="50" cy="85" r="1.5" fill="#ffffff" />
          
          <circle cx="20" cy="60" r="3" fill="#34d399" className="animate-pulse" />
          <circle cx="20" cy="60" r="1.2" fill="#ffffff" />

          {/* Micro structural elements */}
          <circle cx="35" cy="40" r="1" fill="#ffffff" />
          <circle cx="65" cy="42" r="1" fill="#ffffff" />
          <circle cx="52" cy="68" r="1" fill="#ffffff" />
        </g>

        {/* OVERLAY: Fracturing Rigid Dark Monolith Shell with thick glowing cracks */}
        {/* Fractured Piece Top-Left */}
        <g className="shatter-tl" style={{ transformOrigin: '50px 50px' }}>
          <polygon points="12,12 50,15 48,46 15,35" fill="#080c1e" stroke="#ef4444" strokeWidth="1" />
          <polygon points="12,12 50,15 48,46 15,35" fill="none" stroke="#fca5a5" strokeWidth="0.3" opacity="0.6" />
          <line x1="18" y1="18" x2="45" y2="18" stroke="#1c1f36" strokeWidth="0.5" />
          <circle cx="18" cy="18" r="0.8" fill="#ef4444" />
        </g>

        {/* Fractured Piece Top-Right */}
        <g className="shatter-tr" style={{ transformOrigin: '50px 50px' }}>
          <polygon points="50,15 88,12 85,45 52,48" fill="#080c1e" stroke="#ef4444" strokeWidth="1" />
          <polygon points="50,15 88,12 85,45 52,48" fill="none" stroke="#fca5a5" strokeWidth="0.3" opacity="0.6" />
          <line x1="82" y1="18" x2="55" y2="18" stroke="#1c1f36" strokeWidth="0.5" />
          <circle cx="82" cy="18" r="0.8" fill="#ef4444" />
        </g>

        {/* Fractured Piece Bottom */}
        <g className="shatter-b" style={{ transformOrigin: '50px 50px' }}>
          <polygon points="15,35 48,46 52,48 85,45 80,88 20,88" fill="#080c1e" stroke="#ef4444" strokeWidth="1" />
          <polygon points="15,35 48,46 52,48 85,45 80,88 20,88" fill="none" stroke="#fca5a5" strokeWidth="0.3" opacity="0.6" />
          {/* Old network text expiring */}
          
        </g>

        {/* Bright Electric Lightning/Crack Spark paths bursting out */}
        <path d="M 47,45 L 35,28 M 52,47 L 68,30 M 49,53 L 48,82" stroke="#ffffff" strokeWidth="1.4" filter="drop-shadow(0 0 3px #22d3ee)" />
        <path d="M 47,45 L 35,28 M 52,47 L 68,30 M 49,53 L 48,82" stroke="#22d3ee" strokeWidth="0.6" />
      </svg>
      {/* Decorative text */}
      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-[#34d399] font-extrabold max-w-[280px]">
        <span>DECENTRALIZED_ERUPTION</span>
        <span className="text-cyan-400 font-bold">STATUS: THE_BIG_SHIFT</span>
      </div>
    </div>
  );
}

// ==========================================
// 6. Slide 6 (Platform Ownership: User to Owner - type: stagger_icons)
// ==========================================
export function Slide6PlatformOwnership() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#07051a] p-4 rounded-3xl overflow-hidden border-2 border-emerald-400 select-none shadow-[0_0_30px_rgba(16,185,129,0.3)]">
      {/* Intense Glowing Backdrop Halo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.22),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[#02030f] opacity-35" />

      <svg viewBox="0 0 100 100" className="w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] md:w-[250px] md:h-[250px] select-none font-sans">
        <defs>
          <radialGradient id="ownerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#07051a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes matrix-wave {
            0%, 100% { opacity: 0.35; }
            50% { opacity: 0.95; }
          }
          @keyframes flow-forward {
            0% { stroke-dashoffset: 16; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes flow-backward {
            0% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 16; }
          }
          @keyframes glow-center {
            0%, 100% { filter: drop-shadow(0 0 3px #10b981) drop-shadow(0 0 6px #10b981); transform: scale(1); }
            50% { filter: drop-shadow(0 0 8px #10b981) drop-shadow(0 0 16px #3b82f6); transform: scale(1.11); }
          }
          .animate-flow-fw {
            animation: flow-forward 1.2s linear infinite;
          }
          .animate-flow-bw {
            animation: flow-backward 1.6s linear infinite;
          }
          .animate-center-node {
            animation: glow-center 2.2s ease-in-out infinite;
          }
          .matrix-dot {
            animation: matrix-wave 3.5s infinite ease-in-out;
          }
        `}</style>

        {/* Ambient Halo behind the main owner node */}
        <circle cx="50" cy="50" r="35" fill="url(#ownerGlow)" />

        {/* DEEP GRID MATRIX (Representing the Platform Grid) */}
        <g opacity="0.3">
          {/* Orthogonal grid background */}
          <path d="M 0,10 H 100 M 0,25 H 100 M 0,40 H 100 M 0,55 H 100 M 0,70 H 100 M 0,85 H 100" stroke="#3b82f6" strokeWidth="0.15" />
          <path d="M 10,0 V 100 M 25,0 V 100 M 40,0 V 100 M 55,0 V 100 M 70,0 V 100 M 85,0 V 100" stroke="#3b82f6" strokeWidth="0.15" />
        </g>

        {/* Outer geometric network boundary ticks */}
        <polygon points="50,12 83,31 83,69 50,88 17,69 17,31" fill="none" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.9" />
        <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="none" stroke="#1d4ed8" strokeWidth="0.25" opacity="0.55" />

        {/* Matrix Nodes (Peripheral Grid Taps) */}
        <g stroke="#3b82f6" strokeWidth="0.5" fill="#07051a">
          <circle cx="50" cy="12" r="2.2" className="matrix-dot" style={{ animationDelay: '0s' }} />
          <circle cx="83" cy="31" r="2.2" className="matrix-dot" style={{ animationDelay: '0.6s' }} />
          <circle cx="83" cy="69" r="2.2" className="matrix-dot" style={{ animationDelay: '1.2s' }} />
          <circle cx="50" cy="88" r="2.2" className="matrix-dot" style={{ animationDelay: '1.8s' }} />
          <circle cx="17" cy="69" r="2.2" className="matrix-dot" style={{ animationDelay: '2.4s' }} />
          <circle cx="17" cy="31" r="2.2" className="matrix-dot" style={{ animationDelay: '3s' }} />
        </g>

        {/* RADIAL CONNECTION HIGHWAYS WITH BIDIRECTIONAL FLOW */}
        <g fill="none" strokeWidth="0.8">
          {/* Core radial paths */}
          <line x1="50" y1="50" x2="50" y2="12" stroke="#10b981" strokeDasharray="3 3" className="animate-flow-fw" />
          <line x1="50" y1="50" x2="83" y2="31" stroke="#3b82f6" strokeDasharray="3 2" className="animate-flow-bw" />
          <line x1="50" y1="50" x2="83" y2="69" stroke="#10b981" strokeDasharray="4 2" className="animate-flow-fw" />
          <line x1="50" y1="50" x2="50" y2="88" stroke="#3b82f6" strokeDasharray="3 3" className="animate-flow-bw" />
          <line x1="50" y1="50" x2="17" y2="69" stroke="#10b981" strokeDasharray="2 4" className="animate-flow-fw" />
          <line x1="50" y1="50" x2="17" y2="31" stroke="#3b82f6" strokeDasharray="4 4" className="animate-flow-bw" />
        </g>

        {/* INTENSELY GLOWING CENTRAL USER NODE (Anchoring & Owning) */}
        <g className="animate-center-node" style={{ transformOrigin: '50px 50px' }}>
          {/* Concentric high-efficiency anchoring rings */}
          <circle cx="50" cy="50" r="11" fill="none" stroke="#10b981" strokeWidth="0.35" strokeDasharray="2 3" opacity="0.7" />
          <circle cx="50" cy="50" r="8" fill="none" stroke="#22d3ee" strokeWidth="0.6" opacity="0.95" />
          
          {/* The ownership core */}
          <circle cx="50" cy="50" r="5" fill="#10b981" />
          <circle cx="50" cy="50" r="2.5" fill="#ffffff" />
        </g>

        {/* Telemetry/HUD Details */}
        
        <circle cx="50" cy="50" r="1.3" fill="none" stroke="#ffffff" strokeWidth="0.35" className="animate-ping" style={{ animationDuration: '2.5s' }} />
      </svg>

      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-emerald-400 font-extrabold max-w-[280px]">
        <span>MUTUAL_NETWORK</span>
        <span className="text-yellow-400 font-bold">MUTUALIZATION // COMMITTED</span>
      </div>
    </div>
  );
}

// ==========================================
// 7. Slide 7 (Amazon Stock - Earning corporate shares - type: stagger_blocks)
// ==========================================
export function Slide7AmazonShare() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#0c1435] p-5 rounded-3xl overflow-hidden border-2 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.25)]">
      <div className="absolute inset-0 bg-[#04081c]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_bottom,rgba(249,115,22,0.22),transparent_70%)] pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <radialGradient id="giantCoreAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.75" />
            <stop offset="60%" stopColor="#0891b2" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0c1435" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes sphere-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes orbit-shard-x1 {
            0% { transform: translate(0px, 0px); opacity: 0.3; }
            20% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translate(-42px, 32px); opacity: 0.15; }
          }
          @keyframes orbit-shard-x2 {
            0% { transform: translate(5px, -5px); opacity: 0.1; }
            30% { opacity: 0.95; }
            95% { opacity: 0.95; }
            100% { transform: translate(-42px, 32px); opacity: 0.15; }
          }
          @keyframes node-pulse {
            0%, 100% { filter: drop-shadow(0 0 4px #f97316); transform: scale(1); }
            50% { filter: drop-shadow(0 0 12px #fb8c00); transform: scale(1.08); }
          }
          .giant-core-spin {
            animation: sphere-spin 12s linear infinite;
            transform-origin: 72px 35px;
          }
          .orbit-arc-1 {
            animation: orbit-shard-x1 2.5s infinite linear;
          }
          .orbit-arc-2 {
            animation: orbit-shard-x2 3.8s infinite linear;
          }
          .glow-orange-node {
            animation: node-pulse 2s ease-in-out infinite;
          }
        `}</style>

        {/* Orbit dotted trajectory lines guiding visual flight (Brighter and thicker) */}
        <path d="M 72,35 Q 40,40 25,70" fill="none" stroke="#f97316" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.8" />
        <path d="M 80,30 Q 30,25 25,70" fill="none" stroke="#22d3ee" strokeWidth="0.6" strokeDasharray="4 3" opacity="0.65" />

        {/* RIGHT BACKGROUND: GIANT INTERCONNECTED DATA-CORE (The Mega corporate structure) */}
        <circle cx="72" cy="35" r="24" fill="url(#giantCoreAura)" />
        
        <g className="giant-core-spin" style={{ transformOrigin: '72px 35px' }}>
          {/* Wireframe outer rings */}
          <circle cx="72" cy="35" r="18" fill="none" stroke="#22d3ee" strokeWidth="0.8" strokeDasharray="5, 2" />
          <circle cx="72" cy="35" r="14" fill="none" stroke="#0891b2" strokeWidth="0.65" />
          <circle cx="72" cy="35" r="8" fill="none" stroke="#ffffff" strokeWidth="1" />
          
          {/* Radial spoke structure */}
          <line x1="72" y1="17" x2="72" y2="53" stroke="#22d3ee" strokeWidth="0.4" />
          <line x1="54" y1="35" x2="90" y2="35" stroke="#22d3ee" strokeWidth="0.4" />
          <line x1="59" y1="22" x2="85" y2="48" stroke="#22d3ee" strokeWidth="0.4" />
          <line x1="59" y1="48" x2="85" y2="22" stroke="#22d3ee" strokeWidth="0.4" />

          {/* Core matrix details */}
          <rect x="71" y="34" width="2.5" height="2.5" fill="#ffffff" />
          <circle cx="62" cy="27" r="1.5" fill="#f97316" className="animate-pulse" />
          <circle cx="82" cy="43" r="1.5" fill="#0891b2" />
        </g>

        {/* HUD Ring borders around corporate sphere */}
        <circle cx="72" cy="35" r="22.5" fill="none" stroke="#22d3ee" strokeWidth="0.35" opacity="0.7" />
        

        {/* DETACHING BRIGHT FLYING SHARDS ELEVATING TOWARDS USER (Orbiting orange assets) */}
        <g className="orbit-arc-1" style={{ transformOrigin: '72px 35px' }}>
          <polygon points="69,32 74,29 71,37" fill="#f97316" filter="drop-shadow(0 0 3px #f97316)" />
        </g>
        <g className="orbit-arc-2" style={{ transformOrigin: '72px 35px' }}>
          <polygon points="65,38 71,35 68,42" fill="#ffedd5" filter="drop-shadow(0 0 3px #fb923c)" />
        </g>

        {/* FOREGROUND LEFT: Glowing User Ownership Node (Orange and Gold Accents) */}
        <g className="glow-orange-node" style={{ transformOrigin: '25px 70px' }}>
          {/* Glowing user anchor */}
          <circle cx="25" cy="70" r="10" fill="none" stroke="#f97316" strokeWidth="1" strokeDasharray="3, 1.5" />
          <circle cx="25" cy="70" r="5.5" fill="#f97316" />
          <circle cx="25" cy="70" r="2.5" fill="#ffffff" />
        </g>

        {/* Local user data terminal */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 8. Slide 8 (Real Guaranteed Shield - type: shield_draw)
// ==========================================
export function Slide8ShieldCheck() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#020512] p-4 rounded-3xl overflow-hidden border-2 border-cyan-400 select-none shadow-[0_0_30px_rgba(6,182,212,0.35)]">
      {/* Ambient backdrop glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.22),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[#010208] opacity-40" />

      <svg viewBox="0 0 100 100" className="w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] md:w-[250px] md:h-[250px] select-none font-sans">
        <defs>
          {/* Glass prism gradient */}
          <linearGradient id="prismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#0891b2" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.4" />
          </linearGradient>
          
          <linearGradient id="prismBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>

          {/* Verification scan sweep gradient */}
          <linearGradient id="scanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>

        <style>{`
          @keyframes line-glow {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.95; }
          }
          @keyframes sweep-line {
            0% { transform: translateY(-35px); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(35px); opacity: 0; }
          }
          @keyframes rotate-hud {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes rotate-hud-rev {
            0% { transform: rotate(360deg); }
            100% { transform: rotate(0deg); }
          }
          @keyframes prism-float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-3px) rotate(1deg); }
          }
          .animate-line-pulsing {
            animation: line-glow 2s infinite ease-in-out;
          }
          .animate-sweep-grid {
            animation: sweep-line 3s infinite linear;
          }
          .animate-prism-float {
            animation: prism-float 4s infinite ease-in-out;
            transform-origin: 50px 50px;
          }
          .animate-rotate-clock {
            animation: rotate-hud 20s infinite linear;
            transform-origin: 50px 50px;
          }
          .animate-rotate-clock-rev {
            animation: rotate-hud-rev 12s infinite linear;
            transform-origin: 50px 50px;
          }
        `}</style>

        {/* 1. CYBERNETIC CHRONOMETER / CALENDAR BACKDROP (Weekly precision) */}
        <g opacity="0.3" className="animate-rotate-clock">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#22d3ee" strokeWidth="0.35" strokeDasharray="3 4" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#0891b2" strokeWidth="0.25" strokeDasharray="15 8" />
          {/* Subtle calendar dial lines */}
          <line x1="50" y1="6" x2="50" y2="10" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="50" y1="90" x2="50" y2="94" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="6" y1="50" x2="10" y2="50" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="90" y1="50" x2="94" y2="50" stroke="#22d3ee" strokeWidth="0.5" />
          
          
          
          
          
        </g>
        
        <g opacity="0.25" className="animate-rotate-clock-rev">
          <circle cx="50" cy="50" r="34" fill="none" stroke="#fbbf24" strokeWidth="0.35" strokeDasharray="8 12" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#ffffff" strokeWidth="0.15" strokeDasharray="1 1" />
        </g>
        
        {/* Real-time sync ticks */}
        <g opacity="0.4" stroke="#22d3ee" strokeWidth="0.3">
          <line x1="12" y1="12" x2="18" y2="12" />
          <line x1="12" y1="12" x2="12" y2="18" />
          <line x1="88" y1="12" x2="82" y2="12" />
          <line x1="88" y1="12" x2="88" y2="18" />
          <line x1="12" y1="88" x2="18" y2="88" />
          <line x1="12" y1="88" x2="12" y2="82" />
          <line x1="88" y1="88" x2="82" y2="88" />
          <line x1="88" y1="88" x2="88" y2="82" />
        </g>

        {/* 2. UNDENIABLE HIGH-TECH LASER VERIFICATION GRID */}
        <g opacity="0.35">
          <line x1="15" y1="20" x2="85" y2="20" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          <line x1="15" y1="35" x2="85" y2="35" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          <line x1="15" y1="65" x2="85" y2="65" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          <line x1="15" y1="80" x2="85" y2="80" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          
          <line x1="20" y1="15" x2="20" y2="85" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          <line x1="35" y1="15" x2="35" y2="85" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          <line x1="65" y1="15" x2="65" y2="85" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
          <line x1="80" y1="15" x2="80" y2="85" stroke="#0891b2" strokeWidth="0.3" strokeDasharray="2 2" className="animate-line-pulsing" />
        </g>

        {/* Horizontal Laser validation plane sweep */}
        <g transform="translate(0, 50)" className="animate-sweep-grid">
          <line x1="10" y1="0" x2="90" y2="0" stroke="url(#scanGrad)" strokeWidth="1.8" />
          <line x1="10" y1="0" x2="90" y2="0" stroke="#ffffff" strokeWidth="0.65" opacity="0.9" />
          <circle cx="15" cy="0" r="1.5" fill="#ffffff" />
          <circle cx="85" cy="0" r="1.5" fill="#ffffff" />
        </g>

        {/* 3. CRYSTAL-CLEAR GLOWING TRANSPARENT DATA-PRISMS (Symmetrical Layout) */}
        <g className="animate-prism-float">
          {/* Underlay Ambient Glow of Prism */}
          <polygon points="50,18 78,50 50,82 22,50" fill="url(#prismGrad)" opacity="0.8" />

          {/* Faceted inner lines (Geometric crystallographic cuts) */}
          <polygon points="50,18 78,50 50,50" fill="#22d3ee" fillOpacity="0.08" stroke="url(#prismBorderGrad)" strokeWidth="0.4" />
          <polygon points="50,18 22,50 50,50" fill="#ffffff" fillOpacity="0.05" stroke="url(#prismBorderGrad)" strokeWidth="0.4" />
          <polygon points="50,82 78,50 50,50" fill="#a855f7" fillOpacity="0.08" stroke="url(#prismBorderGrad)" strokeWidth="0.4" />
          <polygon points="50,82 22,50 50,50" fill="#0c0a0f" fillOpacity="0.2" stroke="url(#prismBorderGrad)" strokeWidth="0.4" />

          {/* Outer crystal edge bounds */}
          <polygon points="50,18 78,50 50,82 22,50" fill="none" stroke="#22d3ee" strokeWidth="1.2" filter="drop-shadow(0 0 3px #22d3ee)" />
          <polygon points="50,18 78,50 50,82 22,50" fill="none" stroke="#ffffff" strokeWidth="0.5" />

          {/* Perfect laser verification intersection points */}
          <g fill="#ffffff">
            <circle cx="50" cy="18" r="1.5" className="animate-pulse" />
            <circle cx="78" cy="50" r="1.5" className="animate-pulse" />
            <circle cx="50" cy="82" r="1.5" className="animate-pulse" />
            <circle cx="22" cy="50" r="1.5" className="animate-pulse" />
            {/* Center focus */}
            <circle cx="50" cy="50" r="2.2" fill="#22d3ee" className="animate-ping" style={{ animationDuration: '2s' }} />
            <circle cx="50" cy="50" r="1" />
          </g>
          
          <line x1="50" y1="18" x2="50" y2="82" stroke="#ffffff" strokeWidth="0.3" strokeDasharray="1 3" opacity="0.8" />
          <line x1="22" y1="50" x2="78" y2="50" stroke="#ffffff" strokeWidth="0.3" strokeDasharray="1 3" opacity="0.8" />
        </g>

        {/* 4. VERIFICATION HUD LABELS */}
        
        <rect x="25" y="91.5" width="50" height="4.5" fill="#080721" rx="1" stroke="#22d3ee" strokeWidth="0.3" opacity="0.85" />
        
      </svg>

      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-cyan-300 font-extrabold max-w-[280px]">
        <span>MATHEMATICAL_CERTAINTY</span>
        <span className="text-purple-400 font-bold">EXECUTION // SECURE</span>
      </div>
    </div>
  );
}

// ==========================================
// 9. Slide 9 (Blockchain Nodes - type: stagger_blocks)
// ==========================================
export function Slide9BlockchainNodes() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#020516] p-4 rounded-3xl overflow-hidden border-2 border-cyan-400 select-none shadow-[0_0_30px_rgba(6,182,212,0.35)]">
      {/* Radiant Glowing Backdrop Halo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.25),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[#010207] opacity-40" />

      <svg viewBox="0 0 100 100" className="w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] md:w-[250px] md:h-[250px] select-none font-sans">
        <defs>
          <linearGradient id="cyberLinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          
          <radialGradient id="nodePulseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes perspective-flow {
            0% { stroke-dashoffset: 40; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes block-hover {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-3px); }
          }
          @keyframes glow-pulse {
            0%, 100% { fill-opacity: 0.15; }
            50% { fill-opacity: 0.45; }
          }
          .animate-flow-chain {
            animation: perspective-flow 2.2s linear infinite;
          }
          .animate-block-1 {
            animation: block-hover 4s infinite ease-in-out;
            transform-origin: 22px 62px;
          }
          .animate-block-2 {
            animation: block-hover 4s infinite ease-in-out;
            animation-delay: 1s;
            transform-origin: 42px 47px;
          }
          .animate-block-3 {
            animation: block-hover 4s infinite ease-in-out;
            animation-delay: 2s;
            transform-origin: 60px 35px;
          }
          .animate-block-4 {
            animation: block-hover 4s infinite ease-in-out;
            animation-delay: 3s;
            transform-origin: 76px 25px;
          }
          .block-glow-ring {
            animation: glow-pulse 2s infinite ease-in-out;
          }
        `}</style>

        {/* Perspective Background Grid Lines */}
        <g stroke="#1e293b" strokeWidth="0.25" opacity="0.4">
          <line x1="5" y1="90" x2="95" y2="90" />
          <line x1="10" y1="75" x2="90" y2="75" />
          <line x1="15" y1="60" x2="85" y2="60" />
          <line x1="20" y1="45" x2="80" y2="45" />
          <line x1="25" y1="30" x2="75" y2="30" />
          <line x1="30" y1="15" x2="70" y2="15" />
          
          <line x1="10" y1="95" x2="40" y2="5" />
          <line x1="36" y1="95" x2="52" y2="5" />
          <line x1="64" y1="95" x2="64" y2="5" />
          <line x1="90" y1="95" x2="76" y2="5" />
        </g>

        {/* Ambient Halo connecting blocks */}
        <path d="M 22,62 L 42,47 L 60,35 L 76,25" fill="none" stroke="#22d3ee" strokeWidth="4" opacity="0.08" strokeLinecap="round" />

        {/* UNBREAKABLE ENCRYPTED ENERGY LINKS (Perspective Chain Flow) */}
        <g fill="none" stroke="url(#cyberLinkGrad)" strokeLinecap="round">
          {/* Main underlying light highways */}
          <path d="M 22,62 L 42,47 L 60,35 L 76,25" strokeWidth="1.2" opacity="0.9" />
          {/* Intense lightning dashes passing through the chain */}
          <path d="M 22,62 L 42,47 L 60,35 L 76,25" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="6 20" strokeDashoffset="0" className="animate-flow-chain" />
          <path d="M 22,62 L 42,47 L 60,35 L 76,25" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 10" strokeDashoffset="0" className="animate-flow-chain" style={{ animationDuration: '1.2s' }} />
        </g>

        {/* 3D ISOMETRIC SECURE DATA BLOCKS (Drawn with coordinates & perspective scaling) */}

        {/* BLOCK 4: Far Background (Smallest) */}
        <g className="animate-block-4">
          <circle cx="76" cy="25" r="9" fill="url(#nodePulseGlow)" className="block-glow-ring" />
          {/* Top Face */}
          <polygon points="76,21.8 79.2,25 76,28.2 72.8,25" fill="#1e1b4b" stroke="#818cf8" strokeWidth="0.4" />
          {/* Left Face */}
          <polygon points="72.8,25 76,28.2 76,31.4 72.8,28.2" fill="#0f172a" stroke="#818cf8" strokeWidth="0.4" />
          {/* Right Face */}
          <polygon points="76,28.2 79.2,25 79.2,28.2 76,31.4" fill="#312e81" stroke="#818cf8" strokeWidth="0.4" />
          
        </g>

        {/* BLOCK 3: Mid-Ground Back */}
        <g className="animate-block-3">
          <circle cx="60" cy="35" r="11" fill="url(#nodePulseGlow)" className="block-glow-ring" />
          {/* Top Face */}
          <polygon points="60,30.8 64.2,35 60,39.2 55.8,35" fill="#1e1548" stroke="#3b82f6" strokeWidth="0.5" />
          {/* Left Face */}
          <polygon points="55.8,35 60,39.2 60,43.4 55.8,39.2" fill="#0b0f19" stroke="#3b82f6" strokeWidth="0.5" />
          {/* Right Face */}
          <polygon points="60,39.2 64.2,35 64.2,39.2 60,43.4" fill="#1d1554" stroke="#3b82f6" strokeWidth="0.5" />
          
        </g>

        {/* BLOCK 2: Mid-Ground Close */}
        <g className="animate-block-2">
          <circle cx="42" cy="47" r="13" fill="url(#nodePulseGlow)" className="block-glow-ring" />
          {/* Top Face */}
          <polygon points="42,41.5 47.5,47 42,52.5 36.5,47" fill="#082f49" stroke="#06b6d4" strokeWidth="0.65" />
          {/* Left Face */}
          <polygon points="36.5,47 42,52.5 42,58 36.5,52.5" fill="#030712" stroke="#06b6d4" strokeWidth="0.65" />
          {/* Right Face */}
          <polygon points="42,52.5 47.5,47 47.5,52.5 42,58" fill="#0369a1" stroke="#06b6d4" strokeWidth="0.65" />
          
        </g>

        {/* BLOCK 1: Foreground (Largest & Heaviest) */}
        <g className="animate-block-1">
          <circle cx="22" cy="62" r="16" fill="url(#nodePulseGlow)" className="block-glow-ring" />
          {/* Top Face */}
          <polygon points="22,55 29,62 22,69 15,62" fill="#0f172a" stroke="#22d3ee" strokeWidth="0.8" />
          <polygon points="22,55 29,62 22,69 15,62" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.5" />
          {/* Left Face */}
          <polygon points="15,62 22,69 22,76 15,69" fill="#020617" stroke="#22d3ee" strokeWidth="0.8" />
          {/* Right Face */}
          <polygon points="22,69 29,62 29,69 22,76" fill="#1e293b" stroke="#22d3ee" strokeWidth="0.8" />
          {/* Embedded Core Data Symbol */}
          <circle cx="22" cy="65.5" r="2.5" fill="#22d3ee" className="animate-pulse" />
          
        </g>

        {/* Floating cyber particles */}
        <circle cx="28" cy="40" r="0.8" fill="#22d3ee" className="animate-pulse" />
        <circle cx="50" cy="72" r="0.6" fill="#a855f7" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
        <circle cx="70" cy="55" r="0.8" fill="#ffffff" className="animate-pulse" style={{ animationDelay: '1.4s' }} />
        <circle cx="34" cy="22" r="0.7" fill="#34d399" className="animate-pulse" />

        {/* HUD Details */}
        
        <rect x="52" y="10" width="36" height="4" fill="#080721" rx="0.5" stroke="#3b82f6" strokeWidth="0.2" opacity="0.8" />
        
      </svg>

      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-cyan-400 font-extrabold max-w-[280px]">
        <span>BLOCK_ARCHITECTURE</span>
        <span className="text-yellow-400 font-bold">CHAINS_SYNC // HEALTH_OK</span>
      </div>
    </div>
  );
}

// ==========================================
// 10. Slide 10 (Bitcoin Iceberg - type: zoom_burst)
// ==========================================
export function Slide10BitcoinIceberg() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#070518] p-4 rounded-3xl overflow-hidden border-2 border-amber-500 select-none shadow-[0_0_30px_rgba(245,158,11,0.3)]">
      {/* Intense Glowing Backdrop Halos */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(6,182,212,0.15),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[#020108] opacity-35" />

      <svg viewBox="0 0 100 100" className="w-[190px] h-[190px] sm:w-[220px] sm:h-[220px] md:w-[250px] md:h-[250px] select-none font-sans">
        <defs>
          <radialGradient id="icebergCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#070518" stopOpacity="0" />
          </radialGradient>
          
          <radialGradient id="goldPeakGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#070518" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          @keyframes peak-bounce {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-3px) rotate(1deg); }
          }
          @keyframes ocean-ripple {
            0% { stroke-dashoffset: 40; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes pulse-light {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
          }
          .animate-peak {
            animation: peak-bounce 4s infinite ease-in-out;
            transform-origin: 50px 30px;
          }
          .animate-ocean {
            animation: ocean-ripple 4s linear infinite;
          }
          .animate-pulse-light {
            animation: pulse-light 1.5s infinite ease-in-out;
          }
        `}</style>

        {/* 1. Above visual space: Sky Star coordinates */}
        <g opacity="0.3">
          <circle cx="15" cy="15" r="0.4" fill="#ffffff" />
          <circle cx="22" cy="35" r="0.6" fill="#f59e0b" className="animate-pulse" />
          <circle cx="80" cy="18" r="0.5" fill="#ffffff" />
          <circle cx="74" cy="40" r="0.4" fill="#22d3ee" />
        </g>

        {/* 2. Floating Bitcoin Peak on surface (Spectacular Gold Monolith) */}
        <circle cx="50" cy="30" r="16" fill="url(#goldPeakGlow)" opacity="0.8" />
        <g className="animate-peak">
          {/* Double overlapping golden crystal facet */}
          <polygon points="50,11 65,30 50,49 35,30" fill="#291a0c" stroke="#f59e0b" strokeWidth="1" />
          <polygon points="50,11 65,30 50,30" fill="#fbbf24" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="0.4" />
          <polygon points="50,49 35,30 50,30" fill="#78350f" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="0.4" />
          
          {/* Inner glowing Bitcoin core symbols */}
          
          

          <polygon points="50,7 69,30 50,53 31,30" fill="none" stroke="#fbbf24" strokeWidth="0.3" strokeDasharray="2 3" opacity="0.7" />
        </g>

        {/* 3. Electronic Water boundary line across the middle */}
        <g opacity="0.9">
          {/* Ocean plane grid */}
          <line x1="5" y1="52" x2="95" y2="52" stroke="#22d3ee" strokeWidth="1.2" />
          <line x1="5" y1="52" x2="95" y2="52" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="8 12" strokeDashoffset="0" className="animate-ocean" />
          
        </g>
        
        {/* 4. Massive submerged block layers showing tech scale (Blockchain Iceberg base) */}
        <g>
          <circle cx="50" cy="72" r="24" fill="url(#icebergCoreGlow)" />
        </g>

        {/* Complex cyber mesh geometry representing massive foundation */}
        <g fill="none" strokeLinecap="round" opacity="0.9">
          {/* Solid base triangles */}
          <polygon points="50,52 82,88 18,88" fill="#081829" fillOpacity="0.35" stroke="#06b6d4" strokeWidth="0.8" />
          
          {/* Structural network grid links within the iceberg */}
          <line x1="50" y1="52" x2="50" y2="88" stroke="#22d3ee" strokeWidth="0.65" />
          <line x1="18" y1="88" x2="50" y2="70" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 1" />
          <line x1="82" y1="88" x2="50" y2="70" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 1" />
          <line x1="34" y1="70" x2="66" y2="70" stroke="#22d3ee" strokeWidth="0.4" />
          
          {/* Underwater nodes */}
          <circle cx="34" cy="70" r="1.5" fill="#34d399" />
          <circle cx="66" cy="70" r="1.5" fill="#22d3ee" />
          <circle cx="50" cy="70" r="2.5" fill="#ffffff" className="animate-pulse-light" />
          <circle cx="50" cy="70" r="1.2" fill="#0891b2" />
          
          <circle cx="30" cy="80" r="1.6" fill="#22d3ee" className="animate-pulse" />
          <circle cx="70" cy="80" r="1.6" fill="#34d399" className="animate-pulse" />
          <circle cx="50" cy="88" r="2.8" fill="#06b6d4" />
          <circle cx="50" cy="88" r="1.2" fill="#ffffff" />
        </g>

        {/* Informative underwater labels */}
        
        
      </svg>

      <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[9px] font-mono tracking-widest text-amber-400 font-extrabold max-w-[280px]">
        <span>BITCOIN_SURFACE</span>
        <span className="text-cyan-400 font-bold">ICEBERG_FOUNDATION // SECURE</span>
      </div>
    </div>
  );
}

// ==========================================
// 8. Slide 12 (Decentralized Self-Healing Security Nest -> Simplifying Blockchain)
// ==========================================
export function Slide12DecentralizedSecurity() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Data streaming continuously along connecting pathways
      gsap.fromTo('.gsap-data-stream',
        { strokeDashoffset: 16 },
        { strokeDashoffset: 0, duration: 1.8, repeat: -1, ease: 'none' }
      );

      // 2. Processing Block: glowing core and circuit blinking
      gsap.to('.process-core-dot', {
        scale: 1.3,
        opacity: 0.6,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        transformOrigin: '50% 50%'
      });
      gsap.fromTo('.process-node-dot',
        { opacity: 0.3 },
        { opacity: 1, duration: 1, repeat: -1, yoyo: true, stagger: { each: 0.2, from: 'random' }, ease: 'sine.inOut' }
      );

      // 3. Encryption Block: shield rings rotation and lock shackle micro-wiggle
      gsap.to('.encrypt-shield-ring', {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      });
      gsap.to('.encrypt-lock-shackle', {
        y: -0.4,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });

      // 4. Recording Block: sequential data row writes (flicker log writes)
      gsap.fromTo('.record-ledger-row',
        { fillOpacity: 0.4 },
        { fillOpacity: 1, duration: 1.2, repeat: -1, yoyo: true, stagger: 0.3, ease: 'sine.inOut' }
      );
      gsap.fromTo('.record-status-dot',
        { fill: '#1e293b' },
        { fill: '#10b981', duration: 0.6, repeat: -1, yoyo: true, stagger: 0.2, ease: 'power1.inOut' }
      );

      // 5. Subtle hover levitations for each stage block
      gsap.to('.gsap-block-process', { y: -1, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.gsap-block-encrypt', { y: 1.2, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.gsap-block-record', { y: -0.8, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center p-2 rounded-3xl overflow-hidden select-none">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Gradients for ambient glows */}
          <radialGradient id="processGlow" cx="20%" cy="50%" r="20%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="encryptGlow" cx="50%" cy="50%" r="20%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="recordGlow" cx="80%" cy="50%" r="20%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0000" stopOpacity="0" />
          </radialGradient>

          {/* Glowing stroke gradients for connection streams */}
          <linearGradient id="streamLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="streamRight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Outer subtle backdrop glows */}
        <circle cx="20" cy="50" r="18" fill="url(#processGlow)" />
        <circle cx="50" cy="50" r="18" fill="url(#encryptGlow)" />
        <circle cx="80" cy="50" r="18" fill="url(#recordGlow)" />

        {/* --- Connecting Streams --- */}
        <g strokeWidth="0.8" strokeLinecap="round" fill="none">
          {/* Static underlying tubes */}
          <line x1="20" y1="50" x2="50" y2="50" stroke="#112240" strokeWidth="1" />
          <line x1="50" y1="50" x2="80" y2="50" stroke="#112240" strokeWidth="1" />

          {/* Active moving energy streams */}
          <line x1="20" y1="50" x2="50" y2="50" stroke="url(#streamLeft)" className="gsap-data-stream" style={{ strokeDasharray: '4, 12' }} />
          <line x1="50" y1="50" x2="80" y2="50" stroke="url(#streamRight)" className="gsap-data-stream" style={{ strokeDasharray: '4, 12' }} />
        </g>

        {/* --- BLOCK 1: Processing Central Unit (20, 50) --- */}
        <g className="gsap-block-process">
          {/* Outer Diamond Shield casing */}
          <polygon points="20,38 32,50 20,62 8,50" stroke="rgba(6, 182, 212, 0.25)" strokeWidth="0.6" fill="none" strokeDasharray="2, 2" />
          <polygon points="20,40 30,50 20,60 10,50" stroke="#06b6d4" strokeWidth="1" fill="#020813" />

          {/* Algorithmic Processing circuitry nodes */}
          <path d="M 16,46 L 20,50 L 24,46 M 16,54 L 20,50 L 24,54" stroke="#22d3ee" strokeWidth="0.6" fill="none" />
          <circle cx="20" cy="50" r="1.6" fill="#ffffff" className="process-core-dot" />
          <circle cx="16" cy="46" r="1" fill="#22d3ee" className="process-node-dot" />
          <circle cx="24" cy="46" r="1" fill="#22d3ee" className="process-node-dot" />
          <circle cx="16" cy="54" r="1" fill="#22d3ee" className="process-node-dot" />
          <circle cx="24" cy="54" r="1" fill="#22d3ee" className="process-node-dot" />
        </g>

        {/* --- BLOCK 2: Encryption Security Vault (50, 50) --- */}
        <g className="gsap-block-encrypt">
          {/* Outer Diamond Shield casing */}
          <polygon points="50,38 62,50 50,62 38,50" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="0.6" fill="none" strokeDasharray="2, 2" />
          <polygon points="50,40 60,50 50,60 40,50" stroke="#10b981" strokeWidth="1" fill="#02130c" />

          {/* Shield Rings */}
          <circle cx="50" cy="50" r="5.5" stroke="#34d399" strokeWidth="0.4" fill="none" strokeDasharray="2 1" className="encrypt-shield-ring" />
          
          {/* Cryptographic lock symbol absolutely drawn inside (50,50) */}
          <path d="M 48.2,49.5 A 1.8 1.8 0 0 1 51.8,49.5" stroke="#a7f3d0" strokeWidth="0.7" fill="none" className="encrypt-lock-shackle" />
          <rect x="47.5" y="49.5" width="5" height="3.5" rx="0.8" fill="#10b981" />
          <circle cx="50" cy="51.2" r="0.4" fill="#042f1a" />
        </g>

        {/* --- BLOCK 3: Recording Permanent Ledger (80, 50) --- */}
        <g className="gsap-block-record">
          {/* Outer Diamond Shield casing */}
          <polygon points="80,38 92,50 80,62 68,50" stroke="rgba(59, 130, 246, 0.25)" strokeWidth="0.6" fill="none" strokeDasharray="2, 2" />
          <polygon points="80,40 90,50 80,60 70,50" stroke="#3b82f6" strokeWidth="1" fill="#020c1b" />

          {/* Permanent Data storage Ledgers */}
          <rect x="76.5" y="45.5" width="7" height="1.8" rx="0.4" fill="#60a5fa" className="record-ledger-row" />
          <rect x="76.5" y="49" width="7" height="1.8" rx="0.4" fill="#3b82f6" className="record-ledger-row" />
          <rect x="76.5" y="52.5" width="7" height="1.8" rx="0.4" fill="#1d4ed8" className="record-ledger-row" />

          {/* Status logs dots */}
          <circle cx="74" cy="46.4" r="0.5" fill="#10b981" className="record-status-dot" />
          <circle cx="74" cy="49.9" r="0.5" fill="#10b981" className="record-status-dot" />
          <circle cx="74" cy="53.4" r="0.5" fill="#10b981" className="record-status-dot" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 9. Slide 13 (Decentralized Distributed Network)
// ==========================================
export function Slide13BlockConnection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Immutable links flowing signal animations
      gsap.to('.gsap-immutable-link', {
        strokeDashoffset: -12,
        duration: 2,
        repeat: -1,
        ease: 'none'
      });

      // 2. Halo expand effects on distributed nodes
      gsap.fromTo('.gsap-network-node', 
        { r: 4.5, opacity: 0.15 },
        { r: 8, opacity: 0.65, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { amount: 1.2, from: 'center' } }
      );

      // 3. Status indicator lock/shield pulses
      gsap.fromTo('.gsap-security-shield',
        { opacity: 0.8 },
        { opacity: 1, duration: 1.2, repeat: -1, yoyo: true, ease: 'power1.inOut', stagger: 0.25 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010205]/60 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="meshGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#0f172a" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#010205" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distributed network ambient backing glow */}
        <circle cx="50" cy="50" r="45" fill="url(#meshGlow)" />

        {/* --- 1. THE RESILIENT REDUNDANT LINKS (gsap-immutable-link) --- */}
        <g strokeLinecap="round" fill="none">
          {/* Horizontal Grid Links */}
          <line x1="20" y1="20" x2="50" y2="15" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="50" y1="15" x2="80" y2="20" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          
          <line x1="15" y1="50" x2="50" y2="50" className="gsap-immutable-link stroke-emerald-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="50" y1="50" x2="85" y2="50" className="gsap-immutable-link stroke-emerald-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          
          <line x1="20" y1="80" x2="50" y2="85" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="50" y1="85" x2="80" y2="80" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />

          {/* Vertical Grid Links */}
          <line x1="20" y1="20" x2="15" y2="50" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="15" y1="50" x2="20" y2="80" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          
          <line x1="50" y1="15" x2="50" y2="50" className="gsap-immutable-link stroke-emerald-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="50" y1="50" x2="50" y2="85" className="gsap-immutable-link stroke-emerald-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          
          <line x1="80" y1="20" x2="85" y2="50" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="85" y1="50" x2="80" y2="80" className="gsap-immutable-link stroke-cyan-500/30" strokeWidth="0.65" strokeDasharray="4, 4" strokeDashoffset="0" />

          {/* Symmetrical Dual-Diagonal Links (Redundancy reinforcement) */}
          <line x1="20" y1="20" x2="50" y2="50" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="80" y1="20" x2="50" y2="50" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="20" y1="80" x2="50" y2="50" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="80" y1="80" x2="50" y2="50" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />

          <line x1="50" y1="15" x2="15" y2="50" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="50" y1="15" x2="85" y2="50" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="15" y1="50" x2="50" y2="85" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="85" y1="50" x2="50" y2="85" className="gsap-immutable-link stroke-teal-500/25" strokeWidth="0.5" strokeDasharray="3, 3" strokeDashoffset="0" />
        </g>

        {/* --- 2. DECENTRALIZED MESH NODES (gsap-network-node & gsap-security-shield) --- */}
        <g>
          {/* Coordinates loop mapping helper items */}
          {[
            { x: 20, y: 20 }, { x: 50, y: 15 }, { x: 80, y: 20 },
            { x: 15, y: 50 }, { x: 50, y: 50 }, { x: 85, y: 50 },
            { x: 20, y: 80 }, { x: 50, y: 85 }, { x: 80, y: 80 }
          ].map((n, idx) => (
            <g key={idx}>
              {/* Outer halo expand anchor (gsap-network-node) */}
              <circle cx={n.x} cy={n.y} r="6" className="gsap-network-node fill-none stroke-cyan-400/30" strokeWidth="0.4" />
              
              {/* Core solid structure container (gsap-security-shield) */}
              <g className="gsap-security-shield">
                <circle cx={n.x} cy={n.y} r="4.2" fill="#030712" stroke="#10b981" strokeWidth="0.75" />
                
                {/* 2D Cryptographic mini hardware padlock icon inside */}
                {/* Shackle */}
                <path d={`M ${n.x - 1} ${n.y - 0.4} A 1 1 0 0 1 ${n.x + 1} ${n.y - 0.4}`} fill="none" stroke="#34d399" strokeWidth="0.45" strokeLinecap="round" />
                {/* Lock body */}
                <rect x={n.x - 1.5} y={n.y - 0.4} width="3" height="2.4" rx="0.3" fill="#111827" stroke="#34d399" strokeWidth="0.45" />
                {/* Micro center slot dot */}
                <circle cx={n.x} cy={n.y + 0.8} r="0.3" fill="#67e8f9" />
              </g>
            </g>
          ))}
        </g>

        {/* Persian bottom annotation in matching typography */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 10. Slide 15 (Bitcoin Smart Contract Logic Core)
// ==========================================
export function Slide15EthereumSmartContracts() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Script Core glow & gentle hover pulse
      gsap.to('.gsap-script-core', {
        y: -1.2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Internal logic rows flicker
      gsap.fromTo('.script-row',
        { opacity: 0.35 },
        { opacity: 1, duration: 0.8, repeat: -1, yoyo: true, stagger: 0.15, ease: 'sine.inOut' }
      );

      // 2. Value tokens flowing in (from top into the code core)
      gsap.fromTo('.gsap-value-token-in',
        { y: -15, opacity: 0 },
        { y: 15, opacity: 1, duration: 1.8, repeat: -1, ease: 'power1.in', stagger: { each: 0.6 } }
      );

      // 3. Value tokens flowing out (emerging from bottom of code core)
      gsap.fromTo('.gsap-value-token-out',
        { y: -5, opacity: 1 },
        { y: 18, opacity: 0, duration: 1.8, repeat: -1, ease: 'power1.out', stagger: { each: 0.6 } }
      );

      // 4. Dot-grid ambient blink
      gsap.fromTo('.dot-grid circle',
        { opacity: 0.15 },
        { opacity: 0.45, duration: 1.4, repeat: -1, yoyo: true, stagger: { amount: 1, from: 'random' }, ease: 'sine.inOut' }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center p-2 rounded-3xl overflow-hidden select-none">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Cyan/Green gradient for coding script interface */}
          <linearGradient id="scriptGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
          </linearGradient>

          {/* Glow filter */}
          <radialGradient id="glowBtcScript" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient background glow */}
        <circle cx="50" cy="50" r="45" fill="url(#glowBtcScript)" />

        {/* Binary/Dot matrix background for first digital layer */}
        <g className="dot-grid" fill="#0ea5e9" opacity="0.25">
          <circle cx="20" cy="20" r="0.4" />
          <circle cx="20" cy="30" r="0.4" />
          <circle cx="20" cy="40" r="0.4" />
          <circle cx="20" cy="50" r="0.4" />
          <circle cx="20" cy="60" r="0.4" />
          <circle cx="20" cy="70" r="0.4" />
          <circle cx="20" cy="80" r="0.4" />

          <circle cx="80" cy="20" r="0.4" />
          <circle cx="80" cy="30" r="0.4" />
          <circle cx="80" cy="40" r="0.4" />
          <circle cx="80" cy="50" r="0.4" />
          <circle cx="80" cy="60" r="0.4" />
          <circle cx="80" cy="70" r="0.4" />
          <circle cx="80" cy="80" r="0.4" />

          <circle cx="35" cy="15" r="0.4" />
          <circle cx="50" cy="15" r="0.4" />
          <circle cx="65" cy="15" r="0.4" />
          <circle cx="35" cy="85" r="0.4" />
          <circle cx="50" cy="85" r="0.4" />
          <circle cx="65" cy="85" r="0.4" />
        </g>

        {/* Input Pathway (flowing into top of core) */}
        <line x1="50" y1="12" x2="50" y2="35" stroke="#112240" strokeWidth="0.8" strokeDasharray="1 1" />

        {/* Output Pathway (emerging from bottom) */}
        <line x1="50" y1="65" x2="50" y2="88" stroke="#112240" strokeWidth="0.8" strokeDasharray="1 1" />

        {/* Luminous Tokens Entering (gsap-value-token-in) */}
        <g className="gsap-value-token-in">
          <rect x="48.5" y="16" width="3" height="3" rx="0.6" fill="#38bdf8" opacity="0.8" />
          <polygon points="49.5,17 50.5,17 50,18" fill="#ffffff" />
        </g>

        {/* Luminous Tokens Emerging Transformed (gsap-value-token-out) */}
        <g className="gsap-value-token-out">
          <rect x="48" y="68" width="4" height="4" rx="1" fill="#34d399" style={{ filter: 'drop-shadow(0 0 2px #10b981)' }} />
          <circle cx="50" cy="70" r="0.8" fill="#ffffff" />
        </g>

        {/* Central Code Core Block Terminals (absolute position, centered at 50,50) */}
        <g className="gsap-script-core">
          {/* Main frame box (Digital Script Window) */}
          <rect x="33" y="35" width="34" height="30" rx="3" fill="#020617" stroke="url(#scriptGrad)" strokeWidth="1" />
          
          {/* Top header line of script terminal */}
          <line x1="33" y1="41" x2="67" y2="41" stroke="#0f172a" strokeWidth="0.8" />
          <circle cx="36" cy="38" r="0.6" fill="#ef4444" />
          <circle cx="38" cy="38" r="0.6" fill="#eab308" />
          <circle cx="40" cy="38" r="0.6" fill="#22c55e" />

          {/* Minimalist raw scripting code lines/vectors */}
          {/* Code line 1 */}
          <line x1="37" y1="45" x2="48" y2="45" stroke="#38bdf8" strokeWidth="0.8" strokeLinecap="round" className="script-row" />
          {/* Code line 2 */}
          <line x1="37" y1="49" x2="56" y2="49" stroke="#34d399" strokeWidth="0.8" strokeLinecap="round" className="script-row" />
          {/* Code nested lines (indented) */}
          <line x1="42" y1="53" x2="50" y2="53" stroke="#f43f5e" strokeWidth="0.8" strokeLinecap="round" className="script-row" />
          <line x1="42" y1="57" x2="61" y2="57" stroke="#a78bfa" strokeWidth="0.8" strokeLinecap="round" className="script-row" />
          
          {/* Terminal bracket decorations */}
          <path d="M 60,44 L 63,44 L 63,48" stroke="#64748b" strokeWidth="0.5" fill="none" />
          <path d="M 63,55 L 63,59 L 60,59" stroke="#64748b" strokeWidth="0.5" fill="none" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 11. Slide 16 (Programmable Contract Execution)
// ==========================================
export function Slide16ProgrammableNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Crystal floating loop
      gsap.fromTo('.s16-crystal', 
        { y: -2.5 }, 
        { y: 2.5, repeat: -1, yoyo: true, duration: 2.2, ease: 'sine.inOut' }
      );

      // Rotating code orbit loops
      gsap.to('.s16-ring-clockwise', { rotation: 360, repeat: -1, duration: 24, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.s16-ring-counter', { rotation: -360, repeat: -1, duration: 18, ease: 'none', transformOrigin: '50% 50%' });

      // Pulsing nodes using radius attribute: completely safe from displacement/shifting
      gsap.fromTo('.s16-node', 
        { attr: { r: 1.2 }, opacity: 0.4 }, 
        { attr: { r: 2.2 }, opacity: 1, repeat: -1, yoyo: true, duration: 1.2, stagger: 0.25, ease: 'sine.inOut' }
      );

      // Siphon pipelines flowing continuously
      gsap.to('.s16-pulse-line', { strokeDashoffset: -24, repeat: -1, duration: 1.5, ease: 'none' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010206]/60 p-4 rounded-3xl overflow-hidden border border-indigo-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="s16Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#010206" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="40" fill="url(#s16Glow)" />

        {/* Concentric logical orbital loops representing the Global Virtual Machine */}
        <circle cx="50" cy="50" r="32" className="s16-ring-clockwise stroke-indigo-500/15 fill-none stroke-[0.5] stroke-dasharray-[4,12]" />
        <circle cx="50" cy="50" r="24" className="s16-ring-counter stroke-cyan-500/15 fill-none stroke-[0.5] stroke-dasharray-[6,8]" />

        {/* Neon lightning lines feeding contract inputs */}
        <path d="M 18,30 Q 34,35 50,50" className="stroke-indigo-500/10 fill-none stroke-[0.75]" />
        <path d="M 18,30 Q 34,35 50,50" className="s16-pulse-line stroke-indigo-400 fill-none stroke-[1] stroke-dasharray-[4,8]" strokeDashoffset="0" />

        <path d="M 82,30 Q 66,35 50,50" className="stroke-indigo-500/10 fill-none stroke-[0.75]" />
        <path d="M 82,30 Q 66,35 50,50" className="s16-pulse-line stroke-cyan-400 fill-none stroke-[1] stroke-dasharray-[4,8]" strokeDashoffset="6" />

        <path d="M 18,70 Q 34,65 50,50" className="stroke-indigo-500/10 fill-none stroke-[0.75]" />
        <path d="M 18,70 Q 34,65 50,50" className="s16-pulse-line stroke-cyan-400 fill-none stroke-[1] stroke-dasharray-[4,8]" strokeDashoffset="12" />

        <path d="M 82,70 Q 66,65 50,50" className="stroke-indigo-500/10 fill-none stroke-[0.75]" />
        <path d="M 82,70 Q 66,65 50,50" className="s16-pulse-line stroke-indigo-400 fill-none stroke-[1] stroke-dasharray-[4,8]" strokeDashoffset="18" />

        {/* Floating Centered Ethereum Octahedron Crystal */}
        <g className="s16-crystal">
          {/* Back Facets */}
          <polygon points="50,22 35,50 50,42" className="fill-indigo-950/40 stroke-indigo-500/15 stroke-[0.5]" />
          <polygon points="50,22 50,42 65,50" className="fill-indigo-900/30 stroke-indigo-500/15 stroke-[0.5]" />
          <polygon points="50,78 35,50 50,42" className="fill-indigo-950/40 stroke-indigo-500/15 stroke-[0.5]" />
          <polygon points="50,78 50,42 65,50" className="fill-indigo-900/30 stroke-indigo-500/15 stroke-[0.5]" />

          {/* Front Facets (Highly transparent and glowing) */}
          <polygon points="50,22 35,50 50,58" className="fill-cyan-500/15 stroke-cyan-400/50 stroke-[0.75]" />
          <polygon points="50,22 50,58 65,50" className="fill-indigo-500/20 stroke-indigo-400/50 stroke-[0.75]" />
          <polygon points="50,78 35,50 50,58" className="fill-indigo-600/20 stroke-indigo-400/50 stroke-[0.75]" />
          <polygon points="50,78 50,58 65,50" className="fill-cyan-600/25 stroke-cyan-400/50 stroke-[0.75]" />

          {/* Central Core Sphere */}
          <circle cx="50" cy="50" r="2.5" className="fill-white filter drop-shadow-[0_0_4px_#38bdf8]" />
        </g>

        {/* 4 Corners automated virtual nodes */}
        {/* Node 1 - top left (Validation) */}
        <g>
          <circle cx="18" cy="30" r="1.5" className="s16-node fill-indigo-400 filter drop-shadow-[0_0_4px_#6366f1]" />
          <rect x="5" y="19" width="26" height="6" rx="1.5" className="fill-slate-950/80 stroke-indigo-500/20 stroke-[0.5]" />
          
        </g>

        {/* Node 2 - top right (Staking) */}
        <g>
          <circle cx="82" cy="30" r="1.5" className="s16-node fill-cyan-400 filter drop-shadow-[0_0_4px_#22d3ee]" />
          <rect x="69" y="19" width="26" height="6" rx="1.5" className="fill-slate-950/80 stroke-cyan-500/20 stroke-[0.5]" />
          
        </g>

        {/* Node 3 - bottom left (Automatic Triggers) */}
        <g>
          <circle cx="18" cy="70" r="1.5" className="s16-node fill-cyan-400 filter drop-shadow-[0_0_4px_#22d3ee]" />
          <rect x="5" y="75" width="26" height="6" rx="1.5" className="fill-slate-950/80 stroke-cyan-500/20 stroke-[0.5]" />
          
        </g>

        {/* Node 4 - bottom right (Token Minting) */}
        <g>
          <circle cx="82" cy="70" r="1.5" className="s16-node fill-indigo-400 filter drop-shadow-[0_0_4px_#6366f1]" />
          <rect x="69" y="75" width="26" height="6" rx="1.5" className="fill-slate-950/80 stroke-indigo-500/20 stroke-[0.5]" />
          
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 12. Slide 19 (Smart Contract Automation Junction)
// ==========================================
export function Slide19SmartContractAutomation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Core Engine processor breathing
      gsap.fromTo('.gsap-smart-contract-engine',
        { opacity: 0.80 },
        { opacity: 1, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );

      // 2. Terms input breathing
      gsap.fromTo('.gsap-terms-input',
        { opacity: 0.70 },
        { opacity: 1, duration: 1.8, repeat: -1, yoyo: true, ease: 'power1.inOut', stagger: 0.3 }
      );

      // 3. Execution flowing dashoffset towards the output
      gsap.to('.gsap-execution-output', {
        strokeDashoffset: -12,
        duration: 1.4,
        repeat: -1,
        ease: 'none'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010408]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <radialGradient id="contractCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#0f172a" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#010408" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient atmospheric glow */}
        <circle cx="50" cy="50" r="40" fill="url(#contractCoreGlow)" />

        {/* --- 1. THE TERMS INPUT NODES & LINES (gsap-terms-input) --- */}
        <g className="gsap-terms-input">
          {/* Term A Input Anchor at (20, 40) */}
          <circle cx="20" cy="40" r="4" fill="#030712" stroke="#38bdf8" strokeWidth="0.8" />
          {/* Inner 2D symbol of document/fulfillment */}
          <rect x="18" y="38" width="4" height="4" rx="0.5" fill="#0f172a" stroke="#0ea5e9" strokeWidth="0.5" />
          <line x1="19" y1="39.5" x2="21" y2="39.5" stroke="#38bdf8" strokeWidth="0.4" />
          <line x1="19" y1="40.5" x2="21" y2="40.5" stroke="#38bdf8" strokeWidth="0.4" />

          {/* Term B Input Anchor at (20, 60) */}
          <circle cx="20" cy="60" r="4" fill="#030712" stroke="#38bdf8" strokeWidth="0.8" />
          {/* Inner 2D key/authorization icon */}
          <circle cx="20" cy="59" r="0.9" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="20" y1="60" x2="20" y2="62" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="20" y1="61" x2="21" y2="61" stroke="#22d3ee" strokeWidth="0.5" />

          {/* Feed links into core processor */}
          <path d="M 24 40 L 36 40 L 42 46" fill="none" stroke="#0284c7" strokeWidth="0.85" strokeDasharray="2, 2" />
          <path d="M 24 60 L 36 60 L 42 54" fill="none" stroke="#0284c7" strokeWidth="0.85" strokeDasharray="2, 2" />
        </g>

        {/* --- 2. THE CONTRACT LOGIC PROCESSOR (gsap-smart-contract-engine) --- */}
        <g className="gsap-smart-contract-engine">
          {/* Silently supportive hardware pins */}
          <line x1="46" y1="44" x2="46" y2="41" stroke="#334155" strokeWidth="0.65" />
          <line x1="50" y1="44" x2="50" y2="41" stroke="#334155" strokeWidth="0.65" />
          <line x1="54" y1="44" x2="54" y2="41" stroke="#334155" strokeWidth="0.65" />

          <line x1="46" y1="56" x2="46" y2="59" stroke="#334155" strokeWidth="0.65" />
          <line x1="50" y1="56" x2="50" y2="59" stroke="#334155" strokeWidth="0.65" />
          <line x1="54" y1="56" x2="54" y2="59" stroke="#334155" strokeWidth="0.65" />

          {/* Outer processor chassis */}
          <rect x="42" y="44" width="16" height="12" rx="2.5" fill="#04121b" stroke="#115e59" strokeWidth="0.8" />
          
          {/* Internal core chip */}
          <rect x="45" y="47" width="10" height="6" rx="1.5" fill="#091e2b" stroke="#10b981" strokeWidth="0.85" />
          
          {/* Tiny cryptographic LED statuses */}
          <circle cx="48" cy="50" r="0.6" fill="#34d399" />
          <circle cx="52" cy="50" r="0.6" fill="#10b981" />
        </g>

        {/* --- 3. THE AUTOMATED EXECUTION PATHWAY (gsap-execution-output) --- */}
        <g strokeLinecap="round" fill="none">
          {/* Solid track baseline */}
          <line x1="58" y1="50" x2="76" y2="50" stroke="#065f46" strokeWidth="0.65" />

          {/* Glowing laser power pipeline representing immediate payout */}
          <line x1="58" y1="50" x2="76" y2="50" className="gsap-execution-output stroke-emerald-400" strokeWidth="1.25" strokeDasharray="4, 4" strokeDashoffset="0" />
        </g>

        {/* --- 4. FULFILLED RESULT OUTCOME NODE --- */}
        <g>
          {/* Secondary glowing output at (80, 50) */}
          <circle cx="80" cy="50" r="4.5" fill="#02472d" stroke="#34d399" strokeWidth="0.9" />
          
          {/* Glowing mini checkmark of success fulfillment */}
          <polyline points="78.5,50 80,51.5 82.2,48.5" fill="none" stroke="#67e8f9" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Persian standard foot description */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 13. Slide 26 (PoW Computational Heatwave)
// ==========================================
export function Slide26PoW() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intensely shaking standard thermal model
      gsap.to('.pow-grid', {
        x: 'random(-1.5, 1.5)',
        y: 'random(-1.5, 1.5)',
        repeat: -1,
        yoyo: true,
        duration: 0.06
      });
      // pulsating red-hot node colors
      gsap.fromTo('.pow-hnode',
        { fill: '#ea580c' },
        { fill: '#dc2626', repeat: -1, yoyo: true, duration: 0.2, stagger: { amount: 0.4, from: 'random' } }
      );
      gsap.fromTo('.pow-hwave',
        { r: 8, opacity: 0.8 },
        { r: 42, opacity: 0, repeat: -1, duration: 1.8, ease: 'sine.out', stagger: 0.6 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#020000]/60 p-4 rounded-3xl overflow-hidden border border-red-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="10" className="pow-hwave stroke-orange-600/30 fill-none stroke-[1]" />
        
        {/* Heatwave grid nodes (vibrating) */}
        <g className="pow-grid origin-center">
          <ellipse cx="50" cy="50" rx="18" ry="18" className="fill-red-950/20 stroke-red-500/30 stroke-[0.75]" />
          
          <circle cx="42" cy="42" r="2.2" className="pow-hnode" />
          <circle cx="50" cy="38" r="2.5" className="pow-hnode" />
          <circle cx="58" cy="42" r="2.2" className="pow-hnode" />
          <circle cx="61" cy="50" r="2.2" className="pow-hnode" />
          <circle cx="58" cy="58" r="2.5" className="pow-hnode" />
          <circle cx="50" cy="62" r="2.2" className="pow-hnode" />
          <circle cx="42" cy="58" r="2.5" className="pow-hnode" />
          <circle cx="39" cy="50" r="2.2" className="pow-hnode" />
          
          <circle cx="50" cy="50" r="3.5" className="pow-hnode filter drop-shadow-[0_0_4px_#ef4444]" />

          {/* connecting mesh linkages */}
          <line x1="42" y1="42" x2="58" y2="58" className="stroke-red-950/60 stroke-[0.5]" />
          <line x1="58" y1="42" x2="42" y2="58" className="stroke-red-950/60 stroke-[0.5]" />
          <line x1="50" y1="38" x2="50" y2="62" className="stroke-red-950/60 stroke-[0.5]" />
          <line x1="39" y1="50" x2="61" y2="50" className="stroke-red-950/60 stroke-[0.5]" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 14. Slide 27 (PoS Calm Stable Yield Core)
// ==========================================
export function Slide27PoS() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.pos-gcore', { rotation: 360, repeat: -1, duration: 25, ease: 'none', transformOrigin: '50% 50%' });
      gsap.fromTo('.pos-gwave',
        { r: 10, opacity: 0.9, strokeWidth: 1 },
        { r: 42, opacity: 0, strokeWidth: 0, repeat: -1, duration: 3.5, ease: 'sine.out', stagger: 1.1 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010403]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="posTeal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#010403" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="35" fill="url(#posTeal)" />

        {/* Stable expanding wave loops */}
        <circle cx="50" cy="50" r="10" className="pos-gwave stroke-emerald-400 fill-none" />
        <circle cx="50" cy="50" r="10" className="pos-gwave stroke-teal-500 fill-none" />

        {/* stable octahedron staking core */}
        <g className="pos-gcore origin-center">
          <polygon points="50,32 62,50 50,68 38,50" className="fill-[#020a06]/90 stroke-emerald-400 stroke-[1.5]" />
          <line x1="38" y1="50" x2="62" y2="50" className="stroke-emerald-500/30 stroke-[0.75]" />
          <line x1="50" y1="32" x2="50" y2="68" className="stroke-emerald-500/30 stroke-[0.75]" />
          
          <circle cx="50" cy="50" r="3" className="fill-emerald-400 filter drop-shadow-[0_0_4px_rgba(16,185,129,0.7)]" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 15. Slide 29 (Proof of Shopping Frictionless Reward Flow)
// ==========================================
export function Slide29ProofOfShopping() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.set('.rew-beam', { scaleX: 0, opacity: 0 })
        .set('.user-light', { opacity: 0, scale: 1 })
        .set('.user-action', { cx: 25, opacity: 1 })
        .set('.platform-pulse', { scale: 0.1, opacity: 0 });

      // Step 1: user initiates shopping action
      tl.to('.user-action', { cx: 75, duration: 0.8, ease: 'power2.out' })
        .to('.user-action', { opacity: 0, duration: 0.1 })
        // Step 2: Instant platform verification feedback
        .to('.platform-pulse', { scale: 1, opacity: 1, duration: 0.2, ease: 'none' })
        .to('.platform-pulse', { opacity: 0, scale: 2.8, duration: 0.4, ease: 'power2.out' })
        // Step 3: Shoots reward back to user
        .to('.rew-beam', { scaleX: 1, opacity: 1, duration: 0.4, ease: 'expo.out' })
        .to('.user-light', { opacity: 1, scale: 1.6, duration: 0.3, ease: 'back.out(2)' })
        .to('.rew-beam, .user-light', { opacity: 0, duration: 0.5 })
        .to({}, { duration: 1.5 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010408]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        
        {/* Connection highway */}
        <line x1="25" y1="50" x2="75" y2="50" className="stroke-slate-800 stroke-[1]" />
        
        {/* Returning mint laser */}
        <line x1="75" y1="50" x2="25" y2="50" className="rew-beam stroke-emerald-400 stroke-[1.5] origin-right" />

        {/* User container node representation */}
        <g>
          <circle cx="25" cy="50" r="6" className="user-light fill-emerald-500/20 filter blur-[1.5px]" />
          <circle cx="25" cy="50" r="4.5" className="fill-[#010408] stroke-emerald-500 stroke-[1.25]" />
          <circle cx="25" cy="50" r="1.5" className="fill-emerald-400" />
          
        </g>

        {/* Platform node (Right) */}
        <g>
          <circle cx="75" cy="50" r="4.5" className="fill-[#010408] stroke-cyan-500 stroke-[1.25]" />
          <circle cx="75" cy="50" r="1.5" className="fill-cyan-400" />
          <circle cx="75" cy="50" r="5" className="platform-pulse fill-none stroke-emerald-400 stroke-[1.5] origin-center" style={{ transformBox: 'fill-box' }} />
          
        </g>

        {/* moving packet indicating purchase */}
        <circle cx="25" cy="50" r="2.2" className="user-action fill-cyan-400" />
      </svg>
    </div>
  );
}

// ==========================================
// 16. Slide 31 (The Minimalist ARC Monumental Arch)
// ==========================================
export function Slide31ARCToken() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.arc-scanning-ray',
        { y: 22, opacity: 0.1 },
        { y: 78, opacity: 0.8, repeat: -1, yoyo: true, duration: 2.2, ease: 'sine.inOut' }
      );
      gsap.to('.arc-breathe', {
        opacity: 0.4,
        scale: 1.1,
        repeat: -1,
        yoyo: true,
        duration: 1.8,
        ease: 'power1.inOut'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010103]/80 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="arcBGL" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#010103" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="30" fill="url(#arcBGL)" className="arc-breathe" />

        {/* Symmetrical framing technical indicators */}
        <path d="M 33 22 L 22 22 L 22 33" className="stroke-cyan-500/25 fill-none stroke-[0.75]" />
        <path d="M 67 22 L 78 22 L 78 33" className="stroke-cyan-500/25 fill-none stroke-[0.75]" />
        <path d="M 33 78 L 22 78 L 22 67" className="stroke-cyan-500/25 fill-none stroke-[0.75]" />
        <path d="M 67 78 L 78 78 L 78 67" className="stroke-cyan-500/25 fill-none stroke-[0.75]" />

        {/* THE ARC LOGO EMblem - Polished 2D Perfect arch curve */}
        <path 
          d="M 34 72 C 34 32, 66 32, 66 72 L 60 72 C 60 40, 40 40, 40 72 Z" 
          className="fill-cyan-400 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" 
        />
        
        {/* scanner ray sweep to convey digital nature */}
        <line x1="18" y1="0" x2="82" y2="0" className="arc-scanning-ray stroke-cyan-300 stroke-[1]" style={{ transform: 'translateY(50px)' }} />
      </svg>
    </div>
  );
}

// ==========================================
// 17. Slide 32 (Decentralized Dynamic Ownership Shard)
// ==========================================
export function Slide32DecentralizedOwnership() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating motion of crystal
      gsap.to('.crystal-core', { y: -5, repeat: -1, yoyo: true, duration: 2.8, ease: 'sine.inOut' });
      gsap.to('.crystal-pat', { strokeDashoffset: -40, repeat: -1, duration: 1.8, ease: 'none' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010408]/60 p-4 rounded-3xl overflow-hidden border border-indigo-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="38" className="stroke-indigo-500/10 fill-none stroke-[0.5]" />

        {/* Centered flat crystalline shard */}
        <g className="crystal-core origin-center" style={{ transformBox: 'fill-box' }}>
          {/* Symmetrical polygons */}
          <polygon points="50,22 72,48 50,78 28,48" className="fill-indigo-950/30 stroke-indigo-500/35 stroke-[1.25]" />
          <polygon points="50,22 50,78 28,48" className="fill-indigo-400/5 stroke-indigo-300/15 stroke-[0.5]" />

          {/* Cryptographic identity lock wireframes */}
          <path d="M 50 32 L 62 48 L 50 68 L 38 48 Z" className="stroke-cyan-500/15 fill-none stroke-[0.75]" />
          <path d="M 50 32 L 62 48 L 50 68 L 38 48 Z" className="crystal-pat stroke-cyan-400 fill-none stroke-[1] stroke-dasharray-[8,32]" strokeDashoffset="0" />

          {/* Dots */}
          <circle cx="50" cy="32" r="1.5" className="fill-cyan-400" />
          <circle cx="62" cy="48" r="1.5" className="fill-cyan-400" />
          <circle cx="50" cy="68" r="1.5" className="fill-cyan-400" />
          <circle cx="38" cy="48" r="1.5" className="fill-cyan-400" />
          
          <circle cx="50" cy="48" r="2.5" className="fill-white filter drop-shadow-[0_0_3px_#fff]" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 18. Slide 33 (Logarithmic Value Ascending Curve)
// ==========================================
export function Slide33ARCValueGrowth() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.curve-lead-dot',
        { x: 0, y: 0, opacity: 0 },
        { x: 60, y: -60, opacity: 1, repeat: -1, duration: 3, ease: 'power1.inOut' }
      );
      gsap.fromTo('.growth-line-draw',
        { strokeDashoffset: 180 },
        { strokeDashoffset: 0, duration: 2.2, ease: 'sine.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010102]/80 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <linearGradient id="gCurveArea" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#047857" stopOpacity="0" />
            <stop offset="60%" stopColor="#10b981" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Flat Grid Coordinates */}
        <line x1="15" y1="15" x2="15" y2="85" className="stroke-slate-900 stroke-[0.75]" />
        <line x1="15" y1="85" x2="85" y2="85" className="stroke-slate-900 stroke-[0.75]" />

        {/* Shaded Area */}
        <path d="M 15 85 Q 25 83, 40 70 T 85 20 L 85 85 Z" fill="url(#gCurveArea)" />

        {/* Logarithmic mathematical ascending curve */}
        <path 
          d="M 15 85 Q 25 83, 40 70 T 85 20" 
          className="growth-line-draw stroke-emerald-400 fill-none stroke-[1.75] filter drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]" 
          strokeDasharray="180" 
          strokeDashoffset="0" 
        />

        {/* Ascending target follow dot */}
        <circle cx="15" cy="85" r="2.2" className="curve-lead-dot fill-white filter drop-shadow-[0_0_4px_#fff]" />
        
        {/* Stable point */}
        <circle cx="48" cy="55" r="1.5" className="fill-emerald-300" />
        <circle cx="72" cy="30" r="1.5" className="fill-emerald-300" />
      </svg>
    </div>
  );
}

// ==========================================
// 19. Slide 34 (Everyday Shopping To Hash Refraction)
// ==========================================
export function Slide34EverydayShoppingToHash() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Dynamic continuous value loop stream flows around circle
      gsap.to('.gsap-value-loop', {
        strokeDashoffset: -20,
        repeat: -1,
        duration: 2.2,
        ease: 'none'
      });

      // 2. Slow breathing pulse for the outer halos
      gsap.fromTo('.node-glow',
        { opacity: 0.12, r: 6.5 },
        { opacity: 0.42, r: 8.5, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.3 }
      );

      // 3. Dynamic radar radial expansion from center
      gsap.fromTo('.core-ping',
        { r: 2, opacity: 0.8 },
        { r: 6.5, opacity: 0, duration: 2, repeat: -1, ease: 'power1.out' }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010306]/60 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Soft, professional gradient backgrounds */}
          <radialGradient id="valueLoopGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#10b981" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#010306" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="buyingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="serviceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          <linearGradient id="secureGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>

        {/* Ambient atmosphere */}
        <circle cx="50" cy="50" r="45" fill="url(#valueLoopGlow)" />

        {/* Symmetrical dotted background grid for high-tech ledger vibe */}
        <g opacity="0.1" stroke="#38bdf8" strokeWidth="0.25">
          <line x1="15" y1="50" x2="85" y2="50" strokeDasharray="1 3" />
          <line x1="50" y1="15" x2="50" y2="85" strokeDasharray="1 3" />
          <circle cx="50" cy="50" r="35" fill="none" strokeDasharray="1 4" />
        </g>

        {/* Inner radial connection rays to represent coordinated ledger validation */}
        <g stroke="#334155" strokeWidth="0.5" strokeDasharray="2, 2" opacity="0.6">
          <line x1="50" y1="26" x2="50" y2="44" />
          <line x1="74" y1="50" x2="56" y2="50" />
          <line x1="50" y1="74" x2="50" y2="56" />
        </g>

        {/* The Circular Value Loop Base Path */}
        <circle cx="50" cy="50" r="24" fill="none" stroke="#1e293b" strokeWidth="1.2" />

        {/* Dynamic flowing continuous loop stream */}
        <circle cx="50" cy="50" r="24" className="gsap-value-loop fill-none stroke-cyan-400" strokeWidth="1.5" strokeDasharray="10, 10" strokeLinecap="round" />

        {/* CENTRAL CORE: Self-sufficient economic model heart */}
        <g>
          <circle cx="50" cy="50" r="6" fill="#020617" stroke="#38bdf8" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="2" fill="#06b6d4" />
          {/* Dynamic radar ping around core */}
          <circle cx="50" cy="50" r="2" className="core-ping fill-none stroke-cyan-400" strokeWidth="0.5" opacity="0.8" />
        </g>

        {/* --- TOP NODE: PURCHASE/EXCHANGE --- */}
        <g className="gsap-point-purchase">
          {/* Outer halo glow */}
          <circle cx="50" cy="26" r="8" className="node-glow fill-cyan-400/20" />
          {/* Core container circle */}
          <circle cx="50" cy="26" r="5.5" fill="url(#buyingGradient)" stroke="#38bdf8" strokeWidth="0.8" />
          {/* Shopping bag handle */}
          <path d="M 48.2,25 A 1.8 1.8 0 0 1 51.8,25" fill="none" stroke="#ffffff" strokeWidth="0.55" />
          {/* Shopping bag base */}
          <rect x="47.2" y="25" width="5.6" height="4" rx="0.5" fill="none" stroke="#ffffff" strokeWidth="0.55" />
        </g>

        {/* --- RIGHT NODE: SERVICE DEVELOPMENT --- */}
        <g className="gsap-point-service">
          {/* Outer halo glow */}
          <circle cx="74" cy="50" r="8" className="node-glow fill-emerald-400/20" />
          {/* Core container circle */}
          <circle cx="74" cy="50" r="5.5" fill="url(#serviceGradient)" stroke="#34d399" strokeWidth="0.8" />
          {/* Gear element */}
          <circle cx="74" cy="50" r="1.6" fill="none" stroke="#ffffff" strokeWidth="0.55" />
          <line x1="74" y1="46.8" x2="74" y2="53.2" stroke="#ffffff" strokeWidth="0.55" />
          <line x1="70.8" y1="50" x2="77.2" y2="50" stroke="#ffffff" strokeWidth="0.55" />
          <line x1="71.7" y1="47.7" x2="76.3" y2="52.3" stroke="#ffffff" strokeWidth="0.55" />
          <line x1="71.7" y1="52.3" x2="76.3" y2="47.7" stroke="#ffffff" strokeWidth="0.55" />
        </g>

        {/* --- BOTTOM NODE: SECURE BLOCKCHAIN RECORD --- */}
        <g className="gsap-point-secure-record">
          {/* Outer halo glow */}
          <circle cx="50" cy="74" r="8" className="node-glow fill-indigo-400/20" />
          {/* Core container circle */}
          <circle cx="50" cy="74" r="5.5" fill="url(#secureGradient)" stroke="#818cf8" strokeWidth="0.8" />
          {/* Shield emblem */}
          <path d="M 47.7,72.2 L 52.3,72.2 L 52.3,74.5 Q 52.3,76.5 50,77.5 Q 47.7,76.5 47.7,74.5 Z" fill="none" stroke="#ffffff" strokeWidth="0.55" strokeLinejoin="round" />
        </g>

        {/* Symmetrical Persian Annotation inside SVG */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 20. Slide 35 (Accessible Vault Ledger - Tesseract Hypercube)
// ==========================================
export function Slide35TransparentVault() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.va-outer', { rotation: 360, repeat: -1, duration: 18, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.va-inner', { rotation: -360, repeat: -1, duration: 11, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.va-flux', { strokeDashoffset: -60, repeat: -1, duration: 2.2, ease: 'none' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010204]/80 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="vaGL" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#010204" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="38" fill="url(#vaGL)" />

        {/* Luminous incoming audited vectors flowing into central vaults */}
        <path d="M 15 25 Q 40 25, 50 50" className="stroke-cyan-500/15 fill-none stroke-[0.75]" />
        <path d="M 15 25 Q 40 25, 50 50" className="va-flux stroke-cyan-400 fill-none stroke-[1] stroke-dasharray-[5,20]" />
        
        <path d="M 85 75 Q 60 75, 50 50" className="stroke-cyan-500/15 fill-none stroke-[0.75]" />
        <path d="M 85 75 Q 60 75, 50 50" className="va-flux stroke-cyan-400 fill-none stroke-[1] stroke-dasharray-[5,20]" strokeDashoffset="10" />

        {/* THE TESSERACT HYPERCUBE projection (Flat Center 2D) */}
        {/* Outer hexagonal contour */}
        <g className="va-outer">
          <polygon points="50,28 69,39 69,61 50,72 31,61 31,39" className="fill-none stroke-cyan-500/30 stroke-[1]" />
          <line x1="50" y1="28" x2="50" y2="72" className="stroke-cyan-500/10 stroke-[0.5]" />
          <line x1="31" y1="39" x2="69" y2="61" className="stroke-cyan-500/10 stroke-[0.5]" />
          <line x1="69" y1="39" x2="31" y2="61" className="stroke-cyan-500/10 stroke-[0.5]" />
        </g>

        {/* Inner hexagonal core */}
        <g className="va-inner">
          <polygon points="50,38 61,44 61,56 50,62 39,56 39,44" className="fill-none stroke-teal-400 stroke-[1]" />
          <line x1="50" y1="38" x2="50" y2="62" className="stroke-teal-500/20 stroke-[0.5]" />
          
          <circle cx="50" cy="50" r="1.8" className="fill-white filter drop-shadow-[0_0_3px_#fff]" />
        </g>

        {/* Structural locking beams linking inner/outer */}
        <g className="opacity-30">
          <line x1="50" y1="28" x2="50" y2="38" className="stroke-cyan-400 stroke-[0.5]" />
          <line x1="69" y1="39" x2="61" y2="44" className="stroke-cyan-400 stroke-[0.5]" />
          <line x1="69" y1="61" x2="61" y2="56" className="stroke-cyan-400 stroke-[0.5]" />
          <line x1="50" y1="72" x2="50" y2="62" className="stroke-cyan-400 stroke-[0.5]" />
          <line x1="31" y1="61" x2="39" y2="56" className="stroke-cyan-400 stroke-[0.5]" />
          <line x1="31" y1="39" x2="39" y2="44" className="stroke-cyan-400 stroke-[0.5]" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 21. Slide 36 (Decentralized Secure Stash - Interconnected Chains)
// ==========================================
export function Slide36SecureStash() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Vault breathing/pulse of security
      gsap.fromTo('.gsap-vault-core', 
        { opacity: 0.85 },
        { opacity: 1, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );

      // 2. Continuous flowing streams into the vault from the corners
      gsap.to('.gsap-assets-flow', {
        strokeDashoffset: -12,
        duration: 1.8,
        repeat: -1,
        ease: 'none'
      });

      // 3. Faint grid ambient pulse
      gsap.fromTo('.gsap-blockchain-grid',
        { opacity: 0.2 },
        { opacity: 0.45, duration: 2.5, repeat: -1, yoyo: true, ease: 'power1.inOut' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010204]/80 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="vaultGlowNew" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#0f172a" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#010204" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient glowing atmosphere */}
        <circle cx="50" cy="50" r="45" fill="url(#vaultGlowNew)" />

        {/* Symmetrical cryptographic grid backing */}
        <g className="gsap-blockchain-grid" stroke="#1e293b" strokeWidth="0.4" strokeDasharray="2, 4" opacity="0.4">
          <line x1="10" y1="10" x2="90" y2="10" />
          <line x1="90" y1="10" x2="90" y2="90" />
          <line x1="90" y1="90" x2="10" y2="90" />
          <line x1="10" y1="90" x2="10" y2="10" />

          {/* Center bisectors */}
          <line x1="50" y1="10" x2="50" y2="90" />
          <line x1="10" y1="50" x2="90" y2="50" />
          
          {/* Inner grid bounds */}
          <circle cx="50" cy="50" r="36" fill="none" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="18" fill="none" strokeWidth="0.3" />
        </g>

        {/* Incoming secured asset streams from the 4 corners */}
        <g fill="none">
          {/* Background constant trails */}
          <line x1="12" y1="12" x2="35" y2="35" stroke="#10b981" strokeWidth="0.5" opacity="0.15" />
          <line x1="88" y1="12" x2="65" y2="35" stroke="#10b981" strokeWidth="0.5" opacity="0.15" />
          <line x1="12" y1="88" x2="35" y2="65" stroke="#10b981" strokeWidth="0.5" opacity="0.15" />
          <line x1="88" y1="88" x2="65" y2="65" stroke="#10b981" strokeWidth="0.5" opacity="0.15" />

          {/* Dynamic pulsing dashed overlays */}
          <line x1="12" y1="12" x2="35" y2="35" className="gsap-assets-flow stroke-emerald-400" strokeWidth="0.95" strokeDasharray="4, 4" strokeDashoffset="0" strokeLinecap="round" />
          <line x1="88" y1="12" x2="65" y2="35" className="gsap-assets-flow stroke-emerald-400" strokeWidth="0.95" strokeDasharray="4, 4" strokeDashoffset="0" strokeLinecap="round" />
          <line x1="12" y1="88" x2="35" y2="65" className="gsap-assets-flow stroke-emerald-400" strokeWidth="0.95" strokeDasharray="4, 4" strokeDashoffset="0" strokeLinecap="round" />
          <line x1="88" y1="88" x2="65" y2="65" className="gsap-assets-flow stroke-emerald-400" strokeWidth="0.95" strokeDasharray="4, 4" strokeDashoffset="0" strokeLinecap="round" />
        </g>

        {/* Golden entry asset nodes */}
        <g>
          <circle cx="12" cy="12" r="2.5" fill="#064e3b" stroke="#34d399" strokeWidth="0.8" />
          <circle cx="12" cy="12" r="0.9" fill="#10b981" />

          <circle cx="88" cy="12" r="2.5" fill="#064e3b" stroke="#34d399" strokeWidth="0.8" />
          <circle cx="88" cy="12" r="0.9" fill="#10b981" />

          <circle cx="12" cy="88" r="2.5" fill="#064e3b" stroke="#34d399" strokeWidth="0.8" />
          <circle cx="12" cy="88" r="0.9" fill="#10b981" />

          <circle cx="88" cy="88" r="2.5" fill="#064e3b" stroke="#34d399" strokeWidth="0.8" />
          <circle cx="88" cy="88" r="0.9" fill="#10b981" />
        </g>

        {/* Central Treasury Vault Lock (gsap-vault-core) */}
        <g className="gsap-vault-core">
          {/* Pulse glow background zone */}
          <circle cx="50" cy="50" r="14" fill="#040b14" stroke="#0ea5e9" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="11" fill="#0b1322" stroke="#334155" strokeWidth="0.6" />

          {/* Radial tick marks around vault safe door */}
          <circle cx="50" cy="50" r="9" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="1, 4" />

          {/* Heavy protective locking bars (pure 2D coordinates) */}
          <line x1="41" y1="50" x2="59" y2="50" stroke="#64748b" strokeWidth="0.9" />
          <line x1="50" y1="41" x2="50" y2="59" stroke="#64748b" strokeWidth="0.9" />

          {/* Center dial face */}
          <circle cx="50" cy="50" r="6" fill="#060d17" stroke="#10b981" strokeWidth="0.95" />
          
          {/* Geometric Lock emblem / security shield inside the dial */}
          <path d="M 48,48.5 L 52,48.5 L 52,50.5 Q 52,52.2 50,53 Q 48,52.2 48,50.5 Z" fill="none" stroke="#34d399" strokeWidth="0.65" strokeLinejoin="round" />
          
          {/* Tiny LED green power-locked spot on lock bar */}
          <circle cx="44" cy="44" r="0.5" fill="#34d399" />
        </g>

        {/* Symmetrical annotation text targeting the treasury */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 22. Slide 37 (Systematic Weekly Minting Dispatcher)
// ==========================================
export function Slide37WeeklyMinting() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.set('.mnt-dispatcher', { scale: 1 })
        .set('.mnt-laser-wire', { opacity: 0.1, strokeDasharray: '30', strokeDashoffset: 30 })
        .set('.mnt-storage', { scale: 1, fill: '#010305' })
        .set('.mnt-coin', { scale: 0, opacity: 0 });

      // Core heartbeat dispatcher emitting coins
      tl.to('.mnt-dispatcher', { scale: 1.2, duration: 0.35, ease: 'power1.out' })
        // Dispatch coordinates outwards instantly
        .to('.mnt-coin', { scale: 1, opacity: 1, duration: 0.1 }, '-=0.1')
        .to('.mnt-coin', {
          x: (i) => {
            const rad = ((i * 72) * Math.PI) / 180;
            return Math.cos(rad) * 22;
          },
          y: (i) => {
            const rad = ((i * 72) * Math.PI) / 180;
            return Math.sin(rad) * 22;
          },
          duration: 0.9,
          ease: 'power2.out'
        }, '-=0.05')
        .to('.mnt-laser-wire', { opacity: 0.9, strokeDashoffset: 0, duration: 0.7 }, '-=0.9')
        .to('.mnt-storage', { scale: 1.35, fill: '#10b981', duration: 0.2, stagger: 0.05 }, '-=0.45')
        .to('.mnt-storage', { scale: 1, fill: '#010305', duration: 0.3 })
        .to('.mnt-coin', { opacity: 0, duration: 0.15 })
        .to('.mnt-dispatcher', { scale: 1, duration: 0.4 })
        .to({}, { duration: 1.5 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010305]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        
        {/* Radial paths leading center dispatch outward */}
        <g>
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = i * 72;
            return (
              <line 
                key={i} 
                x1="50" 
                y1="50" 
                x2="50" 
                y2="28" 
                className="mnt-laser-wire stroke-emerald-550/40 stroke-[1.25]" 
                strokeDasharray="30" 
                strokeDashoffset="30" 
                transform={`rotate(${angle} 50 50)`} 
              />
            );
          })}
        </g>

        {/* 5 surrounding storage wallet node rings */}
        <g>
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = i * 72;
            return (
              <circle 
                key={i} 
                cx="50" 
                cy="26" 
                r="3" 
                className="mnt-storage stroke-emerald-400 stroke-[1.25]" 
                transform={`rotate(${angle} 50 50)`} 
              />
            );
          })}
        </g>

        {/* Central pulse dispatcher block */}
        <circle cx="50" cy="50" r="10" className="mnt-dispatcher fill-[#010305] stroke-emerald-400 stroke-[1.5] filter drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
        <circle cx="50" cy="50" r="4.5" className="fill-emerald-400" />

        {/* Flying gold minted coins */}
        <g transform="translate(50, 50)">
          {Array.from({ length: 5 }).map((_, i) => (
            <circle key={i} cx="0" cy="0" r="1.5" className="mnt-coin fill-yellow-400" />
          ))}
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 23. Slide 38 (Simulation Interactive Dashboard)
// ==========================================
export function Slide38Simulation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle floating/breathing animation for the card
      gsap.fromTo('.sim-card', { y: -2 }, { y: 2, repeat: -1, yoyo: true, duration: 1.8, ease: 'sine.inOut' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center px-4 py-2 select-none">
      <div className="sim-card relative group overflow-hidden bg-[#020509]/95 border-2 border-indigo-500/30 px-8 py-6 rounded-2xl w-full max-w-[270px] shadow-[0_0_25px_rgba(99,102,241,0.12)] flex flex-col items-center justify-center text-center">
        
        {/* Decorative corner framing */}
        <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-indigo-400 rounded-tl" />
        <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-indigo-400 rounded-tr" />
        <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-indigo-400 rounded-bl" />
        <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-indigo-400 rounded-br" />

        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

        <span className="text-[10px] font-mono font-black block tracking-widest text-indigo-400 mb-2 leading-normal uppercase">شبیه‌سازی سناریو</span>
        <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-slate-100 to-cyan-300 tracking-tight leading-none drop-shadow-[0_0_8px_rgba(99,102,241,0.3)] font-sans">
          1000$ خرید
        </h3>
      </div>
    </div>
  );
}

// ==========================================
// 24. Slide 39 (Simulation Asset Reward Value Ribbon)
// ==========================================
export function Slide39SimulationValue() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.asset-bounce-card', { y: -2 }, { y: 2, repeat: -1, yoyo: true, duration: 1.8, ease: 'sine.inOut' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center px-4 py-2 select-none">
      <div className="asset-bounce-card relative group overflow-hidden bg-[#020509]/95 border-2 border-emerald-500/30 px-6 py-4.5 rounded-2xl w-full max-w-[270px] shadow-[0_0_25px_rgba(16,185,129,0.12)] flex flex-col items-center justify-center text-center">
        
        <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-emerald-400 rounded-tl" />
        <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-emerald-400 rounded-tr" />
        <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-emerald-400 rounded-bl" />
        <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-emerald-400 rounded-br" />

        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />

        <span className="text-[8px] font-mono font-black block tracking-widest text-emerald-400 mb-1 leading-normal uppercase">ارزش کل تخصیص یافته</span>
        <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-100 to-cyan-300 tracking-tight leading-none drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
          0.002 ARC
        </h3>
        
        <div className="mt-3 bg-[#070b14] border border-slate-900 px-4 py-1.5 rounded-xl">
          <span className="text-[8px] text-slate-500 block font-bold leading-none mb-0.5">معادل</span>
          <span className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-slate-100 to-purple-300 leading-none">
            200 دلار آمریکا
          </span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 25. Slide 42 (Ecosystem Categories Symmetrical Clusters)
// ==========================================
export function Slide42Ecosystem() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.eco-cluster-1', { y: -4, repeat: -1, yoyo: true, duration: 2.5, ease: 'sine.inOut' });
      gsap.to('.eco-cluster-2', { y: 3.5, repeat: -1, yoyo: true, duration: 2.1, ease: 'sine.inOut' });
      gsap.to('.eco-cluster-3', { y: -3, repeat: -1, yoyo: true, duration: 2.8, ease: 'sine.inOut' });
      gsap.to('.eco-center', { scale: 1.1, repeat: -1, yoyo: true, duration: 1.5, ease: 'sine.inOut' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010204]/60 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        
        {/* Connective central vectors */}
        <line x1="50" y1="50" x2="28" y2="34" className="stroke-cyan-500/20 stroke-[0.75]" />
        <line x1="50" y1="50" x2="72" y2="34" className="stroke-cyan-500/20 stroke-[0.75]" />
        <line x1="50" y1="50" x2="50" y2="76" className="stroke-cyan-500/20 stroke-[0.75]" />

        {/* Central master logo protocol unit */}
        <circle cx="50" cy="50" r="9" className="eco-center fill-[#010204] stroke-cyan-400 stroke-[1.25] filter drop-shadow-[0_0_5px_rgba(34,211,238,0.4)]" />
        <path d="M 47 51 C 47 47, 53 47, 53 51" className="stroke-cyan-400 stroke-[1] fill-none" />

        {/* Category 1: Apparel (Oval geometry) */}
        <g className="eco-cluster-1 origin-center" style={{ transformBox: 'fill-box' }}>
          <g transform="translate(28, 34)">
            <ellipse cx="0" cy="0" rx="8" ry="4" className="fill-none stroke-indigo-500/40 stroke-[0.75]" />
            <circle cx="0" cy="0" r="1.5" className="fill-white" />
          </g>
        </g>
        

        {/* Category 2: Tech (Sharp hexagonal geometry) */}
        <g className="eco-cluster-2 origin-center" style={{ transformBox: 'fill-box' }}>
          <g transform="translate(72, 34)">
            <polygon points="0,-7 6,-3 6,3 0,7 -6,3 -6,-3" className="fill-none stroke-cyan-500/40 stroke-[0.75]" />
            <circle cx="0" cy="0" r="1.5" className="fill-white" />
          </g>
        </g>
        

        {/* Category 3: Art (Nested triangular elements) */}
        <g className="eco-cluster-3 origin-center" style={{ transformBox: 'fill-box' }}>
          <g transform="translate(50, 76)">
            <polygon points="0,-7 6,3 -6,3" className="fill-none stroke-teal-500/40 stroke-[0.75]" />
            <circle cx="0" cy="0" r="1.5" className="fill-white" />
          </g>
        </g>
        
      </svg>
    </div>
  );
}

// ==========================================
// 26. Slide 43 (Word of Mouth Geometric Referral Tree)
// ==========================================
export function Slide43WordOfMouth() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Core hub outward radiating energy rings pulse
      gsap.fromTo('.gsap-growth-core .energy-ring-1',
        { r: 4, opacity: 0.85 },
        { r: 18, opacity: 0, duration: 2.4, repeat: -1, ease: 'sine.out' }
      );
      gsap.fromTo('.gsap-growth-core .energy-ring-2',
        { r: 4, opacity: 0.85 },
        { r: 28, opacity: 0, duration: 2.4, repeat: -1, ease: 'sine.out', delay: 0.8 }
      );

      // 2. Dashoffset line flows
      gsap.to('.gsap-network-links', {
        strokeDashoffset: -12,
        duration: 1.5,
        repeat: -1,
        ease: 'none'
      });

      // 3. Referral nodes slow pulse
      gsap.fromTo('.gsap-referral-nodes',
        { opacity: 0.65 },
        { opacity: 1, duration: 1.3, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { amount: 0.8, from: 'center' } }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010408]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <radialGradient id="networkHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#0f172a" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#010408" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft background ambient network glow */}
        <circle cx="50" cy="50" r="45" fill="url(#networkHubGlow)" />

        {/* --- 1. REFERRAL FLOW LINES (gsap-network-links) --- */}
        <g strokeWidth="0.85" strokeLinecap="round" fill="none">
          {/* Level 0 Center to Level 1 Nodes */}
          <line x1="50" y1="50" x2="32" y2="35" className="gsap-network-links stroke-emerald-400" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="50" y1="50" x2="68" y2="35" className="gsap-network-links stroke-emerald-400" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="50" y1="50" x2="50" y2="72" className="gsap-network-links stroke-emerald-400" strokeDasharray="4, 4" strokeDashoffset="0" />

          {/* Level 1 Nodes to Level 2 Nodes */}
          <line x1="32" y1="35" x2="18" y2="22" className="gsap-network-links stroke-teal-400" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="32" y1="35" x2="20" y2="48" className="gsap-network-links stroke-teal-400" strokeDasharray="3, 3" strokeDashoffset="0" />

          <line x1="68" y1="35" x2="82" y2="22" className="gsap-network-links stroke-teal-400" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="68" y1="35" x2="80" y2="48" className="gsap-network-links stroke-teal-400" strokeDasharray="3, 3" strokeDashoffset="0" />

          <line x1="50" y1="72" x2="36" y2="84" className="gsap-network-links stroke-indigo-400" strokeDasharray="3, 3" strokeDashoffset="0" />
          <line x1="50" y1="72" x2="64" y2="84" className="gsap-network-links stroke-indigo-400" strokeDasharray="3, 3" strokeDashoffset="0" />
        </g>

        {/* --- 2. THE EXPANDING CORE (gsap-growth-core) --- */}
        <g className="gsap-growth-core">
          {/* Outer continuous pulses */}
          <circle cx="50" cy="50" r="8" className="energy-ring-1 fill-none stroke-emerald-500/30" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="12" className="energy-ring-2 fill-none stroke-emerald-500/15" strokeWidth="0.4" />

          {/* Solid central growing center */}
          <circle cx="50" cy="50" r="5" fill="#042f1a" stroke="#10b981" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="2.2" fill="#34d399" />
        </g>

        {/* --- 3. THE REFERRAL NODES (gsap-referral-nodes) --- */}
        <g className="gsap-referral-nodes">
          {/* LEVEL 1: Hexagonal Active Connectors */}
          {/* HexNode 1 at (32, 35) */}
          <polygon points="35,35 33.5,37.6 30.5,37.6 29,35 30.5,32.4 33.5,32.4" fill="#022c22" stroke="#34d399" strokeWidth="0.75" />
          <circle cx="32" cy="35" r="0.95" fill="#10b981" />

          {/* HexNode 2 at (68, 35) */}
          <polygon points="71,35 69.5,37.6 66.5,37.6 65,35 66.5,32.4 69.5,32.4" fill="#022c22" stroke="#34d399" strokeWidth="0.75" />
          <circle cx="68" cy="35" r="0.95" fill="#10b981" />

          {/* HexNode 3 at (50, 72) */}
          <polygon points="53,72 51.5,74.6 48.5,74.6 47,72 48.5,69.4 51.5,69.4" fill="#022c22" stroke="#34d399" strokeWidth="0.75" />
          <circle cx="50" cy="72" r="0.95" fill="#10b981" />

          {/* LEVEL 2: Peripheral Participant Circles */}
          {/* Left Wing */}
          <circle cx="18" cy="22" r="2" fill="#061b2c" stroke="#22d3ee" strokeWidth="0.65" />
          <circle cx="18" cy="22" r="0.6" fill="#38bdf8" />

          <circle cx="20" cy="48" r="2" fill="#061b2c" stroke="#22d3ee" strokeWidth="0.65" />
          <circle cx="20" cy="48" r="0.6" fill="#38bdf8" />

          {/* Right Wing */}
          <circle cx="82" cy="22" r="2" fill="#061b2c" stroke="#22d3ee" strokeWidth="0.65" />
          <circle cx="82" cy="22" r="0.6" fill="#38bdf8" />

          <circle cx="80" cy="48" r="2" fill="#061b2c" stroke="#22d3ee" strokeWidth="0.65" />
          <circle cx="80" cy="48" r="0.6" fill="#38bdf8" />

          {/* Base Wing */}
          <circle cx="36" cy="84" r="1.8" fill="#1a103c" stroke="#818cf8" strokeWidth="0.6" />
          <circle cx="36" cy="84" r="0.5" fill="#a5b4fc" />

          <circle cx="64" cy="84" r="1.8" fill="#1a103c" stroke="#818cf8" strokeWidth="0.6" />
          <circle cx="64" cy="84" r="0.5" fill="#a5b4fc" />
        </g>

        {/* Persian bottom description */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 27. Slide 44 (Cosmic High-Speed Warp Tunnel)
// ==========================================
export function Slide44JourneyTunnel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Rotate the dual outer HUD elements in opposite directions for time-vortex illusion
      gsap.to('.wa-hud-outer', { rotation: 360, repeat: -1, duration: 24, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.wa-hud-inner', { rotation: -360, repeat: -1, duration: 16, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.wa-hud-core-ring', { rotation: 360, repeat: -1, duration: 10, ease: 'none', transformOrigin: '50% 50%' });

      // High-speed spatial rays zooming towards the temporal focal point
      gsap.to('.wa-vortex-beam', { strokeDashoffset: -100, repeat: -1, duration: 0.8, ease: 'none', stagger: 0.08 });
      
      // Floating telemetry data packets pulsing organically
      gsap.fromTo('.wa-digital-stream', 
        { scale: 0.94, opacity: 0.5 }, 
        { scale: 1.06, opacity: 0.95, yoyo: true, repeat: -1, duration: 1.8, ease: 'sine.inOut', transformOrigin: '50% 50%' }
      );

      // Centered hyper-pulse of the golden sun endpoint in 2031
      gsap.fromTo('.wa-vortex-sink', 
        { scale: 0.9, opacity: 0.7 }, 
        { scale: 1.25, opacity: 1, repeat: -1, yoyo: true, duration: 0.8, ease: 'sine.inOut', transformOrigin: '50% 50%' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010103]/95 p-1 rounded-2xl overflow-hidden border border-indigo-500/15 select-none text-sans">
      <svg viewBox="0 0 100 100" className="w-[190px] h-[190px] select-none">
        <defs>
          <radialGradient id="warpSpaceGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d97706" stopOpacity="0.5" />
            <stop offset="25%" stopColor="#4f46e5" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#1e1b4b" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#010103" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient temporal background glow */}
        <circle cx="50" cy="50" r="48" fill="url(#warpSpaceGlow)" />

        {/* Temporal Wormhole Axis Rails */}
        <line x1="50" y1="50" x2="3" y2="3" className="stroke-indigo-500/15 stroke-[0.3]" />
        <line x1="50" y1="50" x2="97" y2="3" className="stroke-indigo-500/15 stroke-[0.3]" />
        <line x1="50" y1="50" x2="97" y2="97" className="stroke-indigo-500/15 stroke-[0.3]" />
        <line x1="50" y1="50" x2="3" y2="97" className="stroke-indigo-500/15 stroke-[0.3]" />
        
        <line x1="50" y1="50" x2="50" y2="2" className="stroke-cyan-500/15 stroke-[0.25]" />
        <line x1="50" y1="50" x2="50" y2="98" className="stroke-cyan-500/15 stroke-[0.25]" />
        <line x1="50" y1="50" x2="2" y2="50" className="stroke-cyan-500/15 stroke-[0.25]" />
        <line x1="50" y1="50" x2="98" y2="50" className="stroke-cyan-500/15 stroke-[0.25]" />

        {/* High-speed warp particles and light rays accelerating into the sink */}
        <line x1="50" y1="50" x2="3" y2="3" className="wa-vortex-beam stroke-cyan-400 stroke-[1.25]" strokeDasharray="12,68" strokeDashoffset="0" />
        <line x1="50" y1="50" x2="97" y2="3" className="wa-vortex-beam stroke-indigo-400 stroke-[1.25]" strokeDasharray="14,66" strokeDashoffset="15" />
        <line x1="50" y1="50" x2="97" y2="97" className="wa-vortex-beam stroke-pink-400 stroke-[1.25]" strokeDasharray="10,70" strokeDashoffset="35" />
        <line x1="50" y1="50" x2="3" y2="97" className="wa-vortex-beam stroke-amber-400 stroke-[1.25]" strokeDasharray="16,64" strokeDashoffset="50" />
        <line x1="50" y1="50" x2="50" y2="2" className="wa-vortex-beam stroke-teal-400 stroke-[1]" strokeDasharray="8,72" strokeDashoffset="25" />
        <line x1="50" y1="50" x2="98" y2="50" className="wa-vortex-beam stroke-cyan-300 stroke-[1]" strokeDasharray="12,68" strokeDashoffset="45" />

        {/* Concentric HUD Telemetry Gauge System (Revolving in opposite directions) */}
        {/* Ring Level 1: Outer Orbit */}
        <g className="wa-hud-outer">
          <circle cx="50" cy="50" r="41" className="stroke-indigo-500/20 fill-none stroke-[0.75]" strokeDasharray="2,6,12,6" />
          <polyline points="47,9 50,7 53,9" className="stroke-cyan-400/55 stroke-[0.75] fill-none" />
          <polyline points="47,91 50,93 53,91" className="stroke-cyan-400/55 stroke-[0.75] fill-none" />
        </g>

        {/* Ring Level 2: Middle Orbit */}
        <g className="wa-hud-inner">
          <circle cx="50" cy="50" r="30" className="stroke-pink-500/20 fill-none stroke-[0.75]" strokeDasharray="1,4" />
          <circle cx="50" cy="50" r="26" className="stroke-cyan-400/15 fill-none stroke-[0.5]" />
          <path d="M 24,50 A 26,26 0 0,1 50,24" className="stroke-amber-400/35 fill-none stroke-[1.25]" />
          <path d="M 76,50 A 26,26 0 0,1 50,76" className="stroke-pink-400/31 fill-none stroke-[1.25]" />
        </g>

        {/* Ring Level 3: Inner Vortex Edge */}
        <g className="wa-hud-core-ring">
          <circle cx="50" cy="50" r="16" className="stroke-indigo-400/30 fill-none stroke-[0.75]" strokeDasharray="6,6" />
          <circle cx="50" cy="50" r="12" className="stroke-cyan-300/30 fill-none stroke-[0.5]" strokeDasharray="1,2" />
        </g>

        {/* Floating Stellar particles & telemetry feedback units */}
        <g className="wa-digital-stream">
          <circle cx="20" cy="30" r="0.6" className="fill-white" />
          <circle cx="82" cy="25" r="1.1" className="fill-cyan-300/80 animate-pulse" />
          <circle cx="70" cy="85" r="0.7" className="fill-pink-300" />
          <circle cx="16" cy="74" r="1.3" className="fill-amber-300/80 animate-pulse" />
          
          {/* Spatial positioning typography overlay */}
          
          
        </g>

        {/* Central Sink point representing target space-time sun destination (year 2031) */}
        <circle cx="50" cy="50" r="5" className="fill-slate-950 stroke-indigo-400/30 stroke-[0.5]" />
        <circle cx="50" cy="50" r="2.5" className="wa-vortex-sink fill-amber-400" />
      </svg>
    </div>
  );
}

// ==========================================
// 27.5. Slide 45 (Contact the Sender - Central Communication Hub)
// ==========================================
export function Slide45ContactSender() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Breathing animation of the central modern communication hub core
      gsap.fromTo('.hub-core-pulse',
        { scale: 0.9, opacity: 0.8 },
        { scale: 1.1, opacity: 1, repeat: -1, yoyo: true, duration: 1.6, ease: 'sine.inOut', transformOrigin: '50% 50%' }
      );

      // Rotating signal markers on the core hub
      gsap.to('.hub-ring-rotate', { rotation: 360, repeat: -1, duration: 20, ease: 'none', transformOrigin: '50% 50%' });

      // Signal wave outreach effect - concentric, expanding soft rings
      gsap.fromTo('.hub-expand-ring',
        { r: 8, opacity: 0.9 },
        { r: 46, opacity: 0, repeat: -1, duration: 3.2, stagger: 0.8, ease: 'power1.out', transformOrigin: '50% 50%' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010103]/95 p-4 rounded-3xl overflow-hidden border border-cyan-500/10 select-none">
      
      {/* Centered minimalist Communication Hub with concentric expanding signal waves */}
      <div className="w-[145px] h-[145px] flex items-center justify-center relative">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <radialGradient id="hubCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
              <stop offset="40%" stopColor="#6366f1" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#010103" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Symmetrical soft background warmth gradient */}
          <circle cx="50" cy="50" r="45" fill="url(#hubCoreGlow)" />

          {/* Concentric, expanding soft signal rings */}
          <circle cx="50" cy="50" r="10" className="hub-expand-ring fill-none stroke-cyan-400 stroke-[0.35]" />
          <circle cx="50" cy="50" r="10" className="hub-expand-ring fill-none stroke-indigo-400 stroke-[0.35]" />
          <circle cx="50" cy="50" r="10" className="hub-expand-ring fill-none stroke-purple-400 stroke-[0.25]" strokeDasharray="1,3" />
          <circle cx="50" cy="50" r="10" className="hub-expand-ring fill-none stroke-cyan-300 stroke-[0.2]" />

          {/* Stationary target guiding paths for perfect visual balance */}
          <line x1="50" y1="4" x2="50" y2="96" className="stroke-indigo-500/10 stroke-[0.25]" strokeDasharray="2,4" />
          <line x1="4" y1="50" x2="96" y2="50" className="stroke-indigo-500/10 stroke-[0.25]" strokeDasharray="2,4" />

          {/* Central 'Communication Hub' symbol */}
          <g className="hub-core-pulse">
            {/* Outermost solid hub guard */}
            <circle cx="50" cy="50" r="8" className="fill-slate-950 stroke-cyan-400 stroke-[0.5]" />
            
            {/* Secondary rotating dashboard indicator markings */}
            <circle cx="50" cy="50" r="11" className="hub-ring-rotate fill-none stroke-indigo-400/50 stroke-[0.4]" strokeDasharray="4,12" />
            <circle cx="50" cy="50" r="14" className="hub-ring-rotate fill-none stroke-cyan-400/25 stroke-[0.25]" strokeDasharray="1,4" />

            {/* Stylized 'Connect' / antenna vector branching lines */}
            <g transform="translate(50, 50)">
              {/* Top signal node branch */}
              <line x1="0" y1="0" x2="0" y2="-6" className="stroke-cyan-400 stroke-[0.5]" />
              <circle cx="0" cy="-6" r="1.3" className="fill-white stroke-cyan-400 stroke-[0.5]" />

              {/* Bottom-Left signal node branch */}
              <line x1="0" y1="0" x2="-5" y2="3.5" className="stroke-cyan-400 stroke-[0.5]" />
              <circle cx="-5" cy="3.5" r="1.1" className="fill-white stroke-cyan-400 stroke-[0.5]" />

              {/* Bottom-Right signal node branch */}
              <line x1="0" y1="0" x2="5" y2="3.5" className="stroke-cyan-400 stroke-[0.5]" />
              <circle cx="5" cy="3.5" r="1.1" className="fill-white stroke-cyan-400 stroke-[0.5]" />
            </g>

            {/* Highly polished absolute centered pinpoint dot */}
            <circle cx="50" cy="50" r="2.2" className="fill-cyan-300" />
            <circle cx="50" cy="50" r="1" className="fill-white animate-ping" />
          </g>

        </svg>
      </div>

    </div>
  );
}

// ==========================================
// 28. Slide 7 (Amazon Stock Symmetrical Comparison)
// ==========================================
export function Slide7AmazonStock() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Monolith floating animation
      gsap.fromTo('.s7-monolith-group', 
        { y: -1.5 }, 
        { y: 1.5, repeat: -1, yoyo: true, duration: 2, ease: 'sine.inOut' }
      );
      
      // Central high value node pulse
      gsap.to('.s7-monolith-core', { scale: 1.25, opacity: 0.9, repeat: -1, yoyo: true, duration: 1.2, ease: 'sine.inOut', transformOrigin: '50% 50%' });
      
      // Infinite siphoning streams sliding towards central server
      gsap.to('.s7-siphon', { strokeDashoffset: -12, repeat: -1, duration: 1.4, ease: 'none' });
      
      // Distributed ledger node scaling/pulse using radius attr animation
      gsap.fromTo('.s7-dist-node', 
        { attr: { r: 1.2 }, opacity: 0.4 }, 
        { attr: { r: 2.2 }, opacity: 1, repeat: -1, yoyo: true, duration: 1.1, stagger: { amount: 0.6, from: 'random' }, ease: 'sine.inOut' }
      );

      // Pulse connection lines between cubes
      gsap.to('.s7-mesh-link', { strokeDashoffset: -16, repeat: -1, duration: 1.6, ease: 'none' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010204]/60 p-4 rounded-3xl overflow-hidden border border-slate-800/80">
      <svg viewBox="0 0 140 100" className="w-[300px] h-[214px] sm:w-[350px] sm:h-[250px] md:w-[410px] md:h-[292px] lg:w-[450px] lg:h-[321px] select-none">
        
        {/* Titles aligned symmetrically with generous gap */}
        
        

        {/* Left Side: Centralized Monolith Tower with siphons (translated +7 outward left half) */}
        <g className="s7-monolith-group" transform="translate(7, 0)">
          {/* Level 1 (Bottom segment) */}
          <polygon points="12,62 25,55 38,62 25,69" className="fill-slate-950/80 stroke-amber-500/10 stroke-[0.5]" />
          <polygon points="12,62 25,69 25,78 12,71" className="fill-slate-950 stroke-amber-500/10 stroke-[0.5]" />
          <polygon points="25,69 38,62 38,71 25,78" className="fill-slate-900 stroke-amber-500/10 stroke-[0.5]" />

          {/* Level 2 (Middle segment) */}
          <polygon points="14,52 25,46 36,52 25,58" className="fill-slate-950/80 stroke-amber-500/15 stroke-[0.5]" />
          <polygon points="14,52 25,58 25,64 14,58" className="fill-slate-900 stroke-amber-500/15 stroke-[0.5]" />
          <polygon points="25,58 36,52 36,58 25,64" className="fill-slate-850 stroke-amber-500/15 stroke-[0.5]" />

          {/* Level 3 (Top segment) */}
          <polygon points="16,42 25,37 34,42 25,47" className="fill-slate-900/90 stroke-amber-500/30 stroke-[0.5]" />
          <polygon points="16,42 25,47 25,52 16,47" className="fill-slate-950 stroke-amber-500/30 stroke-[0.5]" />
          <polygon points="25,47 34,42 34,47 25,52" className="fill-slate-900 stroke-amber-500/30 stroke-[0.5]" />

          {/* Siphoning base user nodes */}
          <circle cx="8" cy="56" r="1.5" className="fill-slate-600" />
          <circle cx="42" cy="56" r="1.5" className="fill-slate-600" />

          {/* Glowing central core siphoning value from bases */}
          <circle cx="25" cy="37" r="3.2" className="s7-monolith-core fill-amber-500 filter drop-shadow-[0_0_5px_#fbbf24]" />

          {/* Siphon routing flows */}
          <path d="M 8,56 Q 16,50 25,37" className="stroke-amber-500/10 fill-none stroke-[0.5]" />
          <path d="M 8,56 Q 16,50 25,37" className="s7-siphon stroke-amber-500/40 fill-none stroke-[0.75] stroke-dasharray-[3,8]" strokeDashoffset="0" />

          <path d="M 42,56 Q 34,50 25,37" className="stroke-amber-500/10 fill-none stroke-[0.5]" />
          <path d="M 42,56 Q 34,50 25,37" className="s7-siphon stroke-amber-500/40 fill-none stroke-[0.75] stroke-dasharray-[3,8]" strokeDashoffset="4" />
        </g>

        {/* Structural Separator line exactly in the middle of gap (x=70) */}
        <line x1="70" y1="20" x2="70" y2="80" className="stroke-slate-800/80 stroke-[0.5] stroke-dasharray-[2,2]" />

        {/* Right Side: Distributed network of 3 synchronized cubes (translated +38 outward right half) */}
        <g transform="translate(38, 0)">
          {/* Inter-cube communication links */}
          <path d="M 63,46 L 65,58" className="stroke-emerald-500/15 fill-none stroke-[0.75]" />
          <path d="M 63,46 L 65,58" className="s7-mesh-link stroke-emerald-400 fill-none stroke-[1] stroke-dasharray-[3,5]" strokeDashoffset="0" />

          <path d="M 77,46 L 75,58" className="stroke-emerald-500/15 fill-none stroke-[0.75]" />
          <path d="M 77,46 L 75,58" className="s7-mesh-link stroke-emerald-400 fill-none stroke-[1] stroke-dasharray-[3,5]" strokeDashoffset="4" />

          <path d="M 63,38 L 77,38" className="stroke-emerald-500/15 fill-none stroke-[0.75]" />
          <path d="M 63,38 L 77,38" className="s7-mesh-link stroke-teal-400 fill-none stroke-[1] stroke-dasharray-[3,5]" strokeDashoffset="8" />

          {/* ==================== CUBE 1 (Left High) ==================== */}
          <g>
            {/* Wireframe Faces */}
            <polygon points="53,38 58,35.5 63,38 58,40.5" className="fill-emerald-950/20 stroke-emerald-500/20 stroke-[0.35]" />
            <polygon points="53,38 58,40.5 58,48.5 53,46" className="fill-emerald-900/10 stroke-emerald-500/20 stroke-[0.35]" />
            <polygon points="58,40.5 63,38 63,46 58,48.5" className="fill-emerald-955/15 stroke-emerald-500/20 stroke-[0.35]" />
            
            {/* Back hidden/faint lines for wireframe realism */}
            <line x1="53" y1="46" x2="58" y2="43.5" className="stroke-emerald-500/5 stroke-[0.25]" />
            <line x1="58" y1="43.5" x2="63" y2="46" className="stroke-emerald-500/5 stroke-[0.25]" />
            <line x1="58" y1="35.5" x2="58" y2="43.5" className="stroke-emerald-500/5 stroke-[0.25] stroke-dasharray-[1,1]" />

            {/* Cube Vertices Nodes */}
            <circle cx="53" cy="38" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="58" cy="35.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="63" cy="38" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="58" cy="40.5" className="s7-dist-node fill-white filter drop-shadow-[0_0_3px_#fff]" />
            <circle cx="53" cy="46" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="58" cy="43.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="63" cy="46" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="58" cy="48.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
          </g>

          {/* ==================== CUBE 2 (Right High) ==================== */}
          <g>
            {/* Wireframe Faces */}
            <polygon points="77,38 82,35.5 87,38 82,40.5" className="fill-emerald-950/20 stroke-emerald-500/20 stroke-[0.35]" />
            <polygon points="77,38 82,40.5 82,48.5 77,46" className="fill-emerald-900/10 stroke-emerald-500/20 stroke-[0.35]" />
            <polygon points="82,40.5 87,38 87,46 82,48.5" className="fill-emerald-955/15 stroke-emerald-500/20 stroke-[0.35]" />
            
            {/* Back lines */}
            <line x1="77" y1="46" x2="82" y2="43.5" className="stroke-emerald-500/5 stroke-[0.25]" />
            <line x1="82" y1="43.5" x2="87" y2="46" className="stroke-emerald-500/5 stroke-[0.25]" />
            <line x1="82" y1="35.5" x2="82" y2="43.5" className="stroke-emerald-500/5 stroke-[0.25] stroke-dasharray-[1,1]" />

            {/* Cube Vertices Nodes */}
            <circle cx="77" cy="38" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="82" cy="35.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="87" cy="38" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="82" cy="40.5" className="s7-dist-node fill-white filter drop-shadow-[0_0_3px_#fff]" />
            <circle cx="77" cy="46" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="82" cy="43.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="87" cy="46" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="82" cy="48.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
          </g>

          {/* ==================== CUBE 3 (Center Low) ==================== */}
          <g>
            {/* Wireframe Faces */}
            <polygon points="65,58 70,55.5 75,58 70,60.5" className="fill-emerald-950/20 stroke-emerald-500/20 stroke-[0.35]" />
            <polygon points="65,58 70,60.5 70,68.5 65,66" className="fill-emerald-900/10 stroke-emerald-500/20 stroke-[0.35]" />
            <polygon points="70,60.5 75,58 75,66 70,68.5" className="fill-emerald-955/15 stroke-emerald-500/20 stroke-[0.35]" />
            
            {/* Back lines */}
            <line x1="65" y1="66" x2="70" y2="63.5" className="stroke-emerald-500/5 stroke-[0.25]" />
            <line x1="70" y1="63.5" x2="75" y2="66" className="stroke-emerald-500/5 stroke-[0.25]" />
            <line x1="70" y1="55.5" x2="70" y2="63.5" className="stroke-emerald-500/5 stroke-[0.25] stroke-dasharray-[1,1]" />

            {/* Cube Vertices Nodes */}
            <circle cx="65" cy="58" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="70" cy="55.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="75" cy="58" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="70" cy="60.5" className="s7-dist-node fill-white filter drop-shadow-[0_0_3px_#fff]" />
            <circle cx="65" cy="66" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="70" cy="63.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="75" cy="66" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
            <circle cx="70" cy="68.5" className="s7-dist-node fill-emerald-400 filter drop-shadow-[0_0_3px_#34d399]" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 29. Slide 18 (Code Sovereignty Flat Isometric)
// ==========================================
export function Slide18CodeSovereignty() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.s18-lock', { scale: 1.15, repeat: -1, yoyo: true, duration: 1.5, ease: 'sine.inOut' });
      gsap.to('.s18-shield', { rotation: -360, repeat: -1, duration: 25, ease: 'none', transformOrigin: '50% 50%' });
      gsap.to('.s18-laser', { strokeDashoffset: -20, repeat: -1, duration: 1.5, ease: 'none' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01040a]/60 p-4 rounded-3xl overflow-hidden border border-teal-500/15">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="s18Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#01040a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="38" fill="url(#s18Glow)" />

        {/* Outer security circuit grid lines (Isometric Style 2D Layer) */}
        <polygon points="12,50 50,28 88,50 50,72" className="fill-none stroke-teal-500/10 stroke-[0.75]" />
        
        {/* Laser streams along corners */}
        <line x1="50" y1="28" x2="50" y2="72" className="s18-laser stroke-teal-500/40 stroke-[0.75] stroke-dasharray-[4,8]" strokeDashoffset="0" />
        <line x1="12" y1="50" x2="88" y2="50" className="s18-laser stroke-teal-500/40 stroke-[0.75] stroke-dasharray-[4,8]" strokeDashoffset="0" />

        {/* Protective Rotating Shield Circle */}
        <circle cx="50" cy="50" r="18" className="s18-shield stroke-cyan-500/25 fill-none stroke-[1] stroke-dasharray-[6,12]" />

        {/* Central Lock Core Shield */}
        <g className="s18-lock origin-center" style={{ transformBox: 'fill-box' }}>
          <circle cx="50" cy="50" r="11" className="fill-slate-950 stroke-teal-400 stroke-[1.5] filter drop-shadow-[0_0_5px_rgba(45,212,191,0.5)]" />
          
          <rect x="44" y="47" width="12" height="9" rx="1.5" className="fill-teal-400" />
          <path d="M 46 47 L 46 43 C 46 41, 54 41, 54 43 L 54 47" className="stroke-teal-400 stroke-[1.25] fill-none" />
          <circle cx="50" cy="51.5" r="1" className="fill-slate-950" />
        </g>

        {/* Sovereign texts with Persian font */}
        
      </svg>
    </div>
  );
}

// ==========================================
// 30. Slide 21 (Direct Wallet Deposit Floor Ripple)
// ==========================================
export function Slide21WalletDeposit() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Source wallet gentle floating
      gsap.to('.gsap-source-wallet', {
        y: -1.2,
        repeat: -1,
        yoyo: true,
        duration: 1.8,
        ease: 'sine.inOut'
      });

      // 2. Shareholder wallets staggered floating
      gsap.to('.shareholder-node', {
        y: (i) => [-1, 1.2, -0.8][i % 3],
        repeat: -1,
        yoyo: true,
        duration: 2.2,
        ease: 'sine.inOut',
        stagger: 0.25
      });

      // 3. Central mechanism rotating clock/timer ring
      gsap.to('.gate-clock-ring', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      });

      // 4. Central vault key core breathing
      gsap.to('.gate-center', {
        scale: 1.12,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        transformOrigin: '50% 50%'
      });

      // 5. Flowing transfer streams along the scheduled paths
      gsap.fromTo('.gsap-transfer-path',
        { strokeDashoffset: 16 },
        { strokeDashoffset: 0, duration: 1.8, repeat: -1, ease: 'none' }
      );

      // 6. Arrival sparks flash patterns
      gsap.fromTo('.deposit-alert-spark',
        { opacity: 0.3, scale: 0.8 },
        { opacity: 1, scale: 1.4, duration: 1.2, repeat: -1, yoyo: true, stagger: 0.3, ease: 'sine.inOut', transformOrigin: '50% 50%' }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center p-2 rounded-3xl overflow-hidden select-none">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Gradients for ambient depth visual glow */}
          <radialGradient id="sourceGlow" cx="20%" cy="50%" r="20%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gateGlow" cx="50%" cy="50%" r="20%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="destGlow" cx="80%" cy="50%" r="30%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0000" stopOpacity="0" />
          </radialGradient>

          {/* Linear colors for transfer paths */}
          <linearGradient id="streamToGate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="streamToDests" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {/* Ambient background spatial glows */}
        <circle cx="20" cy="50" r="18" fill="url(#sourceGlow)" />
        <circle cx="50" cy="50" r="18" fill="url(#gateGlow)" />
        <circle cx="80" cy="50" r="25" fill="url(#destGlow)" />

        {/* --- 1. CONNECTING STREAM PATHS --- */}
        <g fill="none" strokeWidth="0.8" strokeLinecap="round">
          {/* Static underlying pipe paths */}
          <line x1="26" y1="50" x2="44" y2="50" stroke="#112240" strokeWidth="1" />
          <path d="M 56,50 C 65,50 68,32 75,32" stroke="#112240" strokeWidth="1" />
          <line x1="56" y1="50" x2="75" y2="50" stroke="#112240" strokeWidth="1" />
          <path d="M 56,50 C 65,50 68,68 75,68" stroke="#112240" strokeWidth="1" />

          {/* Active automated digital transfer streams (glowing dashed paths) */}
          <line x1="26" y1="50" x2="44" y2="50" stroke="url(#streamToGate)" className="gsap-transfer-path" style={{ strokeDasharray: '4, 12' }} />
          <path d="M 56,50 C 65,50 68,32 75,32" stroke="url(#streamToDests)" className="gsap-transfer-path" style={{ strokeDasharray: '4, 12' }} />
          <line x1="56" y1="50" x2="75" y2="50" stroke="url(#streamToDests)" className="gsap-transfer-path" style={{ strokeDasharray: '4, 12' }} />
          <path d="M 56,50 C 65,50 68,68 75,68" stroke="url(#streamToDests)" className="gsap-transfer-path" style={{ strokeDasharray: '4, 12' }} />
        </g>

        {/* --- 2. SOURCE WALLET ICON (Left, centered at 20,50) --- */}
        <g className="gsap-source-wallet">
          {/* Main Envelope wallet body */}
          <rect x="13" y="44" width="14" height="11" rx="1.5" fill="#020813" stroke="#06b6d4" strokeWidth="0.8" />
          {/* Symmetrical envelope slit line */}
          <path d="M 13,44 L 20,49.5 L 27,44" stroke="#06b6d4" strokeWidth="0.6" fill="none" />
          {/* Closure flap buckle */}
          <rect x="18" y="48.5" width="4" height="3" rx="0.5" fill="#06b6d4" />
          {/* Buckle central indicator light */}
          <circle cx="20" cy="50" r="0.6" fill="#ffffff" />
          {/* Outbound asset light indicator inside */}
          <circle cx="20" cy="46" r="1" fill="#22d3ee" className="deposit-alert-spark" />
        </g>

        {/* --- 3. PRECISION AUTOMATED TIMING MECHANISM (Center, 50,50) --- */}
        <g className="gsap-timing-gate">
          {/* Stylized clock dial tick circle for scheduled execution precision */}
          <circle cx="50" cy="50" r="11" fill="none" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="0.5" strokeDasharray="1 2" className="gate-clock-ring" />
          
          {/* Clock Dial Time Tick Markers (perfectly vertical/diagonal coordinates) */}
          <line x1="50" y1="36.5" x2="50" y2="38" stroke="#10b981" strokeWidth="0.5" />
          <line x1="50" y1="62" x2="50" y2="63.5" stroke="#10b981" strokeWidth="0.5" />
          <line x1="36.5" y1="50" x2="38" y2="50" stroke="#10b981" strokeWidth="0.5" />
          <line x1="62" y1="50" x2="63.5" y2="50" stroke="#10b981" strokeWidth="0.5" />
          
          <line x1="41.5" y1="41.5" x2="42.5" y2="42.5" stroke="#10b981" strokeWidth="0.4" />
          <line x1="58.5" y1="41.5" x2="57.5" y2="42.5" stroke="#10b981" strokeWidth="0.4" />
          <line x1="41.5" y1="58.5" x2="42.5" y2="57.5" stroke="#10b981" strokeWidth="0.4" />
          <line x1="58.5" y1="58.5" x2="57.5" y2="57.5" stroke="#10b981" strokeWidth="0.4" />

          {/* Central automatic scheduled vault gate */}
          <circle cx="50" cy="50" r="6" fill="#02130e" stroke="#10b981" strokeWidth="1" className="gate-center" />
          
          {/* Rotating schedule clock indicators */}
          <line x1="50" y1="50" x2="50" y2="46" stroke="#ffffff" strokeWidth="0.8" strokeLinecap="round" />
          <line x1="50" y1="50" x2="53.5" y2="50" stroke="#10b981" strokeWidth="0.8" strokeLinecap="round" />
          <circle cx="50" cy="50" r="1" fill="#f59e0b" />
        </g>

        {/* --- 4. SHAREHOLDER WALLETS (Right destinations) --- */}
        <g className="gsap-shareholder-wallets">
          {/* Shareholder Wallet 1 (Centered at 80, 32) */}
          <g className="shareholder-node">
            <rect x="75" y="28.5" width="10" height="7.5" rx="1.2" fill="#020c1b" stroke="#3b82f6" strokeWidth="0.75" />
            <path d="M 75,28.5 L 80,32 L 85,28.5" stroke="#3b82f6" strokeWidth="0.5" fill="none" />
            <circle cx="80" cy="32" r="0.7" fill="#3b82f6" />
            <circle cx="80" cy="28.5" r="1" fill="#10b981" className="deposit-alert-spark" />
          </g>

          {/* Shareholder Wallet 2 (Centered at 80, 50) */}
          <g className="shareholder-node">
            <rect x="75" y="46.5" width="10" height="7.5" rx="1.2" fill="#020c1b" stroke="#3b82f6" strokeWidth="0.75" />
            <path d="M 75,46.5 L 80,50 L 85,46.5" stroke="#3b82f6" strokeWidth="0.5" fill="none" />
            <circle cx="80" cy="50" r="0.7" fill="#3b82f6" />
            <circle cx="80" cy="46.5" r="1" fill="#10b981" className="deposit-alert-spark" />
          </g>

          {/* Shareholder Wallet 3 (Centered at 80, 68) */}
          <g className="shareholder-node">
            <rect x="75" y="64.5" width="10" height="7.5" rx="1.2" fill="#020c1b" stroke="#3b82f6" strokeWidth="0.75" />
            <path d="M 75,64.5 L 80,68 L 85,64.5" stroke="#3b82f6" strokeWidth="0.5" fill="none" />
            <circle cx="80" cy="68" r="0.7" fill="#3b82f6" />
            <circle cx="80" cy="64.5" r="1" fill="#10b981" className="deposit-alert-spark" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// 31. Slide 23 (Ways to Get Crypto / ARC with Legible Persian Font)
// ==========================================
export function Slide23WaysToGet() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.set('.s23-beam', { strokeDashoffset: 120 })
        .set('.s23-endpoint', { scale: 0.1, opacity: 0 });

      tl.to('.s23-beam-top', { strokeDashoffset: 0, duration: 1.1, ease: 'sine.inOut' })
        .to('.s23-endpoint-top', { scale: 1, opacity: 1, duration: 0.25 }, '-=0.25')
        
        .to('.s23-beam-mid', { strokeDashoffset: 0, duration: 1.1, ease: 'sine.inOut' }, '-=0.9')
        .to('.s23-endpoint-mid', { scale: 1, opacity: 1, duration: 0.25 }, '-=0.25')
        
        .to('.s23-beam-bot', { strokeDashoffset: 0, duration: 1.1, ease: 'sine.inOut' }, '-=0.9')
        .to('.s23-endpoint-bot', { scale: 1, opacity: 1, duration: 0.25 }, '-=0.25')
        
        .to('.s23-endpoint', { opacity: 0.2, duration: 0.5, delay: 1 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-row items-center justify-between bg-[#01040a]/65 p-5 rounded-3xl overflow-hidden border border-slate-800 gap-4 select-none">
      
      {/* 1. Left structured Persian label legend - completely separate from SVG */}
      <div className="flex flex-col gap-2.5 text-right font-sans w-[105px] shrink-0 z-10">
        <div className="bg-[#120509]/80 border border-rose-500/20 px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-black text-rose-400 leading-none">خرید پرریسک</span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
        </div>

        <div className="bg-[#120b05]/80 border border-amber-500/20 px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-black text-amber-500 leading-none">استخراج سخت</span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
        </div>

        <div className="bg-[#05110c]/85 border border-emerald-500/35 px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-1.5 shadow-[0_0_10px_rgba(16,185,129,0.15)]">
          <span className="text-[10px] font-black text-emerald-400 leading-none">پاداش خرید</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
        </div>
      </div>

      {/* 2. Right motion-vector graphic showing branching */}
      <div className="flex-grow h-full flex items-center justify-center">
        <svg viewBox="0 0 80 100" className="w-[125px] h-[125px]">
          {/* Core Starting Node represent USERS */}
          <circle cx="15" cy="50" r="4.5" className="fill-[#01040a] stroke-indigo-400 stroke-[1.5]" />
          <circle cx="15" cy="50" r="1.5" className="fill-indigo-300" />

          {/* 1. Branch Top: Purchase (Red, complex angles) */}
          <path d="M 19.5,50 L 32,50 L 48,28 L 74,28" className="fill-none stroke-rose-900/35 stroke-[1.5]" />
          <path d="M 19.5,50 L 32,50 L 48,28 L 74,28" className="s23-beam s23-beam-top fill-none stroke-rose-400 stroke-[1.5]" strokeDasharray="120" strokeDashoffset="120" />
          <g className="s23-endpoint s23-endpoint-top origin-center" style={{ transformOrigin: '74px 28px' }}>
            <circle cx="74" cy="28" r="3.5" className="fill-[#01040a] stroke-rose-400 stroke-[1.25]" />
            <circle cx="74" cy="28" r="1.2" className="fill-rose-400" />
          </g>

          {/* 2. Branch Middle: Traditional Computational Mining (Orange) */}
          <path d="M 19.5,50 L 74,50" className="fill-none stroke-amber-900/35 stroke-[1.5]" />
          <path d="M 19.5,50 L 74,50" className="s23-beam s23-beam-mid fill-none stroke-amber-500 stroke-[1.5]" strokeDasharray="120" strokeDashoffset="120" />
          <g className="s23-endpoint s23-endpoint-mid origin-center" style={{ transformOrigin: '74px 50px' }}>
            <circle cx="74" cy="50" r="3.5" className="fill-[#01040a] stroke-amber-500 stroke-[1.25]" />
            <circle cx="74" cy="50" r="1.2" className="fill-amber-400" />
          </g>

          {/* 3. Branch Bottom: Purchase Cashback Mint (Green, highlighted bright) */}
          <path d="M 19.5,50 L 32,50 L 48,72 L 74,72" className="fill-none stroke-emerald-950 stroke-[1.5]" />
          <path d="M 19.5,50 L 32,50 L 48,72 L 74,72" className="s23-beam s23-beam-bot fill-none stroke-emerald-400 stroke-[2] filter drop-shadow-[0_0_3px_rgba(52,211,153,0.5)]" strokeDasharray="120" strokeDashoffset="120" />
          <g className="s23-endpoint s23-endpoint-bot origin-center" style={{ transformOrigin: '74px 72px' }}>
            <circle cx="74" cy="72" r="4.5" className="fill-emerald-950 stroke-emerald-300 stroke-[1.5] filter drop-shadow-[0_0_4px_rgba(52,211,153,0.7)]" />
            <circle cx="74" cy="72" r="1.8" className="fill-emerald-400" />
          </g>
        </svg>
      </div>

    </div>
  );
}

// ==========================================
// 32. Slide 24 (Direct Purchase Barrier High Voltage Shield)
// ==========================================
export function Slide24PurchaseBarrier() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Barrier wall - tiny vertical rumble
      gsap.to('.gsap-barrier-wall', {
        y: -1,
        yoyo: true,
        repeat: -1,
        duration: 3,
        ease: 'sine.inOut'
      });

      // 2. Small investor - anxious twitching
      gsap.fromTo('.gsap-small-investor',
        { x: -0.2 },
        { x: 0.2, duration: 0.15, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );

      // 3. Spikes danger pulse
      gsap.fromTo('.gsap-risk-spikes polygon',
        { opacity: 0.6, fill: '#b91c1c' },
        { opacity: 1, fill: '#ef4444', duration: 1.2, repeat: -1, yoyo: true, stagger: 0.2, ease: 'power1.inOut' }
      );

      // 4. Floating fees falling downward and fading
      gsap.fromTo('.fee-item',
        { y: -5, opacity: 0.8 },
        { y: 8, opacity: 0.1, duration: 2.5, repeat: -1, ease: 'power1.in', stagger: 0.8 }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center p-4 rounded-3xl select-none gap-3">
      <div className="w-[180px] h-[180px] flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full select-none">
          <defs>
            {/* Dark background ambient glow around the massive wall */}
            <radialGradient id="barrierGlow" cx="60%" cy="50%" r="40%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0000" stopOpacity="0" />
            </radialGradient>

            {/* Linear gradients for the metallic monolithic blocks */}
            <linearGradient id="wallMetalDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#450a0a" />
              <stop offset="100%" stopColor="#180202" />
            </linearGradient>
            <linearGradient id="wallMetalRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#3f0712" />
            </linearGradient>
            <linearGradient id="wallMetalGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c2410c" />
              <stop offset="100%" stopColor="#431407" />
            </linearGradient>
          </defs>

          {/* Red/Danger ambient glow behind the wall */}
          <circle cx="60" cy="50" r="30" fill="url(#barrierGlow)" />

          {/* Simple binary structural network lines in background to represent standard finance layers */}
          <g opacity="0.1" stroke="#f87171" strokeWidth="0.3">
            <line x1="10" y1="20" x2="90" y2="20" strokeDasharray="2, 4" />
            <line x1="10" y1="40" x2="90" y2="40" strokeDasharray="2, 4" />
            <line x1="10" y1="60" x2="90" y2="60" strokeDasharray="2, 4" />
            <line x1="10" y1="80" x2="90" y2="80" strokeDasharray="2, 4" />
          </g>

          {/* --- 1. THE BARRIER (Massive Stepped Capital Monoliths, 60, 50 centered gravity) --- */}
          <g className="gsap-barrier-wall">
            {/* Tallest background monolith */}
            <rect x="62" y="16" width="16" height="66" rx="1.5" fill="url(#wallMetalDark)" stroke="#991b1b" strokeWidth="0.8" />
            {/* Tech grid details on monolith 1 */}
            <line x1="62" y1="30" x2="78" y2="30" stroke="#ef4444" strokeWidth="0.4" opacity="0.25" />
            <line x1="62" y1="46" x2="78" y2="46" stroke="#ef4444" strokeWidth="0.4" opacity="0.25" />
            <line x1="62" y1="62" x2="78" y2="62" stroke="#ef4444" strokeWidth="0.4" opacity="0.25" />

            {/* Middle heavy monolith */}
            <rect x="50" y="28" width="18" height="54" rx="1.5" fill="url(#wallMetalRed)" stroke="#ef4444" strokeWidth="0.9" />
            {/* Grid detailing */}
            <line x1="50" y1="42" x2="68" y2="42" stroke="#fca5a5" strokeWidth="0.4" opacity="0.3" />
            <line x1="50" y1="56" x2="68" y2="56" stroke="#fca5a5" strokeWidth="0.4" opacity="0.3" />
            <line x1="50" y1="70" x2="68" y2="70" stroke="#fca5a5" strokeWidth="0.4" opacity="0.3" />

            {/* Forefront orange monolith representing barrier step */}
            <rect x="38" y="44" width="16" height="38" rx="1.5" fill="url(#wallMetalGold)" stroke="#f97316" strokeWidth="0.85" />
            <line x1="38" y1="56" x2="54" y2="56" stroke="#fed7aa" strokeWidth="0.4" opacity="0.4" />
            <line x1="38" y1="68" x2="54" y2="68" stroke="#fed7aa" strokeWidth="0.4" opacity="0.4" />
          </g>

          {/* --- 2. RISK JAGGERED SPIKES AND SIGNS --- */}
          <g className="gsap-risk-spikes" strokeWidth="0.4" strokeLinejoin="miter">
            {/* Sharp Spikes on floor under the barrier */}
            <polygon points="34,82 38,70 42,82" fill="#ef4444" stroke="#fca5a5" />
            <polygon points="42,82 46,65 50,82" fill="#ef4444" stroke="#fca5a5" />
            <polygon points="50,82 54,68 58,82" fill="#f87171" stroke="#fca5a5" />
            <polygon points="58,82 64,62 70,82" fill="#b91c1c" stroke="#f87171" />
            <polygon points="70,82 75,70 80,82" fill="#991b1b" stroke="#f87171" />
            <polygon points="80,82 84,73 88,82" fill="#7f1d1d" stroke="#ef4444" />

            {/* Warning yellow slash lines strictly inside barrier area */}
            <line x1="43" y1="50" x2="49" y2="44" stroke="#eab308" strokeWidth="0.75" />
            <line x1="54" y1="36" x2="62" y2="28" stroke="#eab308" strokeWidth="0.75" />
          </g>

          {/* --- 3. THE SMALL INVESTOR (Left, centered at 20, 72) --- */}
          <g className="gsap-small-investor">
            <line x1="20" y1="74" x2="34" y2="74" stroke="#0ea5e9" strokeWidth="0.6" strokeDasharray="1 2" />
            {/* Small platform */}
            <path d="M 16,76 L 24,76 L 22,74 L 18,74 Z" fill="#0891b2" stroke="#22d3ee" strokeWidth="0.4" />
            {/* Body */}
            <circle cx="20" cy="71" r="1.5" fill="#06b6d4" stroke="#22d3ee" strokeWidth="0.4" />
            {/* Looking upward path node */}
            <circle cx="20" cy="67.5" r="0.8" fill="#e0f2fe" />
          </g>

          {/* --- 4. FLOATING LOSS FEES & DOLLAR SYMBOLS WITH DOWN ARROWS --- */}
          <g className="gsap-fee-icons">
            {/* Fee Item 1 */}
            <g className="fee-item">
              <path d="M 32,31 Q 30,31 30,32.5 Q 30,34 32,34 Q 34,34 34,35.5 Q 34,37 32,37" fill="none" stroke="#ef4444" strokeWidth="0.7" />
              <line x1="32" y1="30" x2="32" y2="38" stroke="#ef4444" strokeWidth="0.7" />
              <path d="M 36,32 L 36,37 M 34.5,35.5 L 36,37 L 37.5,35.5" stroke="#ef4444" strokeWidth="0.6" fill="none" />
            </g>

            {/* Fee Item 2 */}
            <g className="fee-item">
              <path d="M 78,11 Q 76,11 76,12.5 Q 76,14 78,14 Q 80,14 80,15.5 Q 80,17 78,17" fill="none" stroke="#f87171" strokeWidth="0.7" />
              <line x1="78" y1="10" x2="78" y2="18" stroke="#f87171" strokeWidth="0.7" />
              <path d="M 82,12 L 82,17 M 80.5,15.5 L 82,17 L 83.5,15.5" stroke="#f87171" strokeWidth="0.6" fill="none" />
            </g>

            {/* Fee Item 3 */}
            <g className="fee-item">
              <path d="M 84,39 Q 82,39 82,40.5 Q 82,42 84,42 Q 86,42 86,43.5 Q 86,45 84,45" fill="none" stroke="#f87171" strokeWidth="0.7" />
              <line x1="84" y1="38" x2="84" y2="46" stroke="#f87171" strokeWidth="0.7" />
              <path d="M 88,40 L 88,45 M 86.5,43.5 L 88,45 L 89.5,43.5" stroke="#f87171" strokeWidth="0.6" fill="none" />
            </g>
          </g>
        </svg>
      </div>

      {/* Persian text annotation */}
      <div className="bg-[#1c0606]/80 border border-red-500/25 px-4 py-1.5 rounded-xl text-center leading-none shadow-[0_0_12px_rgba(239,68,68,0.1)] max-w-[240px]">
        <span className="text-[10px] font-bold font-sans text-red-400 leading-normal block">
          هزینه فوق‌العاده سنگین و خطر مسدودسازی سرمایه
        </span>
      </div>
    </div>
  );
}

// ==========================================
// 33. Slide 25 (Traditional Computational Mining Thermal Farms)
// ==========================================
export function Slide25TraditionalMining() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intense hot high-frequency core shake
      gsap.to('.s25-rack', { x: 'random(-0.7, 0.7)', y: 'random(-0.7, 0.7)', repeat: -1, yoyo: true, duration: 0.05 });
      gsap.fromTo('.s25-thermal-wave', 
        { r: 8, opacity: 0.8 }, 
        { r: 42, opacity: 0, repeat: -1, duration: 1.8, ease: 'sine.out', stagger: 0.6 }
      );
      gsap.to('.s25-led', { fill: '#ea580c', repeat: -1, yoyo: true, duration: 0.2, stagger: 0.1 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#070201]/60 p-4 rounded-3xl overflow-hidden border border-orange-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        
        {/* Radiating thermal waves representing colossal electrical wasting */}
        <circle cx="50" cy="50" r="10" className="s25-thermal-wave stroke-orange-500/25 fill-none stroke-[0.75]" />
        <circle cx="50" cy="50" r="10" className="s25-thermal-wave stroke-red-600/15 fill-none stroke-[0.5]" />

        {/* 2D Flat Symmetrical Isometric Stack (Server Racks Processors) */}
        <g className="s25-rack">
          {/* Level 3: Lowest layer */}
          <polygon points="25,65 50,53 75,65 50,77" className="fill-[#140604] stroke-orange-800/40 stroke-[0.75]" />
          <line x1="50" y1="53" x2="50" y2="77" className="stroke-orange-900/30 stroke-[0.5]" />
          <circle cx="50" cy="65" r="2" className="s25-led fill-red-650" />
          
          {/* Level 2: Middle layer */}
          <polygon points="25,48 50,36 75,48 50,60" className="fill-[#1b0a06] stroke-orange-850 stroke-[0.75]" />
          <line x1="50" y1="36" x2="50" y2="60" className="stroke-orange-900/30 stroke-[0.5]" />
          <circle cx="50" cy="48" r="2.2" className="s25-led fill-red-650" />

          {/* Level 1: Top layer (extremely bright active processing core) */}
          <polygon points="25,31 50,19 75,31 50,43" className="fill-[#240c07] stroke-orange-500 stroke-[1.25] filter drop-shadow-[0_0_3px_rgba(244,63,94,0.3)]" />
          <line x1="50" y1="19" x2="50" y2="43" className="stroke-orange-400/40 stroke-[0.75]" />
          <circle cx="50" cy="31" r="2.5" className="s25-led fill-orange-500 filter drop-shadow-[0_0_4px_#f97316]" />
        </g>

        
      </svg>
    </div>
  );
}

// ==========================================
// 34. Slide 28 (End of Computational Mining Sunset Dust Grid)
// ==========================================
export function Slide28EndMiningEra() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Slow desaturating / dimming pulse of the legacy mining clusters
      gsap.fromTo('.gsap-old-mining-cluster',
        { opacity: 0.75 },
        { opacity: 0.35, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.4 }
      );

      // 2. Slow breathing heartbeat of the power off symbol
      gsap.fromTo('.gsap-power-off-symbol',
        { opacity: 0.65 },
        { opacity: 1, duration: 1.4, repeat: -1, yoyo: true, ease: 'power1.inOut' }
      );

      // 3. Falling / fading decaying debris a.k.a dust particles
      gsap.fromTo('.gsap-fading-particles',
        { y: -4, opacity: 0.7 },
        { y: 8, opacity: 0.15, duration: 3, repeat: -1, ease: 'power1.in', stagger: { amount: 1.5, from: 'random' } }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#020202]/65 p-4 rounded-3xl overflow-hidden border border-slate-900">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Muted twilight ambient glow */}
          <radialGradient id="sunsetGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.08" />
            <stop offset="60%" stopColor="#334155" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#020202" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient decay backdrop */}
        <circle cx="50" cy="50" r="45" fill="url(#sunsetGlow)" />

        {/* Sunset floor baseline */}
        <line x1="10" y1="62" x2="90" y2="62" stroke="#1e293b" strokeWidth="0.6" strokeDasharray="2, 4" />

        {/* --- LEFT CLUSTER: Traditional ASIC Hardware Mining (Dull, Desaturated, Powering Down) --- */}
        <g className="gsap-old-mining-cluster">
          {/* Main rack housing */}
          <rect x="18" y="38" width="22" height="22" rx="1.5" fill="#090f17" stroke="#334155" strokeWidth="0.8" />
          
          {/* Blade shelves representing hardware boxes */}
          <rect x="20.5" y="41" width="17" height="2.5" rx="0.3" fill="#1b2430" />
          <rect x="20.5" y="45.5" width="17" height="2.5" rx="0.3" fill="#1b2430" />
          <rect x="20.5" y="50" width="17" height="2.5" rx="0.3" fill="#1b2430" />
          <rect x="20.5" y="54.5" width="17" height="2.5" rx="0.3" fill="#1b2430" />

          {/* Indicators going dark (offline colors) */}
          <circle cx="22" cy="42.2" r="0.4" fill="#ef4444" opacity="0.3" />
          <circle cx="22" cy="46.7" r="0.4" fill="#64748b" opacity="0.25" />
          <circle cx="22" cy="51.2" r="0.4" fill="#64748b" opacity="0.25" />
          <circle cx="22" cy="55.7" r="0.4" fill="#ef4444" opacity="0.3" />

          {/* Slashed obsolete vents */}
          <line x1="25" y1="42.2" x2="35" y2="42.2" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
          <line x1="25" y1="46.7" x2="35" y2="46.7" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
          <line x1="25" y1="51.2" x2="35" y2="51.2" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
          <line x1="25" y1="55.7" x2="35" y2="55.7" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
        </g>

        {/* --- RIGHT CLUSTER: Traditional Centralized Mining Clubs (Dull web outline, Disconnected) --- */}
        <g className="gsap-old-mining-cluster">
          {/* Centralized system boundary casing */}
          <rect x="60" y="38" width="22" height="22" rx="1.5" fill="#090f17" stroke="#334155" strokeWidth="0.8" />
          
          {/* Obsolete fading pool loops */}
          <circle cx="71" cy="49" r="7" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="1, 2" />
          <circle cx="71" cy="49" r="4.5" fill="none" stroke="#1e293b" strokeWidth="0.5" />

          {/* Unplugged nodes and wires snapped hanging */}
          <circle cx="66" cy="44" r="1" fill="#475569" />
          <circle cx="76" cy="44" r="1" fill="#475569" />
          <circle cx="66" cy="54" r="1" fill="#475569" />
          <circle cx="76" cy="54" r="1" fill="#475569" />
          <circle cx="71" cy="49" r="1.5" fill="#7f1d1d" stroke="#ef4444" strokeWidth="0.4" />

          <path d="M 66,44 Q 68,41 69,36" fill="none" stroke="#475569" strokeWidth="0.4" />
          <path d="M 76,44 Q 74,40 73,36" fill="none" stroke="#475569" strokeWidth="0.4" />
          <path d="M 66,54 Q 67,58 67,61" fill="none" stroke="#475569" strokeWidth="0.4" />
          <path d="M 76,54 Q 74,58 74,61" fill="none" stroke="#475569" strokeWidth="0.4" />
        </g>

        {/* --- CENTRAL METHOD: The Power Off Symbolic Termination (50, 50 centered) --- */}
        <g className="gsap-power-off-symbol">
          {/* Solid circular red glowing backdrop button */}
          <circle cx="50" cy="50" r="8.5" fill="#180509" stroke="#991b1b" strokeWidth="0.8" />
          
          {/* Cryptographic power shutdown arc */}
          <path d="M 46.8,46.8 A 4.5 4.5 0 1 0 53.2,46.8" fill="none" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />
          
          {/* Shutoff switch line */}
          <line x1="50" y1="42.5" x2="50" y2="48" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* --- DECAYING ATMOSPHERE: Crumbling debris and dust particles --- */}
        <g className="gsap-fading-particles" fill="#64748b" opacity="0.6">
          <circle cx="16" cy="24" r="0.6" />
          <circle cx="26" cy="72" r="0.4" />
          <circle cx="38" cy="28" r="0.8" />
          <circle cx="45" cy="76" r="0.5" />
          <circle cx="56" cy="24" r="0.5" />
          <circle cx="63" cy="74" r="0.7" />
          <circle cx="75" cy="21" r="0.4" />
          <circle cx="85" cy="70" r="0.6" />
          <circle cx="83" cy="30" r="0.5" />
        </g>

        {/* Bottom Persian caption */}
        
      </svg>
    </div>
  );
}
