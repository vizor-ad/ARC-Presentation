import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Slide53EarlyAdopters() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#130b0b] p-4 rounded-3xl overflow-hidden border-2 border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 80 C 40 80, 60 50, 80 20" fill="none" stroke="#ef4444" strokeWidth="2" />
        <circle cx="40" cy="65" r="5" fill="#f87171" className="animate-pulse" />
        <circle cx="60" cy="35" r="4" fill="#fca5a5" className="animate-pulse" />
      </svg>
    </div>
  );
}

export function Slide54Bitcoin2009() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#1c130d] p-4 rounded-3xl overflow-hidden border-2 border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="5 5" className="animate-spin-slow" style={{transformOrigin: '50% 50%'}} />
        <path d="M45 40 L55 40 L55 45 L50 45 L50 60 L45 60 Z" fill="#fdba74" />
      </svg>
    </div>
  );
}

export function Slide55ARCToday() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#071319] p-4 rounded-3xl overflow-hidden border-2 border-sky-500/50 shadow-[0_0_30px_rgba(14,165,233,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M50 80 L80 50 L50 20 L20 50 Z" fill="none" stroke="#0ea5e9" strokeWidth="2" className="animate-pulse" />
        <polygon points="50,45 55,55 45,55" fill="#7dd3fc" />
      </svg>
    </div>
  );
}

export function Slide56NoCapital() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0f1710] p-4 rounded-3xl overflow-hidden border-2 border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="25" fill="none" stroke="#22c55e" strokeWidth="2" />
        <line x1="32" y1="32" x2="68" y2="68" stroke="#22c55e" strokeWidth="2" />
        <circle cx="50" cy="82" r="4" fill="none" stroke="#86efac" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function Slide57JustRoutine() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#171717] p-4 rounded-3xl overflow-hidden border-2 border-neutral-500/50 shadow-[0_0_30px_rgba(115,115,115,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#737373" strokeWidth="2" strokeDasharray="10 5" className="animate-spin-slow" style={{transformOrigin: '50% 50%'}} />
        <path d="M50 30 L50 50 L65 50" stroke="#a3a3a3" strokeWidth="2" fill="none" />
      </svg>
    </div>
  );
}

export function Slide58BuildCommunity() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#170a1c] p-4 rounded-3xl overflow-hidden border-2 border-fuchsia-500/50 shadow-[0_0_30px_rgba(217,70,239,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="30" r="10" fill="#d946ef" />
        <circle cx="30" cy="70" r="10" fill="#d946ef" />
        <circle cx="70" cy="70" r="10" fill="#d946ef" />
        <line x1="45" y1="38" x2="35" y2="62" stroke="#f0abfc" strokeWidth="1.5" />
        <line x1="55" y1="38" x2="65" y2="62" stroke="#f0abfc" strokeWidth="1.5" />
        <line x1="38" y1="70" x2="62" y2="70" stroke="#f0abfc" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Slide59NetworkEffect() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#0a1829] p-4 rounded-3xl overflow-hidden border-2 border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <circle cx="50" cy="50" r="5" fill="#3b82f6" className="animate-ping" style={{animationDuration: '2s'}} />
        <circle cx="50" cy="50" r="20" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="2 4" className="animate-spin-slow" style={{transformOrigin: '50% 50%'}} />
        <circle cx="50" cy="50" r="40" fill="none" stroke="#93c5fd" strokeWidth="0.5" strokeDasharray="1 6" className="animate-spin-reverse" style={{transformOrigin: '50% 50%'}} />
      </svg>
    </div>
  );
}

export function Slide63StartWithoutLimits() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#111827] p-4 rounded-3xl overflow-hidden border-2 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M10 50 Q30 20 50 50 T90 50" fill="none" stroke="#6366f1" strokeWidth="2" />
        <path d="M10 50 Q30 80 50 50 T90 50" fill="none" stroke="#6366f1" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function Slide64LimitlessGrowth() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#171717] p-4 rounded-3xl overflow-hidden border-2 border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <path d="M20 80 L80 20 L80 40 M80 20 L60 20" fill="none" stroke="#eab308" strokeWidth="3" />
        <circle cx="80" cy="20" r="2" fill="#fef08a" />
      </svg>
    </div>
  );
}

export function Slide65MultiLevel() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#25180f] p-4 rounded-3xl overflow-hidden border-2 border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <rect x="30" y="20" width="40" height="20" rx="2" fill="none" stroke="#f97316" strokeWidth="1" />
        <rect x="20" y="60" width="25" height="20" rx="2" fill="none" stroke="#fb923c" strokeWidth="1" />
        <rect x="55" y="60" width="25" height="20" rx="2" fill="none" stroke="#fb923c" strokeWidth="1" />
        <line x1="50" y1="40" x2="32.5" y2="60" stroke="#f97316" strokeWidth="1" />
        <line x1="50" y1="40" x2="67.5" y2="60" stroke="#f97316" strokeWidth="1" />
      </svg>
    </div>
  );
}
