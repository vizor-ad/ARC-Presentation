import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Slide38ARCMeaning() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#070514] p-4 rounded-3xl overflow-hidden border-2 border-indigo-400 select-none shadow-[0_0_40px_rgba(99,102,241,0.5)]">
      {/* Deep Space Glowing Backdrop */}
      <div className="absolute inset-0 bg-[#000000] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.35),transparent_60%)] pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[225px] sm:h-[225px] select-none">
        <defs>
          <radialGradient id="arcCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#4f46e5" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#070514" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#a16207" />
          </linearGradient>
        </defs>

        <style>{`
          .animate-spin-slow { animation: spin 20s linear infinite; }
          .animate-spin-reverse { animation: spin-reverse 25s linear infinite; }
          .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite alternate; }
          .animate-float-1 { animation: float-1 4s ease-in-out infinite alternate; }
          .animate-float-2 { animation: float-2 5s ease-in-out infinite alternate-reverse; }
          .animate-float-3 { animation: float-3 6s ease-in-out infinite alternate; }
          
          @keyframes spin { 100% { transform: rotate(360deg); } }
          @keyframes spin-reverse { 100% { transform: rotate(-360deg); } }
          @keyframes pulse-glow {
            0% { opacity: 0.6; r: 24px; stroke-width: 0.5px; }
            100% { opacity: 1.0; r: 26px; stroke-width: 1.5px; stroke: #e0e7ff; }
          }
          @keyframes float-1 { 0% { transform: translate(0px, 0px); } 100% { transform: translate(1px, -2.5px); } }
          @keyframes float-2 { 0% { transform: translate(0px, 0px); } 100% { transform: translate(-2px, -1.5px); } }
          @keyframes float-3 { 0% { transform: translate(0px, 0px); } 100% { transform: translate(1.5px, 2px); } }
        `}</style>

        {/* Ambient background rings */}
        <g opacity="0.6">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#312e81" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#4338ca" strokeWidth="0.5" strokeDasharray="4 6" className="animate-spin-slow" style={{ transformOrigin: '50% 50%' }} />
          <circle cx="50" cy="50" r="32" fill="none" stroke="#4f46e5" strokeWidth="1.2" strokeDasharray="1 8" strokeLinecap="round" className="animate-spin-reverse" style={{ transformOrigin: '50% 50%' }} />
        </g>

        {/* The Central ARC Core */}
        <circle cx="50" cy="50" r="28" fill="url(#arcCoreGlow)" />
        <circle cx="50" cy="50" r="18" fill="#312e81" stroke="#818cf8" strokeWidth="1.5" className="animate-pulse-glow" style={{ transformOrigin: '50px 50px' }} />
        
        {/* Core Detail Hexagon */}
        <polygon points="50,35 63,42.5 63,57.5 50,65 37,57.5 37,42.5" fill="none" stroke="#c7d2fe" strokeWidth="1" opacity="0.8" className="animate-spin-slow" style={{ transformOrigin: '50px 50px' }} />
        
        {/* Golden ARC Emblem */}
        <polygon points="50,47 53,53 47,53" fill="url(#goldGradient)" />

        {/* Radiating 'Right of Ownership' Lasers */}
        <g stroke="#818cf8" strokeWidth="0.8" opacity="0.8" strokeDasharray="2 3">
          <line x1="50" y1="26" x2="50" y2="10" />
          <line x1="50" y1="74" x2="50" y2="90" />
          <line x1="26" y1="50" x2="10" y2="50" />
          <line x1="74" y1="50" x2="90" y2="50" />
          
          {/* Diagonals */}
          <line x1="33" y1="33" x2="20" y2="20" />
          <line x1="67" y1="67" x2="80" y2="80" />
          <line x1="67" y1="33" x2="80" y2="20" />
          <line x1="33" y1="67" x2="20" y2="80" />
        </g>

        {/* Floating Asset Nodes Connected to ARC */}
        {/* Node 1: Digital/Smart Real Estate */}
        <g className="animate-float-1" style={{ transformOrigin: '20px 20px' }}>
          <circle cx="20" cy="20" r="7" fill="#1e1b4b" stroke="#eab308" strokeWidth="1" />
          <rect x="17" y="18" width="6" height="5" fill="none" stroke="#fde047" strokeWidth="0.8" />
          <polygon points="17,18 20,15 23,18" fill="none" stroke="#fde047" strokeWidth="0.8" />
        </g>

        {/* Node 2: Company Shares / Stocks */}
        <g className="animate-float-2" style={{ transformOrigin: '80px 20px' }}>
          <circle cx="80" cy="20" r="7" fill="#1e1b4b" stroke="#eab308" strokeWidth="1" />
          <polyline points="76,22 78,19 81,21 84,17" fill="none" stroke="#fde047" strokeWidth="1" />
        </g>

        {/* Node 3: Intellectual Property / Content */}
        <g className="animate-float-3" style={{ transformOrigin: '80px 80px' }}>
          <circle cx="80" cy="80" r="7" fill="#1e1b4b" stroke="#eab308" strokeWidth="1" />
          <circle cx="80" cy="80" r="3" fill="none" stroke="#fde047" strokeWidth="1" />
          <line x1="80" y1="75" x2="80" y2="76" stroke="#fde047" strokeWidth="1" />
          <line x1="80" y1="84" x2="80" y2="85" stroke="#fde047" strokeWidth="1" />
        </g>

        {/* Node 4: Liquid Assets / Money */}
        <g className="animate-float-1" style={{ transformOrigin: '20px 80px' }}>
          <circle cx="20" cy="80" r="7" fill="#1e1b4b" stroke="#eab308" strokeWidth="1" />
          <path d="M18 78 L22 78 M18 82 L22 82 M20 76 L20 84 M18 80 L22 80" stroke="#fde047" strokeWidth="0.5" />
        </g>

        {/* Sparkles on the ring */}
        <circle cx="50" cy="12" r="1.5" fill="#ffffff" />
        <circle cx="88" cy="50" r="1.5" fill="#ffffff" />
        <circle cx="50" cy="88" r="1.5" fill="#ffffff" />
        <circle cx="12" cy="50" r="1.5" fill="#ffffff" />
      </svg>
    </div>
  );
}

export function Slide39ARCUtility() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#150a24] p-4 rounded-3xl overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_40px_rgba(217,70,239,0.4)]">
      {/* Radiant Violet Halo */}
      <div className="absolute inset-0 bg-[#000000] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,38,211,0.3),transparent_65%)] pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[225px] sm:h-[225px] select-none">
        <defs>
          <radialGradient id="fuchsiaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e879f9" stopOpacity="1" />
            <stop offset="50%" stopColor="#c026d3" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#150a24" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite alternate; }
          .animate-flow-out { animation: flow-out 3s linear infinite; }
          .animate-flow-in { animation: flow-in 4s linear infinite; }
          .animate-bounce-hover { animation: bounce-hover 3s ease-in-out infinite alternate; }
          
          @keyframes pulse-slow {
            0% { opacity: 0.5; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1.05); }
          }
          @keyframes flow-out {
            0% { stroke-dashoffset: 40; }
            100% { stroke-dashoffset: 0; }
          }
          @keyframes flow-in {
            0% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 40; }
          }
          @keyframes bounce-hover {
            0% { transform: translateY(-1px); }
            100% { transform: translateY(2px); }
          }
        `}</style>

        {/* Global Network Grid Background */}
        <path d="M10 50 Q50 20 90 50 Q50 80 10 50 Z" fill="none" stroke="#701a75" strokeWidth="0.5" strokeDasharray="2 2" className="animate-pulse-slow" style={{ transformOrigin: '50% 50%' }} />
        <path d="M25 50 Q50 35 75 50 Q50 65 25 50 Z" fill="none" stroke="#86198f" strokeWidth="0.5" strokeDasharray="1 3" />

        {/* Data Streams / Equity Shares Flowing Outward from ARC */}
        <g stroke="#d946ef" strokeWidth="1" fill="none">
          {/* Main vertical & horizontal paths */}
          <path d="M50 50 L50 15" strokeDasharray="4 6" className="animate-flow-out" />
          <path d="M50 50 L50 85" strokeDasharray="4 6" className="animate-flow-out" />
          <path d="M50 50 L15 50" strokeDasharray="4 6" className="animate-flow-out" />
          <path d="M50 50 L85 50" strokeDasharray="4 6" className="animate-flow-out" />

          {/* Diagonal thick paths representing massive value flow */}
          <path d="M50 50 L25 25" stroke="#f0abfc" strokeWidth="1.5" strokeDasharray="5 10" className="animate-flow-in" />
          <path d="M50 50 L75 25" stroke="#f0abfc" strokeWidth="1.5" strokeDasharray="5 10" className="animate-flow-in" />
          <path d="M50 50 L25 75" stroke="#f0abfc" strokeWidth="1.5" strokeDasharray="5 10" className="animate-flow-in" />
          <path d="M50 50 L75 75" stroke="#f0abfc" strokeWidth="1.5" strokeDasharray="5 10" className="animate-flow-in" />
        </g>

        {/* Connected Decentralized Stores */}
        {/* Store Top */}
        <g className="animate-bounce-hover" style={{ transformOrigin: '50px 15px' }}>
          <circle cx="50" cy="15" r="5" fill="#4a044e" stroke="#e879f9" strokeWidth="1" />
          <path d="M47 16 L47 13 L53 13 L53 16" fill="none" stroke="#f0abfc" strokeWidth="0.5" />
          <line x1="46" y1="16" x2="54" y2="16" stroke="#f0abfc" strokeWidth="0.5" />
        </g>

        {/* Store Bottom */}
        <g className="animate-bounce-hover" style={{ transformOrigin: '50px 85px' }}>
          <circle cx="50" cy="85" r="5" fill="#4a044e" stroke="#e879f9" strokeWidth="1" />
          <path d="M48 83 L50 81 L52 83 L50 87 Z" fill="none" stroke="#f0abfc" strokeWidth="0.5" />
        </g>

        {/* Store Left */}
        <g className="animate-bounce-hover" style={{ transformOrigin: '15px 50px', animationDelay: '0.5s' }}>
          <circle cx="15" cy="50" r="5" fill="#4a044e" stroke="#e879f9" strokeWidth="1" />
          <circle cx="15" cy="50" r="1.5" fill="#f0abfc" />
        </g>

        {/* Store Right */}
        <g className="animate-bounce-hover" style={{ transformOrigin: '85px 50px', animationDelay: '1s' }}>
          <circle cx="85" cy="50" r="5" fill="#4a044e" stroke="#e879f9" strokeWidth="1" />
          <rect x="83" y="48" width="4" height="4" fill="none" stroke="#f0abfc" strokeWidth="0.5" />
        </g>

        {/* Diagonal Store 1 */}
        <circle cx="25" cy="25" r="3" fill="#a21caf" className="animate-pulse-slow" />
        {/* Diagonal Store 2 */}
        <circle cx="75" cy="25" r="3" fill="#a21caf" className="animate-pulse-slow" />
        {/* Diagonal Store 3 */}
        <circle cx="25" cy="75" r="3" fill="#a21caf" className="animate-pulse-slow" />
        {/* Diagonal Store 4 */}
        <circle cx="75" cy="75" r="3" fill="#a21caf" className="animate-pulse-slow" />

        {/* The Core ARC Token */}
        <circle cx="50" cy="50" r="12" fill="url(#fuchsiaGlow)" />
        <circle cx="50" cy="50" r="8" fill="#4a044e" stroke="#f0abfc" strokeWidth="1.5" />
        <polygon points="50,46 54,53 46,53" fill="#ffffff" />
        
        <circle cx="50" cy="50" r="15" fill="none" stroke="#c026d3" strokeWidth="0.5" strokeDasharray="2 4" className="animate-spin-slow" style={{ transformOrigin: '50px 50px' }} />
      </svg>
    </div>
  );
}

export function Slide40ARCValue() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#180808] p-4 rounded-3xl overflow-hidden border-2 border-rose-500/50 shadow-[0_0_40px_rgba(244,63,94,0.4)]">
      {/* Imposing Red/Gold Background */}
      <div className="absolute inset-0 bg-[#000000] opacity-40" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-rose-900/30 to-transparent pointer-events-none" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[225px] sm:h-[225px] select-none">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="100%" x2="0" y2="0%">
            <stop offset="0%" stopColor="#be123c" stopOpacity="0.1" />
            <stop offset="60%" stopColor="#e11d48" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="valueGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="1" />
            <stop offset="60%" stopColor="#e11d48" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#180808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <style>{`
          .animate-line-draw { 
            stroke-dasharray: 200; 
            stroke-dashoffset: 200;
            animation: draw 3s ease-out forwards infinite alternate; 
          }
          .animate-fill-up {
            transform-origin: bottom;
            animation: fillUp 3s ease-out infinite alternate;
          }
          .animate-pulse-intense { animation: pulseIntense 1.5s ease-in-out infinite alternate; }
          .animate-float-up { animation: floatUp 2s linear infinite; }
          
          @keyframes draw { 0% { stroke-dashoffset: 200; } 100% { stroke-dashoffset: 0; } }
          @keyframes fillUp { 0% { transform: scaleY(0.1); opacity: 0; } 100% { transform: scaleY(1); opacity: 1; } }
          @keyframes pulseIntense { 0% { opacity: 0.6; r: 12px; } 100% { opacity: 1; r: 16px; } }
          @keyframes floatUp { 0% { transform: translateY(0) scale(1); opacity: 0.8; } 100% { transform: translateY(-15px) scale(1.5); opacity: 0; } }
        `}</style>

        {/* Ambient Grid */}
        <g stroke="#4c0519" strokeWidth="0.5" opacity="0.6">
          <line x1="10" y1="20" x2="90" y2="20" />
          <line x1="10" y1="40" x2="90" y2="40" />
          <line x1="10" y1="60" x2="90" y2="60" />
          <line x1="10" y1="80" x2="90" y2="80" />
          <line x1="10" y1="100" x2="90" y2="100" />
          <line x1="30" y1="0" x2="30" y2="100" />
          <line x1="50" y1="0" x2="50" y2="100" />
          <line x1="70" y1="0" x2="70" y2="100" />
        </g>

        {/* The Rapid Growth Chart Area */}
        <path d="M5 95 Q25 85 45 65 T85 15 L85 95 Z" fill="url(#chartGrad)" className="animate-fill-up" />
        {/* The Line */}
        <path d="M5 95 Q25 85 45 65 T85 15" fill="none" stroke="#fde047" strokeWidth="2.5" className="animate-line-draw" />

        {/* Data Markers representing weeks */}
        <circle cx="21" cy="80.5" r="2" fill="#fbbf24" stroke="#e11d48" strokeWidth="0.5" />
        <circle cx="45" cy="65" r="2" fill="#fbbf24" stroke="#e11d48" strokeWidth="0.5" />
        <circle cx="65" cy="40.5" r="2" fill="#fbbf24" stroke="#e11d48" strokeWidth="0.5" />

        {/* The Pinnacle Peak Value */}
        <g transform="translate(85, 15)">
          <circle cx="0" cy="0" r="14" fill="url(#valueGlow)" />
          <circle cx="0" cy="0" r="14" fill="none" stroke="#fef08a" strokeWidth="0.5" className="animate-pulse-intense" />
          <circle cx="0" cy="0" r="6" fill="#fde047" />
          <path d="M-2 -2 L2 -2 M-2 2 L2 2 M0 -4 L0 4 M-2 0 L2 0" stroke="#881337" strokeWidth="0.5" />
        </g>

        {/* Value Callout Text Box */}
        <g transform="translate(68, 5)">
          <rect x="-15" y="-4" width="30" height="8" rx="2" fill="#7f1d1d" stroke="#fde047" strokeWidth="0.5" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke="#fef08a" strokeWidth="1" strokeDasharray="3 3" />
        </g>

        {/* Floating up arrows showing continuous growth */}
        <path d="M15 90 L13 93 L17 93 Z" fill="#fb7185" className="animate-float-up" style={{ animationDelay: '0s' }} />
        <path d="M35 70 L33 73 L37 73 Z" fill="#f43f5e" className="animate-float-up" style={{ animationDelay: '0.5s' }} />
        <path d="M55 50 L53 53 L57 53 Z" fill="#fbbf24" className="animate-float-up" style={{ animationDelay: '1s' }} />
      </svg>
    </div>
  );
}

export function Slide41HowItWorks() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#07191d] p-4 rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="5 5" className="animate-spin-slow" style={{transformOrigin: '50% 50%'}} />
        <path d="M50 20 A30 30 0 0 1 80 50" fill="none" stroke="#22d3ee" strokeWidth="2" />
        <path d="M50 80 A30 30 0 0 1 20 50" fill="none" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="50" cy="50" r="10" fill="#0891b2" />
      </svg>
    </div>
  );
}

export function Slide42RoutineShopping() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#171717] p-4 rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="30" y="40" width="40" height="30" rx="2" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
        <path d="M40 40 L40 30 A10 10 0 0 1 60 30 L60 40" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
        <line x1="20" y1="80" x2="80" y2="80" stroke="#f59e0b" strokeWidth="0.5" strokeDasharray="2 2" />
      </svg>
    </div>
  );
}

export function Slide43MineARC() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#1c0e35] p-4 rounded-3xl overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_30px_rgba(217,70,239,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <polygon points="50,20 80,40 80,70 50,90 20,70 20,40" fill="none" stroke="#d946ef" strokeWidth="1.5" />
        <circle cx="50" cy="55" r="12" fill="#c026d3" className="animate-pulse" />
        <polygon points="50,48 55,58 45,58" fill="white" />
      </svg>
    </div>
  );
}

export function Slide44ARCValueOrigin() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0d2720] p-4 rounded-3xl overflow-hidden border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="30" cy="50" r="15" fill="none" stroke="#34d399" strokeWidth="1" />
        <circle cx="70" cy="50" r="15" fill="none" stroke="#34d399" strokeWidth="1" />
        <path d="M45 50 L55 50" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow)" />
      </svg>
    </div>
  );
}

export function Slide45ProfitShift() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#18181b] p-4 rounded-3xl overflow-hidden border-2 border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 70 Q50 20 80 70" fill="none" stroke="#f97316" strokeWidth="1" strokeDasharray="4 2" />
        <path d="M20 70 Q50 90 80 70" fill="none" stroke="#fb923c" strokeWidth="2" />
        <circle cx="50" cy="80" r="5" fill="#ea580c" />
      </svg>
    </div>
  );
}

export function Slide46TransparentVault() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#081729] p-4 rounded-3xl overflow-hidden border-2 border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="25" y="30" width="50" height="40" rx="4" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
        <line x1="25" y1="40" x2="75" y2="40" stroke="#3b82f6" strokeWidth="0.5" />
        <circle cx="50" cy="55" r="8" fill="#2563eb" fillOpacity="0.5" stroke="#60a5fa" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function Slide47WeeklyMint() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#170a1a] p-4 rounded-3xl overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_30px_rgba(217,70,239,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="35" fill="none" stroke="#d946ef" strokeWidth="0.5" />
        <polygon points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45" fill="#c026d3" className="animate-pulse" />
      </svg>
    </div>
  );
}

export function Slide48FairDivision() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0f172a] p-4 rounded-3xl overflow-hidden border-2 border-sky-500/50 shadow-[0_0_30px_rgba(14,165,233,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M50 20 L50 80 M20 50 L80 50" stroke="#0ea5e9" strokeWidth="1" />
        <circle cx="35" cy="35" r="8" fill="#38bdf8" />
        <circle cx="65" cy="35" r="8" fill="#38bdf8" />
        <circle cx="35" cy="65" r="8" fill="#38bdf8" />
        <circle cx="65" cy="65" r="8" fill="#38bdf8" />
      </svg>
    </div>
  );
}

export function Slide49RealWealth() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#25180f] p-4 rounded-3xl overflow-hidden border-2 border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <polygon points="50,15 90,35 90,65 50,85 10,65 10,35" fill="none" stroke="#eab308" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="15" fill="#ca8a04" />
        <path d="M45 45 L55 45 L50 55 Z" fill="#fef08a" />
      </svg>
    </div>
  );
}

export function Slide50NumericalExample() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#081e28] p-4 rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="20" y="40" width="20" height="20" fill="#0891b2" />
        <path d="M45 48 L55 48 M45 52 L55 52" stroke="white" strokeWidth="2" />
        <circle cx="75" cy="50" r="12" fill="#22d3ee" className="animate-pulse" />
      </svg>
    </div>
  );
}
