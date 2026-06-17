import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Slide76VisionOfFuture() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#130b2c] p-4 rounded-3xl overflow-hidden border-2 border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M50 80 L50 20 L80 50 Z" fill="none" stroke="#a855f7" strokeWidth="2" />
        <circle cx="80" cy="50" r="5" fill="#c084fc" className="animate-pulse" />
      </svg>
    </div>
  );
}

export function Slide77DataSovereignty() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#070518] p-4 rounded-3xl overflow-hidden border-2 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="30" y="30" width="40" height="40" rx="4" fill="none" stroke="#6366f1" strokeWidth="2" />
        <circle cx="50" cy="50" r="10" fill="#4f46e5" />
        <path d="M50 40 L50 60 M40 50 L60 50" stroke="#c7d2fe" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function Slide78DeFiIntegration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0d2720] p-4 rounded-3xl overflow-hidden border-2 border-teal-500/50 shadow-[0_0_30px_rgba(20,184,166,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 50 Q50 80 80 50 T50 20 T20 50" fill="none" stroke="#14b8a6" strokeWidth="2" />
        <path d="M50 30 L50 70 M30 50 L70 50" stroke="#5eead4" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Slide79SmartContractsAdvanced() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#170a1a] p-4 rounded-3xl overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_30px_rgba(217,70,239,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="25" y="20" width="50" height="60" fill="none" stroke="#d946ef" strokeWidth="1.5" />
        <line x1="30" y1="30" x2="70" y2="30" stroke="#f0abfc" strokeWidth="1" strokeDasharray="4 2" />
        <line x1="30" y1="40" x2="60" y2="40" stroke="#f0abfc" strokeWidth="1" strokeDasharray="4 2" />
        <line x1="30" y1="50" x2="70" y2="50" stroke="#f0abfc" strokeWidth="1" strokeDasharray="4 2" />
        <line x1="30" y1="60" x2="50" y2="60" stroke="#f0abfc" strokeWidth="1" strokeDasharray="4 2" />
      </svg>
    </div>
  );
}

export function Slide80Web3Economy() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#081e28] p-4 rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <polygon points="50,10 90,80 10,80" fill="none" stroke="#06b6d4" strokeWidth="2" />
        <circle cx="50" cy="55" r="15" fill="#0891b2" opacity="0.5" />
        <path d="M42 55 L46 63 L50 55 L54 63 L58 55" fill="none" stroke="#cffafe" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Slide81DigitalIdentity() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#281008] p-4 rounded-3xl overflow-hidden border-2 border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="40" r="15" fill="none" stroke="#f97316" strokeWidth="2" />
        <path d="M20 90 A30 30 0 0 1 80 90" fill="none" stroke="#f97316" strokeWidth="2" />
        <circle cx="50" cy="40" r="5" fill="#ea580c" />
      </svg>
    </div>
  );
}

export function Slide82MetaverseReady() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#170a1c] p-4 rounded-3xl overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_30px_rgba(217,70,239,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <polygon points="20,40 50,25 80,40 80,70 50,85 20,70" fill="none" stroke="#c026d3" strokeWidth="2" />
        <line x1="20" y1="40" x2="50" y2="55" stroke="#d946ef" strokeWidth="1" />
        <line x1="80" y1="40" x2="50" y2="55" stroke="#d946ef" strokeWidth="1" />
        <line x1="50" y1="85" x2="50" y2="55" stroke="#d946ef" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function Slide83Interoperability() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#07191d] p-4 rounded-3xl overflow-hidden border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="35" cy="50" r="20" fill="none" stroke="#0891b2" strokeWidth="2" />
        <circle cx="65" cy="50" r="20" fill="none" stroke="#0ea5e9" strokeWidth="2" />
        <path d="M48 40 L52 40 L52 60 L48 60 Z" fill="#38bdf8" />
      </svg>
    </div>
  );
}

export function Slide84SustainableFuture() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0f1f14] p-4 rounded-3xl overflow-hidden border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M50 90 L50 40 M50 90 Q30 90 30 60 Q30 40 50 20 Q70 40 70 60 Q70 90 50 90" fill="none" stroke="#10b981" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function Slide85CommunityGovernance() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#171717] p-4 rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#d97706" strokeWidth="2" />
        <circle cx="50" cy="20" r="8" fill="#fbbf24" />
        <circle cx="25" cy="65" r="8" fill="#fbbf24" />
        <circle cx="75" cy="65" r="8" fill="#fbbf24" />
        <circle cx="50" cy="50" r="10" fill="#b45309" />
      </svg>
    </div>
  );
}

export function Slide87JoinMovement() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#180a0a] p-4 rounded-3xl overflow-hidden border-2 border-rose-500/50 shadow-[0_0_30px_rgba(244,63,94,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 50 Q50 10 80 50 T50 90 T20 50" fill="none" stroke="#f43f5e" strokeWidth="2" />
        <circle cx="50" cy="50" r="15" fill="#be123c" className="animate-pulse" />
      </svg>
    </div>
  );
}

export function Slide88SecurityFirst() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#070b19] p-4 rounded-3xl overflow-hidden border-2 border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 30 L50 10 L80 30 L80 60 Q50 90 50 90 Q50 90 20 60 Z" fill="none" stroke="#3b82f6" strokeWidth="2" />
        <circle cx="50" cy="50" r="10" fill="#2563eb" />
      </svg>
    </div>
  );
}

export function Slide89FinalCall() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#1c0e35] p-4 rounded-3xl overflow-hidden border-2 border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="40" fill="none" stroke="#9333ea" strokeWidth="1" strokeDasharray="4 4" className="animate-spin-slow" style={{transformOrigin: '50% 50%'}} />
        <circle cx="50" cy="50" r="20" fill="#a855f7" className="animate-ping" style={{animationDuration: '3s'}} />
        <circle cx="50" cy="50" r="15" fill="#d8b4fe" />
      </svg>
    </div>
  );
}
