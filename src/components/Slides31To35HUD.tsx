import React, { useRef } from 'react';

// Slide 31: Proof of Stake
export function Slide31ProofOfStake({ id = 31 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070512] p-4 rounded-3xl overflow-hidden border border-purple-500/25 shadow-[0_0_35px_rgba(168,85,247,0.18)] animate-fade-in">
      <div className="absolute top-4 right-4 text-purple-400 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20 font-bold">
        Consensus Engine // Slide 31
      </div>

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-reward-pulse { animation: breath-rays 3.5s ease-in-out infinite alternate; }
              .gsap-eth-glow { animation: eth-bright 2.5s ease-in-out infinite alternate; transform-origin: 0px 0px; }
              .gsap-spin-validator { animation: spin-clockwise 18s linear infinite; transform-origin: 50px 50px; }
              .gsap-spin-grid { animation: spin-counter 30s linear infinite; transform-origin: 50px 50px; }
              
              @keyframes breath-rays { 0% { filter: drop-shadow(0 0 2px #d8b4fe); opacity: 0.3; } 100% { filter: drop-shadow(0 0 10px #e879f9); opacity: 0.85; } }
              @keyframes eth-bright { 0% { filter: drop-shadow(0 0 4px #3b82f6); transform: scale(0.97); } 100% { filter: drop-shadow(0 0 14px #60a5fa); transform: scale(1.03); } }
              @keyframes spin-clockwise { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes spin-counter { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
            `}
          </style>
          
          <filter id="neon31-glow">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="eth-top-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="eth-bot-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* 1. Underlying Starfield Grid (Symmetrical Blueprint) */}
        <g stroke="#6b21a8" strokeWidth="0.4" strokeDasharray="1 5" opacity="0.4">
          <circle cx="50" cy="50" r="45" fill="none" />
          <circle cx="50" cy="50" r="30" fill="none" />
          <line x1="5" y1="50" x2="95" y2="50" />
          <line x1="50" y1="5" x2="50" y2="95" />
        </g>

        {/* 2. Rotating Space Tech Gauge */}
        <g className="gsap-spin-grid" stroke="#a855f7" strokeWidth="0.6" fill="none" opacity="0.35">
          <circle cx="50" cy="50" r="36" strokeDasharray="6 12 24 12" />
          <circle cx="50" cy="50" r="33" strokeDasharray="2 3" opacity="0.7" />
        </g>

        {/* 3. Glowing Stake Power Lines (Beams fueling the validator) */}
        <g stroke="#e879f9" strokeWidth="0.8" fill="none" className="gsap-reward-pulse" strokeDasharray="2 2" opacity="0.6">
          <line x1="50" y1="50" x2="16" y2="30" />
          <line x1="50" y1="50" x2="84" y2="30" />
          <line x1="50" y1="50" x2="84" y2="70" />
          <line x1="50" y1="50" x2="16" y2="70" />
          <line x1="50" y1="50" x2="50" y2="86" />
          <line x1="50" y1="50" x2="50" y2="14" />
        </g>

        {/* 4. Concentric Rotating Validator Orbs */}
        <g className="gsap-spin-validator" filter="url(#neon31-glow)">
          {/* Symmetrical active master staker validation nodes */}
          <g transform="translate(50, 14)">
            <circle cx="0" cy="0" r="3" fill="#070512" stroke="#e879f9" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="1" fill="#22d3ee" />
          </g>
          <g transform="translate(84, 30)">
            <circle cx="0" cy="0" r="2.5" fill="#070512" stroke="#a855f7" strokeWidth="1" />
            <circle cx="0" cy="0" r="0.8" fill="#e879f9" />
          </g>
          <g transform="translate(84, 70)">
            <circle cx="0" cy="0" r="2.5" fill="#070512" stroke="#a855f7" strokeWidth="1" />
            <circle cx="0" cy="0" r="0.8" fill="#e879f9" />
          </g>
          <g transform="translate(50, 86)">
            <circle cx="0" cy="0" r="3" fill="#070512" stroke="#e879f9" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="1" fill="#22d3ee" />
          </g>
          <g transform="translate(16, 70)">
            <circle cx="0" cy="0" r="2.5" fill="#070512" stroke="#a855f7" strokeWidth="1" />
            <circle cx="0" cy="0" r="0.8" fill="#e879f9" />
          </g>
          <g transform="translate(16, 30)">
            <circle cx="0" cy="0" r="2.5" fill="#070512" stroke="#a855f7" strokeWidth="1" />
            <circle cx="0" cy="0" r="0.8" fill="#e879f9" />
          </g>
        </g>

        {/* 5. Central Secure Staking Chamber Core */}
        <g filter="url(#neon31-glow)">
          {/* Hexagonal energy containment shield */}
          <polygon points="50,30 67,40 67,60 50,70 33,60 33,40" fill="#0a071a" fillOpacity="0.85" stroke="#c084fc" strokeWidth="1.2" />
          <polygon points="50,32 65,41 65,59 50,68 35,59 35,41" fill="none" stroke="#22d3ee" strokeWidth="0.6" strokeDasharray="1 2" opacity="0.6" />
        </g>

        {/* 6. Center: Floating Holographic 3D Ethereum Diamond */}
        <g transform="translate(50, 50)">
          <g className="gsap-eth-glow" filter="url(#neon31-glow)" style={{ transformOrigin: '0px 0px' }}>
            {/* Top segment coordinates */}
            <polygon points="0,-16 9,-4 0,0" fill="url(#eth-top-grad)" stroke="#22d3ee" strokeWidth="0.9" />
            <polygon points="0,-16 -9,-4 0,0" fill="url(#eth-top-grad)" stroke="#60a5fa" strokeWidth="0.9" />
            
            {/* Bottom segment coordinates */}
            <polygon points="9,-2 0,13 0,-2" fill="url(#eth-bot-grad)" stroke="#3b82f6" strokeWidth="0.9" />
            <polygon points="-9,-2 0,13 0,-2" fill="url(#eth-bot-grad)" stroke="#6366f1" strokeWidth="0.9" />
            
            {/* Symmetric high contrast center dividing line */}
            <line x1="0" y1="-16" x2="0" y2="13" stroke="#fff" strokeWidth="0.6" opacity="0.5" />
          </g>
        </g>

        {/* 7. Golden Security Lock Brackets (Securing/locking the staked coins) */}
        <g stroke="#f59e0b" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.95">
          {/* Symmetrical bracket locks at corners */}
          {/* Top-Left side lock */}
          <path d="M 31,34 L 28,34 L 28,39" />
          <rect x="25" y="30" width="4" height="4" rx="0.8" fill="#f59e0b" stroke="none" />
          
          {/* Top-Right side lock */}
          <path d="M 69,34 L 72,34 L 72,39" />
          <rect x="71" y="30" width="4" height="4" rx="0.8" fill="#f59e0b" stroke="none" />

          {/* Bottom-Left side lock */}
          <path d="M 31,66 L 28,66 L 28,61" />
          <rect x="25" y="66" width="4" height="4" rx="0.8" fill="#f59e0b" stroke="none" />

          {/* Bottom-Right side lock */}
          <path d="M 69,66 L 72,66 L 72,61" />
          <rect x="71" y="66" width="4" height="4" rx="0.8" fill="#f59e0b" stroke="none" />
        </g>

        {/* Micro Telemetry Details */}
        <text x="50" y="78" fill="#a855f7" fontSize="3" fontWeight="bold" textAnchor="middle" fontFamily="monospace" opacity="0.85">STAKING POOL ACTIVE</text>
        <text x="50" y="81" fill="#34d399" fontSize="2.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace" opacity="0.9">APY // +4.83%</text>
      </svg>
    </div>
  );
}

// Slide 32: Outdated methods / High cost, not a good entry point
export function Slide32OutdatedMethods({ id = 32 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#100305] p-4 rounded-3xl overflow-hidden border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-cross-flash { animation: red-flash 2.5s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate; }
              .gsap-dollar-drop { animation: down-pulse 2s ease-in-out infinite alternate; }
              @keyframes red-flash { 0% { filter: drop-shadow(0 0 4px #ef4444); stroke: #ef4444; } 100% { filter: drop-shadow(0 0 15px #f87171); stroke: #fca5a5; } }
              @keyframes down-pulse { 0% { transform: translateY(0px) scale(1); filter: drop-shadow(0 0 4px #f59e0b); } 100% { transform: translateY(5px) scale(0.9); filter: drop-shadow(0 0 12px #fbbf24); } }
            `}
          </style>
          <filter id="neon32">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Left Side: Outdated Mining Rig */}
        <g stroke="#38bdf8" strokeWidth="1.5" fill="none" opacity="0.6">
           <rect x="15" y="30" width="26" height="26" rx="2" />
           <circle cx="28" cy="43" r="5" strokeDasharray="2 2" />
           <line x1="20" y1="36" x2="36" y2="36" />
           <line x1="20" y1="50" x2="36" y2="50" />
        </g>

        {/* Right Side: Outdated Staking Wallet */}
        <g stroke="#a855f7" strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity="0.6">
           <path d="M 60 35 L 85 35 A 2 2 0 0 1 87 37 L 87 50 A 2 2 0 0 1 85 52 L 60 52 A 2 2 0 0 1 58 50 L 58 37 A 2 2 0 0 1 60 35 Z" />
           <path d="M 58 40 L 87 40" />
           <circle cx="72" cy="46" r="2" />
        </g>

        {/* High Cost / Dollar Downward Arrow */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="none" className="gsap-dollar-drop">
           <circle cx="50" cy="80" r="12" />
           {/* Dollar sign path */}
           <path d="M 48 76 C 46 76 46 78 48 79 C 52 80 52 82 50 83 C 48 83 47 82 46 81" />
           <line x1="50" y1="74" x2="50" y2="85" />
           {/* Downward Arrow */}
           <path d="M 65 75 L 65 85 L 62 82 M 65 85 L 68 82" stroke="#ef4444" />
           <path d="M 35 75 L 35 85 L 32 82 M 35 85 L 38 82" stroke="#ef4444" />
        </g>

        {/* Overarching Prohibited Slash Lines */}
        <g stroke="#ef4444" strokeWidth="2.5" fill="none" className="gsap-cross-flash" strokeLinecap="round">
           {/* Cross left */}
           <circle cx="28" cy="43" r="18" />
           <line x1="15.27" y1="30.27" x2="40.73" y2="55.73" />
           {/* Cross right */}
           <circle cx="72" cy="43" r="18" />
           <line x1="59.27" y1="30.27" x2="84.73" y2="55.73" />
        </g>
      </svg>
    </div>
  );
}

// Slide 33: Since 2021 / A new method emerged
export function Slide33MethodSince2021({ id = 33 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0d0f07] p-4 rounded-3xl overflow-hidden border border-lime-500/20 shadow-[0_0_30px_rgba(132,204,22,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-arrow-rise { animation: arr-up 3s ease-in-out infinite; }
              .gsap-star-burst { animation: burst 3s ease-in-out infinite; }
              @keyframes arr-up { 0% { transform: translateY(20px); opacity: 0; } 30% { opacity: 1; } 50% { transform: translateY(-15px); opacity: 1; filter: drop-shadow(0 0 8px #a3e635); } 80% { transform: translateY(-15px); opacity: 0; } 100% { opacity: 0; transform: translateY(-15px); } }
              @keyframes burst { 0% { transform: scale(0); opacity: 0; } 50% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.2); opacity: 1; filter: drop-shadow(0 0 12px #bef264); } 80% { transform: scale(1); opacity: 1; filter: drop-shadow(0 0 16px #d9f99d); stroke: #ecfccb; } 100% { opacity: 0; transform: scale(1.1); } }
            `}
          </style>
          <filter id="neon33">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Upward Arrow Emerging */}
        <g stroke="#84cc16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="gsap-arrow-rise">
           <line x1="50" y1="50" x2="50" y2="70" />
           <polyline points="42,58 50,50 58,58" />
        </g>

        {/* Sparkle / New Star exploding at peak */}
        <g stroke="#bef264" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="gsap-star-burst" transformOrigin="50px 30px">
           <path d="M 50 15 L 52 28 L 65 30 L 52 32 L 50 45 L 48 32 L 35 30 L 48 28 Z" fill="#0d0f07" />
           <circle cx="50" cy="30" r="2" fill="#bef264" stroke="none" />
           <line x1="50" y1="10" x2="50" y2="12" />
           <line x1="50" y1="48" x2="50" y2="50" />
           <line x1="30" y1="30" x2="32" y2="30" />
           <line x1="68" y1="30" x2="70" y2="30" />
        </g>

        {/* Minimalist Calendar Block - Outermost Layer to hide the arrow originating behind it */}
        <g stroke="#64748b" strokeWidth="1.5" fill="#0d0f07" strokeLinejoin="round" filter="url(#neon33)">
           <rect x="30" y="55" width="40" height="30" rx="2" />
           <line x1="30" y1="65" x2="70" y2="65" />
           {/* Rings */}
           <line x1="40" y1="50" x2="40" y2="58" strokeWidth="2" stroke="#94a3b8" strokeLinecap="round" />
           <line x1="60" y1="50" x2="60" y2="58" strokeWidth="2" stroke="#94a3b8" strokeLinecap="round" />
           
           {/* Simple '2021' mapped without <text> */}
           <g stroke="#475569" strokeWidth="1.2" fill="none" strokeLinecap="round">
             {/* 2 */}
             <path d="M 38 72 C 40 70 42 70 42 72 C 42 74 38 76 38 78 L 42 78" />
             {/* 0 */}
             <rect x="44" y="72" width="4" height="6" rx="1" />
             {/* 2 */}
             <path d="M 50 72 C 52 70 54 70 54 72 C 54 74 50 76 50 78 L 54 78" />
             {/* 1 */}
             <line x1="57" y1="73" x2="58" y2="72" />
             <line x1="58" y1="72" x2="58" y2="78" />
             <line x1="56" y1="78" x2="60" y2="78" />
           </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 34: Proof of purchase / A new platform on Ethereum
export function Slide34ProofOfPurchase({ id = 34 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#04080a] p-4 rounded-3xl overflow-hidden border border-teal-500/20 shadow-[0_0_30px_rgba(20,184,166,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-eth-beat { animation: eth-p 2.5s ease-in-out infinite alternate; }
              .gsap-bag-glow { animation: bag-p 2.5s ease-in-out infinite alternate; animation-delay: -1s; }
              .gsap-line-stream { animation: link-line 2s linear infinite; }
              @keyframes eth-p { 0% { filter: drop-shadow(0 0 4px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 15px #93c5fd); stroke: #bfdbfe; } }
              @keyframes bag-p { 0% { filter: drop-shadow(0 0 4px #14b8a6); stroke: #2dd4bf; } 100% { filter: drop-shadow(0 0 15px #5eead4); stroke: #99f6e4; } }
              @keyframes link-line { from { stroke-dashoffset: 16; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon34">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Sleek Neon Connector Line */}
        <polyline points="35,50 65,50" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4 4" className="gsap-line-stream" fill="none" opacity="0.8" />

        {/* Left Side: Shopping Bag with Checkmark */}
        <g stroke="#2dd4bf" strokeWidth="1.5" fill="#04080a" strokeLinejoin="round" className="gsap-bag-glow" filter="url(#neon34)">
           <rect x="15" y="40" width="20" height="25" rx="2" />
           <path d="M 19 40 C 19 32 31 32 31 40" />
           <polyline points="20,53 23,56 30,49" stroke="#5eead4" strokeWidth="1.5" fill="none" />
        </g>

        {/* Right Side: Ethereum Diamond */}
        <g stroke="#60a5fa" strokeWidth="1.5" fill="#04080a" strokeLinejoin="round" className="gsap-eth-beat" filter="url(#neon34)">
           <path d="M 75 25 L 60 50 L 75 58 L 90 50 Z" />
           <path d="M 60 53 L 75 80 L 90 53 L 75 60 Z" />
           <line x1="75" y1="25" x2="75" y2="58" />
           <line x1="75" y1="60" x2="75" y2="80" />
        </g>
      </svg>
    </div>
  );
}

// Slide 35: No mining device needed / No heavy investment
export function Slide35NoMiningDevice({ id = 35 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0d0705] p-4 rounded-3xl overflow-hidden border border-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-prohibit { animation: red-slash 2s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate; }
              .gsap-phone-glow { animation: phone-breath 3s ease-in-out infinite alternate; }
              @keyframes red-slash { 0% { filter: drop-shadow(0 0 4px #ef4444); stroke: #ef4444; } 100% { filter: drop-shadow(0 0 16px #f87171); stroke: #fca5a5; } }
              @keyframes phone-breath { 0% { filter: drop-shadow(0 0 4px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 16px #93c5fd); stroke: #bfdbfe; } }
            `}
          </style>
          <filter id="neon35">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Top Left: Mining Rig */}
        <g stroke="#64748b" strokeWidth="1.2" fill="none" opacity="0.4">
           <rect x="15" y="15" width="26" height="26" rx="2" />
           <circle cx="28" cy="28" r="5" strokeDasharray="1 2" />
           <line x1="20" y1="21" x2="36" y2="21" />
           <line x1="20" y1="35" x2="36" y2="35" />
        </g>
        <g stroke="#ef4444" strokeWidth="2" fill="none" className="gsap-prohibit">
           <circle cx="28" cy="28" r="16" />
           <line x1="16.6" y1="16.6" x2="39.4" y2="39.4" />
        </g>

        {/* Top Right: Stack of Coins */}
        <g stroke="#64748b" strokeWidth="1.2" fill="none" opacity="0.4">
           <ellipse cx="72" cy="32" rx="10" ry="3" />
           <path d="M 62 32 L 62 38 A 10 3 0 0 0 82 38 L 82 32" />
           <path d="M 62 38 L 62 44 A 10 3 0 0 0 82 44 L 82 38" />
           <path d="M 62 44 L 62 50 A 10 3 0 0 0 82 50 L 82 44" />
        </g>
        <g stroke="#ef4444" strokeWidth="2" fill="none" className="gsap-prohibit">
           <circle cx="72" cy="38" r="16" />
           <line x1="60.6" y1="26.6" x2="83.4" y2="49.4" />
        </g>

        {/* Bottom Center: Glowing Smartphone */}
        <g stroke="#60a5fa" strokeWidth="1.5" fill="#0d0705" strokeLinejoin="round" className="gsap-phone-glow" filter="url(#neon35)">
           <rect x="38" y="55" width="24" height="40" rx="3" />
           <line x1="46" y1="58" x2="54" y2="58" strokeLinecap="round" />
           {/* Interface showing success / connection */}
           <rect x="42" y="62" width="16" height="26" rx="1" stroke="#3b82f6" fill="none" />
           <circle cx="50" cy="75" r="4" stroke="#93c5fd" />
           <polyline points="48,75 50,77 53,73" stroke="#93c5fd" fill="none" />
           <line x1="45" y1="91" x2="55" y2="91" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
