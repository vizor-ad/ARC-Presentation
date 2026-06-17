import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Slide 6: Ownership via shopping
export function Slide6Ownership() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      // Reset states
      tl.set('.s6-p1, .s6-g1', { opacity: 0, x: 0 })
        .set('.s6-portal', { scale: 1 })
        .set('.s6-share-cert', { scale: 1 });

      // Travel phase 1: shopping packet from bag (35) to portal (100) -> delta X = 65
      tl.to('.s6-p1', { opacity: 1, duration: 0.1 })
        .to('.s6-p1', { x: 65, duration: 1.2, ease: 'sine.inOut' })
        .to('.s6-p1', { opacity: 0, duration: 0.1 }, '-=0.1')
        
        // Portal absorbs & transforms (pulses)
        .to('.s6-portal', { scale: 1.25, duration: 0.15, yoyo: true, repeat: 1, ease: 'sine.out' }, '-=0.05')
        
        // Travel phase 2: equity packet starts from portal (100) to certificate (165) -> delta X = 65
        .to('.s6-g1', { opacity: 1, duration: 0.1 }, '-=0.1')
        .to('.s6-g1', { x: 65, duration: 1.2, ease: 'sine.inOut' })
        .to('.s6-g1', { opacity: 0, duration: 0.1 }, '-=0.1')

        // Certificate receives it & flashes/grows
        .to('.s6-share-cert', { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'back.out(1.5)' }, '-=0.1')

        // Interval duration
        .to({}, { duration: 0.8 });

      // Continuous subtle ambient glow expansion of the certificate background
      gsap.fromTo('.s6-cert-glow', { opacity: 0.2, scale: 0.9 }, { opacity: 0.6, scale: 1.1, repeat: -1, yoyo: true, duration: 2, ease: 'sine.inOut' });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/90 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 200 100" className="w-[280px] h-[140px] sm:w-[330px] sm:h-[165px] md:w-[390px] md:h-[195px] lg:w-[440px] lg:h-[220px] select-none font-sans">
        <defs>
          <linearGradient id="s6GoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <radialGradient id="s6Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#02050c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Golden glow behind certificate */}
        <circle cx="165" cy="50" r="25" className="s6-cert-glow fill-url(#s6Glow)" />

        {/* Unified connecting pipelines */}
        <line x1="35" y1="50" x2="165" y2="50" className="stroke-slate-800/60 stroke-[1.5]" />
        <line x1="35" y1="50" x2="165" y2="50" className="stroke-cyan-500/10 stroke-[0.5]" />

        {/* 1. SHOPPING BAG (Left - Everyday Purchases) at 35 */}
        <g transform="translate(35, 50)" className="s6-bag-group">
          <path d="M -6,-2 Q -6,-8 0,-8 Q 6,-8 6,-2 Z" className="fill-none stroke-cyan-400 stroke-[1]" />
          <rect x="-8" y="-2" width="16" height="13" rx="2" className="fill-slate-950 stroke-cyan-400 stroke-[1.25]" />
          <circle cx="0" cy="4" r="2" className="fill-cyan-400 animate-pulse" />
          
        </g>

        {/* 2. CONVERSION PORTAL (Center - The magic converter) at 100 */}
        <g transform="translate(100, 50)" className="s6-portal" style={{ transformOrigin: '100px 50px' }}>
          <circle cx="0" cy="0" r="12" className="s6-portal-ring stroke-indigo-500/30 fill-none stroke-[0.75] stroke-dasharray-[3,5]" />
          <circle cx="0" cy="0" r="8" className="stroke-indigo-400/60 fill-[#01030a] stroke-[1.25]" />
          <polygon points="-3,-2 3,-2 0,3" className="fill-cyan-400 scale-[0.8]" />
          
        </g>

        {/* 3. OWNERSHIP SHARE CERTIFICATE (Right - Secure Token/Equity) at 165 */}
        <g className="s6-share-cert" transform="translate(165, 50)" style={{ transformOrigin: '165px 50px' }}>
          <rect x="-12" y="-16" width="24" height="32" rx="3.5" className="fill-[#040d1a] stroke-url(#s6GoldGrad) stroke-[1.5] filter drop-shadow-[0_0_6px_rgba(245,158,11,0.2)]" />
          <line x1="-7" y1="-10" x2="7" y2="-10" className="stroke-amber-400/40 stroke-[1]" />
          <line x1="-7" y1="-6" x2="4" y2="-6" className="stroke-amber-400/30 stroke-[0.5]" />
          <circle cx="0" cy="1" r="2.5" className="fill-url(#s6GoldGrad) stroke-amber-200 stroke-[0.4]" />
          <line x1="-7" y1="8" x2="7" y2="8" className="stroke-emerald-500/40 stroke-[0.5]" strokeDasharray="1,1" />
          
        </g>

        {/* Animated Particles flowing on the line */}
        <circle cx="35" cy="50" r="2.2" className="s6-p1 fill-cyan-400 filter drop-shadow-[0_0_2.5px_#22d3ee]" opacity="0" />
        <circle cx="100" cy="50" r="2.2" className="s6-g1 fill-amber-400 filter drop-shadow-[0_0_3px_#fbbf24]" opacity="0" />
      </svg>
    </div>
  );
}

// Slide 7: Amazon stock hypothesis
export function Slide7AmazonStock() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.monolith-glow', { opacity: 0.8, scale: 1.05, repeat: -1, yoyo: true, duration: 1.8, ease: 'sine.inOut' });
      gsap.fromTo('.grid-node', 
        { opacity: 0.2, scale: 0.8 }, 
        { opacity: 0.9, scale: 1.2, stagger: { amount: 1, grid: [3,3], from: 'center' }, repeat: -1, yoyo: true, duration: 1.2 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/50 p-4 rounded-3xl overflow-hidden border border-slate-800">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        {/* Left Side: Monolith hoarding light */}
        
        <rect x="20" y="40" width="30" height="110" rx="4" className="fill-slate-900 stroke-slate-700 stroke-[1]" />
        <rect x="20" y="40" width="30" height="110" rx="4" className="monolith-glow fill-amber-500/20 filter blur-[8px]" />
        <circle cx="35" cy="95" r="5" className="fill-amber-400 filter" />

        {/* Line separation */}
        <line x1="80" y1="30" x2="80" y2="160" className="stroke-slate-800 stroke-[1] stroke-dasharray-[2,4]" />

        {/* Right Side: Shared light grid */}
        
        <g className="translate-x-[110] translate-y-[55]">
          <circle cx="0" cy="0" r="4" className="grid-node fill-emerald-400" />
          <circle cx="35" cy="0" r="4" className="grid-node fill-emerald-400" />
          <circle cx="70" cy="0" r="4" className="grid-node fill-emerald-400" />
          <circle cx="0" cy="35" r="4" className="grid-node fill-emerald-400" />
          <circle cx="35" cy="35" r="4" className="grid-node fill-emerald-400" />
          <circle cx="70" cy="35" r="4" className="grid-node fill-emerald-400" />
          <circle cx="0" cy="70" r="4" className="grid-node fill-emerald-400" />
          <circle cx="35" cy="70" r="4" className="grid-node fill-emerald-400" />
          <circle cx="70" cy="70" r="4" className="grid-node fill-emerald-400" />
          
          <line x1="0" y1="0" x2="70" y2="0" className="stroke-emerald-500/20 stroke-[0.5]" />
          <line x1="0" y1="35" x2="70" y2="35" className="stroke-emerald-500/20 stroke-[0.5]" />
          <line x1="0" y1="70" x2="70" y2="70" className="stroke-emerald-500/20 stroke-[0.5]" />
          <line x1="0" y1="0" x2="0" y2="70" className="stroke-emerald-500/20 stroke-[0.5]" />
          <line x1="35" y1="0" x2="35" y2="70" className="stroke-emerald-500/20 stroke-[0.5]" />
          <line x1="70" y1="0" x2="70" y2="70" className="stroke-emerald-500/20 stroke-[0.5]" />
        </g>
      </svg>
    </div>
  );
}

// Slide 8: Real, guaranteed
export function Slide8RealGuaranteed() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      tl.fromTo('.arc1', { drawSVG: '0% 0%' }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' })
        .fromTo('.arc2', { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' }, '-=0.8')
        .fromTo('.arc3', { strokeDashoffset: -300 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' }, '-=0.8')
        .to('.lock-glow', { opacity: 1, scale: 1.1, duration: 0.5, ease: 'back.out(2)' })
        .to('.lock-glow', { opacity: 0.4, scale: 1, duration: 0.8 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/50 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <circle cx="100" cy="100" r="50" className="stroke-[#0e1629] fill-none stroke-[8]" />
        
        {/* Three distinct arcs that fit together */}
        <path d="M 100 50 A 50 50 0 0 1 143.3 125" className="arc1 stroke-cyan-500 fill-none stroke-3 stroke-linecap-round" strokeDasharray="140" strokeDashoffset="0" />
        <path d="M 143.3 125 A 50 50 0 0 1 56.7 125" className="arc2 stroke-emerald-500 fill-none stroke-3 stroke-linecap-round" strokeDasharray="140" strokeDashoffset="0" />
        <path d="M 56.7 125 A 50 50 0 0 1 100 50" className="arc3 stroke-indigo-500 fill-none stroke-3 stroke-linecap-round" strokeDasharray="140" strokeDashoffset="0" />
        
        <circle cx="100" cy="100" r="28" className="lock-glow opacity-0 fill-cyan-500/10 filter blur-[4px]" />
        <circle cx="100" cy="100" r="18" className="fill-[#080f21] stroke-emerald-500/40 stroke-2" />
        
        {/* Lock icon central structure */}
        <rect x="91" y="93" width="18" height="14" rx="2" className="fill-emerald-400" />
        <path d="M94 93v-4a6 6 0 0 1 12 0v4" className="stroke-emerald-400 stroke-[2] fill-none" />
      </svg>
    </div>
  );
}

// Slide 11: Bitcoin's surface ("iceberg")
export function Slide11BitcoinSurface() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.iceberry-node', { y: -3, repeat: -1, yoyo: true, duration: 2, ease: 'sine.inOut' });
      gsap.fromTo('.deep-path', { strokeDashoffset: 500 }, { strokeDashoffset: 0, duration: 4, repeat: -1, ease: 'none' });
      gsap.fromTo('.deep-node', { opacity: 0.2 }, { opacity: 0.9, stagger: { amount: 1.5, repeat: -1, yoyo: true }, duration: 0.8 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#010409]/60 p-4 rounded-3xl overflow-hidden border border-indigo-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        {/* Sleek horizon boundary */}
        <line x1="10" y1="70" x2="190" y2="70" className="stroke-slate-700 stroke-[1.5]" />
        <line x1="10" y1="70" x2="190" y2="70" className="stroke-cyan-500/25 stroke-[1.5] filter blur-[2px]" />
        
        {/* Sky / Floating node */}
        <g className="iceberry-node">
          <circle cx="100" cy="45" r="15" className="fill-amber-500/10 filter blur-[5px]" />
          <circle cx="100" cy="45" r="10" className="fill-[#110e08]/90 stroke-amber-500 stroke-2" />
          
        </g>

        {/* Deep neural network nodes */}
        <path d="M100 70 L60 110 L100 150 L140 110 Z M60 110 L140 110 M100 70 L100 150" className="deep-path stroke-indigo-500/30 fill-none stroke-[0.8]" strokeDasharray="300" strokeDashoffset="0" />
        
        <circle cx="100" cy="70" r="2.5" className="deep-node fill-indigo-400" />
        <circle cx="60" cy="110" r="3" className="deep-node fill-cyan-400" />
        <circle cx="140" cy="110" r="3" className="deep-node fill-cyan-400" />
        <circle cx="100" cy="150" r="3.5" className="deep-node fill-emerald-400" />
        <circle cx="100" cy="110" r="2" className="deep-node fill-white" />
        
        
      </svg>
    </div>
  );
}

// Slide 14: Satoshi & 2009
export function Slide14SatoshiGenesis() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Radiating Birth Glow (expansion outwards)
      gsap.fromTo('.gsap-birth-glow',
        { r: 4, opacity: 0.1 },
        { r: 24, opacity: 0.5, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );

      // 2. Bitcoin Core glowing pulse & micro-vibration
      gsap.to('.gsap-bitcoin-core', {
        scale: 1.1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        transformOrigin: '50% 50%'
      });

      // 3. Satoshi Cryptographic Shadow - dissolving layers fluctuation
      gsap.fromTo('.gsap-satoshi-shadow path',
        { strokeDashoffset: 10, opacity: 0.25 },
        { strokeDashoffset: 0, opacity: 0.7, duration: 3, repeat: -1, yoyo: true, stagger: 0.2, ease: 'sine.inOut' }
      );

      // 4. Year 2009 subtle fade in & hover ripple
      gsap.fromTo('.gsap-year-text',
        { opacity: 0.15 },
        { opacity: 0.65, duration: 2, repeat: -1, yoyo: true, ease: 'power1.inOut' }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center p-2 rounded-3xl overflow-hidden select-none">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Glowing linear gradient for Satoshi shadow paths */}
          <linearGradient id="satoshiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#111827" stopOpacity="0" />
          </linearGradient>

          {/* Golden/Orange gradient for the bright Bitcoin core */}
          <radialGradient id="bitcoinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="1" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.1" />
          </radialGradient>

          {/* Soft background glow */}
          <radialGradient id="bgAmbientGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#312e81" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer ambient spectrum glow */}
        <circle cx="50" cy="50" r="45" fill="url(#bgAmbientGlow)" />

        {/* Year 2009 Grid-aligned faint font behind */}
        <g className="gsap-year-text" fill="none" stroke="#4f46e5" strokeWidth="0.25" opacity="0.3" strokeDasharray="1, 1">
          {/* Geometric drawing of '2009' */}
          {/* '2' */}
          <path d="M 28,45 L 36,45 L 36,49 L 28,53 L 36,53" />
          {/* '0' */}
          <path d="M 40,45 L 48,45 L 48,53 L 40,53 Z" />
          {/* '0' */}
          <path d="M 52,45 L 60,45 L 60,53 L 52,53 Z" />
          {/* '9' */}
          <path d="M 64,49 L 72,49 L 72,45 L 64,45 L 64,53 L 72,53" />
        </g>

        {/* Satoshi Cryptographic Shadow / Ghost pattern */}
        <g className="gsap-satoshi-shadow" fill="none" stroke="url(#satoshiGrad)" strokeWidth="0.5" strokeLinecap="round">
          {/* Layered concentric geometric patterns */}
          <path d="M 50,22 Q 22,22 22,50 Q 22,78 50,78 Q 78,78 78,50 Q 78,22 50,22 Z" style={{ strokeDasharray: '3, 6' }} />
          <path d="M 50,28 L 28,50 L 50,72 L 72,50 Z" style={{ strokeDasharray: '4, 4' }} />
          <path d="M 33,33 L 67,67 M 33,67 L 67,33" strokeWidth="0.3" opacity="0.5" />
        </g>

        {/* Radiating birth glow ring expansion */}
        <circle cx="50" cy="50" r="16" fill="none" stroke="#fbbf24" strokeWidth="0.3" className="gsap-birth-glow" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="#f59e0b" strokeWidth="0.15" className="gsap-birth-glow" />

        {/* Bitcoin Core perfectly designed and centered at (50, 50) */}
        <g className="gsap-bitcoin-core">
          {/* Core Golden Circle */}
          <circle cx="50" cy="50" r="9" fill="url(#bitcoinGlow)" stroke="#fef08a" strokeWidth="0.6" style={{ filter: 'drop-shadow(0 0 4px rgba(245, 158, 11, 0.6))' }} />

          {/* Perfect Bitcoin symbol geometry */}
          {/* Horizontal body */}
          <path d="M 46.5,45.5 H 52.5 A 2.2 2.2 0 0 1 52.5,49.9 H 46.5 Z" fill="#ffffff" />
          <path d="M 46.5,49.9 H 53.5 A 2.2 2.2 0 0 1 53.5,54.3 H 46.5 Z" fill="#ffffff" />
          {/* Inner cutout circles for perfect look */}
          <circle cx="50" cy="47.7" r="1" fill="#f59e0b" />
          <circle cx="50" cy="52.1" r="1" fill="#f59e0b" />
          {/* Left vertical anchor */}
          <rect x="46.5" y="44" width="1.8" height="12" rx="0.3" fill="#ffffff" />
          {/* Twin vertical bars on top and bottom */}
          <rect x="48.5" y="42.5" width="1.2" height="2" rx="0.2" fill="#ffffff" />
          <rect x="51.5" y="42.5" width="1.2" height="2" rx="0.2" fill="#ffffff" />
          <rect x="48.5" y="55.5" width="1.2" height="2" rx="0.2" fill="#ffffff" />
          <rect x="51.5" y="55.5" width="1.2" height="2" rx="0.2" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}

// Slide 17: Smart Contracts execution
export function Slide17SmartContractExecution() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Direct automated flows animation
      gsap.to('.gsap-direct-flow', {
        strokeDashoffset: -12,
        duration: 1.6,
        repeat: -1,
        ease: 'none'
      });

      // 2. Logic core breathing/pulse
      gsap.fromTo('.gsap-logic-core', 
        { opacity: 0.7, strokeWidth: 0.8 }, 
        { opacity: 1, strokeWidth: 1.5, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );

      // 3. Middleman bypass alerts and cross flicker
      gsap.fromTo('.gsap-middleman-eliminated',
        { opacity: 0.35 },
        { opacity: 0.85, duration: 2, repeat: -1, yoyo: true, ease: 'power1.inOut' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01030a]/70 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none font-sans">
        <defs>
          <radialGradient id="logicCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#0f172a" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#01030a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient logic glow */}
        <circle cx="50" cy="50" r="40" fill="url(#logicCoreGlow)" />

        {/* --- 1. ELIMINATED MIDDLEMAN BYPASS ROUTE (gsap-middleman-eliminated) --- */}
        <g strokeLinecap="round" fill="none">
          {/* Old bypassed route pathway */}
          <path d="M 15 50 Q 50 16 85 50" stroke="#475569" strokeWidth="0.6" strokeDasharray="2, 3" opacity="0.4" />
          
          {/* Middleman Node */}
          <g className="gsap-middleman-eliminated">
            <circle cx="50" cy="22" r="4" fill="#0b0f19" stroke="#ef4444" strokeWidth="0.8" strokeDasharray="1.5, 1.5" />
            {/* Person Icon in 2D coordinates */}
            <circle cx="50" cy="20" r="1.1" fill="none" stroke="#ef4444" strokeWidth="0.7" />
            <path d="M 47.8 24.2 A 1.8 1.8 0 0 1 52.2 24.2" fill="none" stroke="#ef4444" strokeWidth="0.75" />
            
            {/* Sharp crossed slash line representing elimination */}
            <line x1="46" y1="18" x2="54" y2="26" stroke="#ef4444" strokeWidth="1.1" />
            <line x1="54" y1="18" x2="46" y2="26" stroke="#ef4444" strokeWidth="0.65" opacity="0.6" />
          </g>
        </g>

        {/* --- 2. AUTOMATED DIRECT FLOW PATHS (gsap-direct-flow) --- */}
        <g strokeLinecap="round" fill="none">
          {/* Direct flowing lasers through logic contract core */}
          <line x1="15" y1="50" x2="42" y2="50" className="gsap-direct-flow stroke-cyan-400" strokeWidth="1" strokeDasharray="4, 4" strokeDashoffset="0" />
          <line x1="58" y1="50" x2="85" y2="50" className="gsap-direct-flow stroke-cyan-400" strokeWidth="1" strokeDasharray="4, 4" strokeDashoffset="0" />
          
          {/* Silent static support rails for direct flow */}
          <line x1="15" y1="50" x2="42" y2="50" stroke="#0e7490" strokeWidth="0.5" opacity="0.25" />
          <line x1="58" y1="50" x2="85" y2="50" stroke="#0e7490" strokeWidth="0.5" opacity="0.25" />
        </g>

        {/* --- 3. TERMINATION NODES --- */}
        {/* User Node Left */}
        <g>
          <circle cx="15" cy="50" r="3" fill="#080e1a" stroke="#06b6d4" strokeWidth="0.8" />
          {/* 2D User icon inside node */}
          <circle cx="15" cy="48.8" r="0.7" fill="#22d3ee" />
          <path d="M 13.6 51.5 A 1.2 1.2 0 0 1 16.4 51.5" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
        </g>

        {/* Service Node Right */}
        <g>
          <circle cx="85" cy="50" r="3" fill="#080e1a" stroke="#22d3ee" strokeWidth="0.8" />
          {/* 2D Server rack/destination inside server */}
          <rect x="83.5" y="48.5" width="3" height="3" rx="0.3" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="84.2" y1="49.5" x2="85.8" y2="49.5" stroke="#34d399" strokeWidth="0.45" />
          <line x1="84.2" y1="50.5" x2="85.8" y2="50.5" stroke="#34d399" strokeWidth="0.45" />
        </g>

        {/* --- 4. LOGIC ENGINE CENTRAL CORE (gsap-logic-core) --- */}
        <g>
          {/* Outer concentric hex rings */}
          <polygon points="61,50 55.5,59.5 44.5,59.5 39,50 44.5,40.5 55.5,40.5" fill="none" stroke="#0e7490" strokeWidth="0.45" opacity="0.35" />
          
          {/* The Smart Contract CPU Socket (gsap-logic-core) */}
          <polygon points="58,50 54,57 46,57 42,50 46,43 54,43" className="gsap-logic-core fill-[#041d24] stroke-cyan-400" strokeWidth="1" />
          
          {/* Internal execution gateway logic circuits */}
          <circle cx="50" cy="50" r="2.2" fill="#0891b2" stroke="#22d3ee" strokeWidth="0.6" />
          
          {/* Linear micro logic connectors in pure 2D coords */}
          <line x1="45" y1="50" x2="42" y2="50" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="55" y1="50" x2="58" y2="50" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="47.5" y1="45.6" x2="46" y2="43.1" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="52.5" y1="45.6" x2="54" y2="43.1" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="47.5" y1="54.4" x2="46" y2="56.9" stroke="#22d3ee" strokeWidth="0.5" />
          <line x1="52.5" y1="54.4" x2="54" y2="56.9" stroke="#22d3ee" strokeWidth="0.5" />
        </g>

        {/* Dynamic execution flow indicators (glowing execution steps dots) */}
        <g>
          <circle cx="33" cy="50" r="0.8" fill="#e0f7fa" opacity="0.75" />
          <circle cx="67" cy="50" r="0.8" fill="#e0f7fa" opacity="0.75" />
        </g>

        
      </svg>
    </div>
  );
}

// Slide 18: Code Sovereignty
export function Slide18CodeSovereignty() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // chaotic background particles
      gsap.to('.sovereign-particle', {
        x: 'random(-30, 30)',
        y: 'random(-50, 50)',
        opacity: 'random(0.1, 0.4)',
        repeat: -1,
        yoyo: true,
        duration: 3,
        stagger: 0.1,
        ease: 'power1.inOut'
      });
      // monolith remains steady and glows slightly
      gsap.to('.steady-glow', { opacity: 0.6, repeat: -1, yoyo: true, duration: 1.5, ease: 'sine.inOut' });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01040a]/60 p-4 rounded-3xl overflow-hidden border border-teal-500/15">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Chaotic background moving stars */}
        <g className="opacity-20">
          <circle cx="30" cy="50" r="1.5" className="sovereign-particle fill-cyan-400" />
          <circle cx="160" cy="40" r="2" className="sovereign-particle fill-indigo-400" />
          <circle cx="45" cy="140" r="1" className="sovereign-particle fill-white" />
          <circle cx="170" cy="150" r="2.5" className="sovereign-particle fill-cyan-400" />
          <circle cx="150" cy="80" r="1.5" className="sovereign-particle fill-white" />
        </g>

        {/* The Platinum Unyielding Monolith */}
        <g className="translate-x-[75] translate-y-[35]">
          {/* Main solid prism */}
          <rect x="10" y="10" width="30" height="110" rx="2" className="fill-[#080d1a] stroke-cyan-400 stroke-2" />
          
          {/* Platinum core beam */}
          <rect x="14" y="20" width="22" height="90" rx="1" className="fill-none stroke-teal-400 stroke-[0.8]" strokeDasharray="3,3" />
          
          {/* Unyielding glow filter */}
          <rect x="10" y="10" width="30" height="110" rx="2" className="steady-glow fill-cyan-400/10 filter blur-[6px] pointer-events-none" />
        </g>
        
        
      </svg>
    </div>
  );
}

// Slide 20: Simulating asset transfer
export function Slide20AssetTransfer() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo('.transfer-bullet', 
        { cx: 45, cy: 100, r: 0, opacity: 0 }, 
        { r: 4, opacity: 1, duration: 0.2 }
      )
      .to('.transfer-bullet', { cx: 155, cy: 100, duration: 0.7, ease: 'power2.inOut' })
      .to('.transfer-bullet', { r: 8, opacity: 0, duration: 0.3 })
      .fromTo('.target-pulse', { r: 12, opacity: 0.8 }, { r: 24, opacity: 0, duration: 0.6, ease: 'sine.out' }, '-=0.3');
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/50 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        {/* Source and Destination nodes */}
        <circle cx="45" cy="100" r="10" className="fill-none stroke-blue-500 stroke-2" />
        <circle cx="45" cy="100" r="5" className="fill-blue-400" />

        <circle cx="155" cy="100" r="10" className="fill-none stroke-emerald-500 stroke-2" />
        <circle cx="155" cy="100" r="5" className="fill-emerald-400" />
        <circle cx="155" cy="100" r="12" className="target-pulse fill-none stroke-emerald-400 stroke-[1.5]" />

        {/* Straight trajectory path */}
        <line x1="55" y1="100" x2="145" y2="100" className="stroke-slate-800 stroke-[1.5] stroke-dasharray-[2,4]" />
        <line x1="55" y1="100" x2="145" y2="100" className="stroke-cyan-500/20 stroke-[1]" />
        
        {/* High speed light bullet */}
        <circle cx="45" cy="100" r="4" className="transfer-bullet fill-white filter" style={{ filter: 'drop-shadow(0 0 5px #06b6d4)' }} />
      </svg>
    </div>
  );
}

// Slide 21: Direct wallet deposit
export function Slide21WalletDeposit() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo('.drip', 
        { cy: 30, opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 0.2, stagger: 0.2 }
      )
      .to('.drip', { cy: 115, ease: 'power2.in', duration: 0.6, stagger: 0.2 }, '-=0.2')
      .to('.drip', { opacity: 0, scale: 0, duration: 0.15, stagger: 0.2 }, '-=0.6')
      .to('.receptacle', { scaleY: 0.9, scaleX: 1.05, duration: 0.15, yoyo: true, repeat: 1 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Safe Digital Receptacle Wallet */}
        <path d="M 60 120 L 70 145 L 130 145 L 140 120" className="receptacle stroke-emerald-400 fill-emerald-500/12 stroke-3 stroke-linejoin-round origin-bottom" style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }} />
        <ellipse cx="100" cy="120" rx="40" ry="8" className="stroke-emerald-400 fill-[#0c1c20] stroke-2" />

        {/* Digital liquid drops cascading down */}
        <circle cx="100" cy="30" r="3.5" className="drip fill-cyan-400" />
        <circle cx="92" cy="45" r="2.5" className="drip fill-emerald-400" />
        <circle cx="108" cy="55" r="3" className="drip fill-indigo-400" />
      </svg>
    </div>
  );
}

// Slide 22: New startups
export function Slide22NewStartups() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.startup-ring', { scale: 0.2, opacity: 0 }, { scale: 1.4, opacity: 0.4, repeat: -1, duration: 2.2, ease: 'sine.out' });
      gsap.fromTo('.baby-node', 
        { scale: 0, opacity: 0 }, 
        { scale: 1, opacity: 0.9, stagger: { amount: 1.2 }, repeat: -1, yoyo: true, duration: 1.5, ease: 'back.out(2.5)' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01040c]/50 p-4 rounded-3xl overflow-hidden border border-indigo-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        {/* Central stabilizing grid */}
        <circle cx="100" cy="100" r="45" className="stroke-[#091529] fill-none stroke-1" />
        <circle cx="100" cy="100" r="10" className="fill-indigo-600/20 stroke-indigo-400 stroke-2" />
        <circle cx="100" cy="100" r="45" className="startup-ring stroke-indigo-400/25 fill-none stroke-[1]" />

        {/* Emerging constellation nodes */}
        <g>
          <circle cx="55" cy="100" r="4" className="baby-node fill-cyan-400" />
          <circle cx="145" cy="100" r="4" className="baby-node fill-cyan-400" />
          <circle cx="100" cy="55" r="4" className="baby-node fill-emerald-400" />
          <circle cx="100" cy="145" r="4" className="baby-node fill-emerald-400" />
          
          <circle cx="68" cy="68" r="3" className="baby-node fill-indigo-400" />
          <circle cx="132" cy="68" r="3" className="baby-node fill-indigo-400" />
          <circle cx="68" cy="132" r="3" className="baby-node fill-indigo-400" />
          <circle cx="132" cy="132" r="3" className="baby-node fill-indigo-400" />
        </g>
      </svg>
    </div>
  );
}

// Slide 23: Ways to get crypto
export function Slide23WaysToGet() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo('.way-line', { strokeDashoffset: 150 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.3, ease: 'power2.out' })
        .fromTo('.way-dot', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.3, ease: 'back.out(2)' }, '-=0.7');
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01040a]/60 p-4 rounded-3xl overflow-hidden border border-slate-800">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Central main state */}
        <circle cx="45" cy="100" r="12" className="fill-indigo-500/20 stroke-indigo-400 stroke-2" />
        <circle cx="45" cy="100" r="5" className="fill-white" />

        {/* Dynamic Branching paths */}
        <path d="M 57 100 Q 100 60 145 60" className="way-line stroke-rose-400 fill-none stroke-2" strokeDasharray="150" strokeDashoffset="150" />
        <path d="M 57 100 L 145 100" className="way-line stroke-cyan-400 fill-none stroke-2" strokeDasharray="150" strokeDashoffset="150" />
        <path d="M 57 100 Q 100 140 145 140" className="way-line stroke-emerald-400 fill-none stroke-2" strokeDasharray="150" strokeDashoffset="150" />

        {/* Sequential endpoints */}
        <g>
          <circle cx="145" cy="60" r="8" className="way-dot fill-rose-500/20 stroke-rose-400 stroke-1" />
          <circle cx="145" cy="60" r="3" className="way-dot fill-rose-400" />
          

          <circle cx="145" cy="100" r="8" className="way-dot fill-cyan-500/20 stroke-cyan-400 stroke-1" />
          <circle cx="145" cy="100" r="3" className="way-dot fill-cyan-400" />
          

          <circle cx="145" cy="140" r="8" className="way-dot fill-emerald-500/20 stroke-emerald-400 stroke-1" />
          <circle cx="145" cy="140" r="3" className="way-dot fill-emerald-400" />
          
        </g>
      </svg>
    </div>
  );
}

// Slide 24: Direct purchase barrier
export function Slide24PurchaseBarrier() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo('.barrier-laser', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.in' })
        .to('.impact-pulse', { r: 25, opacity: 1, duration: 0.1 })
        .to('.impact-pulse', { r: 50, opacity: 0, duration: 0.5, ease: 'power2.out' })
        .to('.grid-shake', { x: -4, duration: 0.05, repeat: 7, yoyo: true })
        .to('.barrier-laser', { opacity: 0, duration: 0.3 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#050101]/50 p-4 rounded-3xl overflow-hidden border border-red-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Right side: Strong defensive dense grid mesh */}
        <g className="grid-shake translate-x-[110] translate-y-[30]">
          <rect x="0" y="0" width="60" height="140" rx="3" className="fill-[#140606] stroke-red-500/35 stroke-[1.5]" />
          <path d="M10 0 L10 140 M20 0 L20 140 M30 0 L30 140 M40 0 L40 140 M50 0 L50 140" className="stroke-red-900/60 stroke-[1]" />
          <path d="M0 20 L60 20 M0 40 L60 40 M0 60 L60 60 M0 80 L60 80 M0 100 L60 100 M0 120 L60 120" className="stroke-red-900/60 stroke-[1]" />
          
          <circle cx="0" cy="70" r="1.5" className="fill-red-400" />
        </g>

        {/* High Cost friction beam attempting penetration */}
        <line x1="15" y1="100" x2="110" y2="100" className="barrier-laser stroke-red-500 stroke-[4.5] origin-left" strokeLinecap="round" />
        <line x1="15" y1="100" x2="110" y2="100" className="barrier-laser stroke-white stroke-[1.5] origin-left" strokeLinecap="round" />
        
        <circle cx="110" cy="100" r="12" className="impact-pulse fill-none stroke-red-500 stroke-2 opacity-0" />
        
        
      </svg>
    </div>
  );
}

// Slide 25: Traditional mining
export function Slide25TraditionalMining() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.thermal-core', { 
        fill: '#f97316', 
        scale: 1.15,
        opacity: 1, 
        repeat: -1, 
        yoyo: true, 
        stagger: { amount: 0.5, grid: [3,3] }, 
        duration: 0.4, 
        ease: 'power1.inOut' 
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#070201]/60 p-4 rounded-3xl overflow-hidden border border-orange-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        {/* Rapidly pulsing industrial thermal network */}
        <g className="translate-x-[45] translate-y-[45]">
          <line x1="0" y1="0" x2="110" y2="110" className="stroke-orange-500/10 stroke-[2]" />
          <line x1="110" y1="0" x2="0" y2="110" className="stroke-orange-500/10 stroke-[2]" />
          <rect x="0" y="0" width="110" height="110" className="stroke-orange-500/20 fill-none stroke-2" />
          
          <circle cx="0" cy="0" r="8" className="thermal-core fill-red-600 opacity-60" />
          <circle cx="55" cy="0" r="8" className="thermal-core fill-red-600 opacity-60" />
          <circle cx="110" cy="0" r="8" className="thermal-core fill-red-600 opacity-60" />
          
          <circle cx="0" cy="55" r="8" className="thermal-core fill-red-600 opacity-60" />
          <circle cx="55" cy="55" r="8" className="thermal-core fill-red-600 opacity-60" />
          <circle cx="110" cy="55" r="8" className="thermal-core fill-red-600 opacity-60" />

          <circle cx="0" cy="110" r="8" className="thermal-core fill-red-600 opacity-60" />
          <circle cx="55" cy="110" r="8" className="thermal-core fill-red-600 opacity-60" />
          <circle cx="110" cy="110" r="8" className="thermal-core fill-red-600 opacity-60" />
        </g>
        
      </svg>
    </div>
  );
}

// Slide 28: End of mining era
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
          <radialGradient id="sunsetGlowNew" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.08" />
            <stop offset="60%" stopColor="#334155" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#020202" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="45" fill="url(#sunsetGlowNew)" />
        <line x1="10" y1="62" x2="90" y2="62" stroke="#1e293b" strokeWidth="0.6" strokeDasharray="2, 4" />

        {/* --- LEFT CLUSTER: Traditional ASIC Hardware Mining --- */}
        <g className="gsap-old-mining-cluster">
          <rect x="18" y="38" width="22" height="22" rx="1.5" fill="#090f17" stroke="#334155" strokeWidth="0.8" />
          <rect x="20.5" y="41" width="17" height="2.5" rx="0.3" fill="#1b2430" />
          <rect x="20.5" y="45.5" width="17" height="2.5" rx="0.3" fill="#1b2430" />
          <rect x="20.5" y="50" width="17" height="2.5" rx="0.3" fill="#1b2430" />
          <rect x="20.5" y="54.5" width="17" height="2.5" rx="0.3" fill="#1b2430" />

          <circle cx="22" cy="42.2" r="0.4" fill="#ef4444" opacity="0.3" />
          <circle cx="22" cy="46.7" r="0.4" fill="#64748b" opacity="0.25" />
          <circle cx="22" cy="51.2" r="0.4" fill="#64748b" opacity="0.25" />
          <circle cx="22" cy="55.7" r="0.4" fill="#ef4444" opacity="0.3" />

          <line x1="25" y1="42.2" x2="35" y2="42.2" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
          <line x1="25" y1="46.7" x2="35" y2="46.7" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
          <line x1="25" y1="51.2" x2="35" y2="51.2" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
          <line x1="25" y1="55.7" x2="35" y2="55.7" stroke="#475569" strokeWidth="0.35" strokeDasharray="1 1" />
        </g>

        {/* --- RIGHT CLUSTER: Traditional Centralized Mining Clubs --- */}
        <g className="gsap-old-mining-cluster">
          <rect x="60" y="38" width="22" height="22" rx="1.5" fill="#090f17" stroke="#334155" strokeWidth="0.8" />
          <circle cx="71" cy="49" r="7" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="1, 2" />
          <circle cx="71" cy="49" r="4.5" fill="none" stroke="#1e293b" strokeWidth="0.5" />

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

        {/* --- CENTRAL METHOD: The Power Off Symbolic Termination --- */}
        <g className="gsap-power-off-symbol">
          <circle cx="50" cy="50" r="8.5" fill="#180509" stroke="#991b1b" strokeWidth="0.8" />
          <path d="M 46.8,46.8 A 4.5 4.5 0 1 0 53.2,46.8" fill="none" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />
          <line x1="50" y1="42.5" x2="50" y2="48" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* --- DECAYING ATMOSPHERE: Particles --- */}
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

        
      </svg>
    </div>
  );
}

// Slide 30: Mining without hardware
export function Slide30MiningWithoutHardware() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Central pool glow pulse
      gsap.fromTo('.gsap-central-fair-pool .core-glow',
        { r: 4, opacity: 0.3 },
        { r: 12, opacity: 0.8, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );

      // 2. Core inner orbit ring speed flows
      gsap.to('.gsap-central-fair-pool .orbit-ring-1', {
        strokeDashoffset: -20,
        repeat: -1,
        duration: 4,
        ease: 'none'
      });
      gsap.to('.gsap-central-fair-pool .orbit-ring-2', {
        strokeDashoffset: 30,
        repeat: -1,
        duration: 6,
        ease: 'none'
      });

      // 3. Flow lines animation
      gsap.to('.gsap-natural-flow', {
        strokeDashoffset: -12,
        duration: 1.5,
        repeat: -1,
        ease: 'none'
      });

      // 4. Device pulses activity blinkers
      gsap.fromTo('.gsap-daily-activity-nodes .device-pulse',
        { opacity: 0.1 },
        { opacity: 0.9, duration: 0.8, repeat: -1, yoyo: true, stagger: 0.3, ease: 'power1.inOut' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01050c]/65 p-4 rounded-3xl overflow-hidden border border-cyan-500/10">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          <radialGradient id="poolGlowPrimary" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#10b981" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#01050c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient background glow for fair mining pool */}
        <circle cx="50" cy="50" r="42" fill="url(#poolGlowPrimary)" />

        {/* --- 1. THE FLOWS (gsap-natural-flow) --- */}
        <g strokeWidth="0.85" strokeLinecap="round" fill="none">
          {/* Top-Left node (Phone) to Center */}
          <path d="M 27,29 Q 34,42 45,46" className="gsap-natural-flow stroke-cyan-400" strokeDasharray="4, 4" strokeDashoffset="0" />
          {/* Top-Right node (Laptop) to Center */}
          <path d="M 73,29 Q 66,42 55,46" className="gsap-natural-flow stroke-emerald-400" strokeDasharray="4, 4" strokeDashoffset="0" />
          {/* Bottom-Left node (Card/Activity) to Center */}
          <path d="M 25,71 Q 34,60 45,54" className="gsap-natural-flow stroke-cyan-400" strokeDasharray="4, 4" strokeDashoffset="0" />
          {/* Bottom-Right node (Fitness/Body stats) to Center */}
          <path d="M 75,71 Q 66,60 55,54" className="gsap-natural-flow stroke-emerald-400" strokeDasharray="4, 4" strokeDashoffset="0" />
        </g>

        {/* --- 2. THE CENTRAL FAIR POOL (gsap-central-fair-pool) --- */}
        <g className="gsap-central-fair-pool">
          {/* Pulse target glow */}
          <circle cx="50" cy="50" r="8" className="core-glow fill-cyan-400/20" />
          
          {/* Active processing hub */}
          <circle cx="50" cy="50" r="5" fill="#082f49" stroke="#06b6d4" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="2.2" fill="#e0f2fe" />

          {/* Concentric harmony rings */}
          <circle cx="50" cy="50" r="9" className="orbit-ring-1 fill-none stroke-emerald-400" strokeWidth="0.4" strokeDasharray="3, 3" strokeDashoffset="0" />
          <circle cx="50" cy="50" r="13" className="orbit-ring-2 fill-none stroke-cyan-400" strokeWidth="0.35" strokeDasharray="5, 5" strokeDashoffset="0" />
        </g>

        {/* --- 3. DAILY ACTIVITY NODES (gsap-daily-activity-nodes) --- */}
        <g className="gsap-daily-activity-nodes">
          {/* TOP LEFT: Stylized Handheld Phone */}
          <g>
            {/* Phone cover */}
            <rect x="18" y="18" width="9" height="15" rx="1.2" fill="#09131d" stroke="#0ea5e9" strokeWidth="0.8" />
            {/* Mobile display screen */}
            <rect x="19.5" y="20.5" width="6" height="10" rx="0.5" fill="#0c2540" />
            {/* Tiny notch/hardware */}
            <circle cx="22.5" cy="19.5" r="0.35" fill="#38bdf8" />
            {/* Heartbeat/Active pulse dot */}
            <circle cx="22.5" cy="25.5" r="1" className="device-pulse fill-cyan-400" />
          </g>

          {/* TOP RIGHT: Friendly Smart Laptop */}
          <g>
            {/* Screen */}
            <rect x="71" y="20" width="14" height="9" rx="0.8" fill="#022c22" stroke="#10b981" strokeWidth="0.8" />
            {/* Keyboard base */}
            <polygon points="68,29 88,29 90,32 66,32" fill="#064e3b" stroke="#10b981" strokeWidth="0.7" />
            {/* Active shine inside screen */}
            <line x1="72.5" y1="21.5" x2="83.5" y2="21.5" stroke="#34d399" strokeWidth="0.4" opacity="0.6" />
            {/* Soft pulsing spark */}
            <circle cx="78" cy="24.5" r="1" className="device-pulse fill-emerald-400" />
          </g>

          {/* BOTTOM LEFT: Stylized Card/Payment transaction */}
          <g>
            {/* Card frame */}
            <rect x="16" y="67" width="12" height="8" rx="0.8" fill="#0f172a" stroke="#22d3ee" strokeWidth="0.75" />
            {/* Card chip */}
            <rect x="18.5" y="71" width="2.2" height="1.8" rx="0.2" fill="#eab308" />
            {/* Brand logo minimal circle duo */}
            <circle cx="24.5" cy="71" r="1.1" fill="#ef4444" opacity="0.85" />
            <circle cx="25.5" cy="71" r="1.1" fill="#f97316" opacity="0.85" />
            {/* Soft pulse indicator */}
            <circle cx="21" cy="69" r="0.6" className="device-pulse fill-cyan-400" />
          </g>

          {/* BOTTOM RIGHT: High Precision Human Health / Core IoT Activity */}
          <g>
            {/* Watch circle shell */}
            <circle cx="80" cy="71" r="5" fill="#1e1b4b" stroke="#6366f1" strokeWidth="0.8" />
            {/* Running activity/heartwave */}
            <path d="M 77.5,71 L 79,71 L 79.5,69 L 80.5,73 L 81,71 L 82.5,71" fill="none" stroke="#fed7aa" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Device active blinker */}
            <circle cx="80" cy="71" r="0.6" className="device-pulse fill-emerald-400" />
          </g>
        </g>

        {/* Persian bottom annotation */}
        
      </svg>
    </div>
  );
}

// Slide 40: Value accumulation over time
export function Slide40ValueAccumulation() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo('.accum-seed', { scale: 0.5, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 1 })
        .fromTo('.concentric-r1', { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 0.45, duration: 0.8 }, '-=0.5')
        .fromTo('.concentric-r2', { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 0.3, duration: 0.8 }, '-=0.5')
        .fromTo('.concentric-r3', { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 0.15, duration: 0.8 }, '-=0.5')
        .to('.mandala', { rotation: 90, duration: 2, ease: 'sine.inOut' })
        .to('.accum-seed, .concentric-r1, .concentric-r2, .concentric-r3', { opacity: 0, duration: 0.5, delay: 1.5 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#01040a]/60 p-4 rounded-3xl overflow-hidden border border-emerald-500/10">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        <g className="mandala origin-center" style={{ transformOrigin: 'center' }}>
          {/* Exponential growth rings - Cosmic Mandala */}
          <circle cx="100" cy="100" r="70" className="concentric-r3 stroke-indigo-500/20 fill-none stroke-[0.8] stroke-dasharray-[2,8] origin-center" />
          <circle cx="100" cy="100" r="50" className="concentric-r2 stroke-cyan-500/30 fill-none stroke-[1] stroke-dasharray-[6,6] origin-center" />
          <circle cx="100" cy="100" r="30" className="concentric-r1 stroke-emerald-500/40 fill-none stroke-[1.5] stroke-dasharray-[10,4] origin-center" />
          
          <circle cx="100" cy="100" r="10" className="accum-seed fill-emerald-400 filter" style={{ filter: 'drop-shadow(0 0 6px #10b981)' }} />
        </g>
        
        
      </svg>
    </div>
  );
}

// Slide 41: Bitcoin history parallel
export function Slide41BitcoinParallel() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo('.btc-curve', { strokeDashoffset: 250 }, { strokeDashoffset: 0, duration: 1.8, ease: 'sine.inOut' })
        .fromTo('.arc-curve', { strokeDashoffset: 250 }, { strokeDashoffset: 190, duration: 1.2, ease: 'sine.out' })
        .to('.glow-tip', { opacity: 0.9, repeat: -1, yoyo: true, duration: 0.5 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050d]/60 p-4 rounded-3xl overflow-hidden border border-slate-800">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Track Grid Lines */}
        <line x1="20" y1="160" x2="180" y2="160" className="stroke-slate-850 stroke-[0.75]" />
        
        {/* BTC Curve (Completed trajectory) */}
        <path d="M 20 160 Q 80 150 140 40" className="btc-curve stroke-amber-500 fill-none stroke-2" strokeDasharray="250" strokeDashoffset="0" />
        <circle cx="140" cy="40" r="3" className="fill-amber-400" />
        

        {/* ARC Curve (Projection/Comparison) */}
        <path d="M 40 160 Q 100 150 160 40" className="arc-curve stroke-emerald-500 fill-none stroke-3" strokeDasharray="250" strokeDashoffset="0" />
        {/* Projection target point */}
        <circle cx="85" cy="148" r="4.5" className="glow-tip fill-emerald-400 cursor-pointer" />
        <path d="M 85 148 Q 120 120 160 40" className="stroke-emerald-400/20 stroke-[1.5] fill-none stroke-dasharray-[2,4]" />
        <circle cx="160" cy="40" r="3" className="fill-emerald-500/40" />
        
      </svg>
    </div>
  );
}
