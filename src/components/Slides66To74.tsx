import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Slide66InviteFriends() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#0d1629] p-4 rounded-3xl overflow-hidden border-2 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="10" fill="#4f46e5" className="animate-pulse" />
        <circle cx="20" cy="50" r="6" fill="#6366f1" />
        <circle cx="80" cy="50" r="6" fill="#6366f1" />
        <path d="M40 50 L26 50 M60 50 L74 50" stroke="#818cf8" strokeWidth="2" strokeDasharray="2 2" className="animate-pulse" />
      </svg>
    </div>
  );
}

export function Slide67ConnectDots() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#150a1a] p-4 rounded-3xl overflow-hidden border-2 border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 20 L80 80 M20 80 L80 20" stroke="#a855f7" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="8" fill="#9333ea" />
        <circle cx="20" cy="20" r="4" fill="#c084fc" />
        <circle cx="80" cy="80" r="4" fill="#c084fc" />
        <circle cx="20" cy="80" r="4" fill="#c084fc" />
        <circle cx="80" cy="20" r="4" fill="#c084fc" />
      </svg>
    </div>
  );
}

export function Slide68SharedMining() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#071319] p-4 rounded-3xl overflow-hidden border-2 border-sky-500/50 shadow-[0_0_30px_rgba(14,165,233,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <polygon points="50,20 80,70 20,70" fill="none" stroke="#0ea5e9" strokeWidth="2" />
        <circle cx="50" cy="30" r="4" fill="#38bdf8" />
        <circle cx="35" cy="60" r="4" fill="#38bdf8" />
        <circle cx="65" cy="60" r="4" fill="#38bdf8" />
        <circle cx="50" cy="50" r="8" fill="#0284c7" className="animate-pulse" />
      </svg>
    </div>
  );
}

export function Slide69ExponentialMint() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#18181b] p-4 rounded-3xl overflow-hidden border-2 border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M10 90 Q40 90 90 10" fill="none" stroke="#22c55e" strokeWidth="3" />
        <circle cx="90" cy="10" r="5" fill="#4ade80" />
        <path d="M10 90 L10 10 M10 90 L90 90" stroke="#166534" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function Slide70FutureValue() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#25180f] p-4 rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#f59e0b" strokeWidth="2" />
        <line x1="50" y1="20" x2="50" y2="40" stroke="#fbbf24" strokeWidth="2" />
        <line x1="50" y1="50" x2="70" y2="60" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="50" cy="50" r="5" fill="#d97706" />
      </svg>
    </div>
  );
}

export function Slide71HoldAndGrow() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#051410] p-4 rounded-3xl overflow-hidden border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="30" y="40" width="40" height="30" rx="4" fill="none" stroke="#10b981" strokeWidth="2" />
        <path d="M40 40 A10 10 0 0 1 60 40" fill="none" stroke="#10b981" strokeWidth="2" />
        <polygon points="50,52 55,58 45,58" fill="#34d399" />
      </svg>
    </div>
  );
}

export function Slide72MarketCap() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0d2720] p-4 rounded-3xl overflow-hidden border-2 border-teal-500/50 shadow-[0_0_30px_rgba(20,184,166,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="40" fill="none" stroke="#14b8a6" strokeWidth="4" />
        <circle cx="50" cy="50" r="25" fill="#0f766e" className="animate-pulse" />
        <path d="M50 10 A40 40 0 0 1 90 50" fill="none" stroke="#5eead4" strokeWidth="4" />
      </svg>
    </div>
  );
}

export function Slide73EcosystemExpansion() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#1e1b4b] p-4 rounded-3xl overflow-hidden border-2 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="10" fill="#6366f1" />
        <circle cx="50" cy="50" r="25" fill="none" stroke="#4f46e5" strokeWidth="1" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="#4338ca" strokeWidth="1" />
        <circle cx="50" cy="25" r="5" fill="#818cf8" />
        <circle cx="75" cy="50" r="5" fill="#818cf8" />
        <circle cx="50" cy="75" r="5" fill="#818cf8" />
        <circle cx="25" cy="50" r="5" fill="#818cf8" />
      </svg>
    </div>
  );
}

export function Slide74GlobalAdoption() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#07191d] p-4 rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="35" fill="none" stroke="#06b6d4" strokeWidth="1" className="animate-spin-slow" style={{transformOrigin: '50% 50%'}} />
        <path d="M15 50 Q50 30 85 50 T15 50" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
        <path d="M30 15 Q50 50 70 85 T30 15" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
        <path d="M70 15 Q50 50 30 85 T70 15" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="5" fill="#0891b2" />
      </svg>
    </div>
  );
}
