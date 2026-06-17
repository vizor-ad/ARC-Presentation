import React, { useRef } from 'react';

// Slide 62: Platform product categories / What can you buy?
export function Slide62ProductCategories({ id = 62 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#050b14] p-4 rounded-3xl overflow-hidden border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-grid-glow { animation: grid-pulse 3s ease-in-out infinite alternate; }
              .gsap-ray-shoot { animation: shoot-ray 2s linear infinite; }
              @keyframes grid-pulse { 0% { filter: drop-shadow(0 0 5px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 15px #93c5fd); stroke: #bfdbfe; } }
              @keyframes shoot-ray { from { stroke-dashoffset: 40; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon62">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Radiating Lines */}
        <g stroke="#3b82f6" strokeWidth="1" fill="none" strokeDasharray="5 15" className="gsap-ray-shoot" opacity="0.6">
           {/* Top Left, Top Right, Left, Right, Bottom Left, Bottom Right */}
           <line x1="50" y1="50" x2="20" y2="20" />
           <line x1="50" y1="50" x2="80" y2="20" />
           <line x1="50" y1="50" x2="15" y2="50" />
           <line x1="50" y1="50" x2="85" y2="50" />
           <line x1="50" y1="50" x2="20" y2="80" />
           <line x1="50" y1="50" x2="80" y2="80" />
        </g>

        {/* 6 Category Frames */}
        <g stroke="#60a5fa" strokeWidth="1" fill="#050b14" opacity="0.8">
           <rect x="15" y="15" width="10" height="10" rx="1" />
           <rect x="75" y="15" width="10" height="10" rx="1" />
           <rect x="5" y="45" width="10" height="10" rx="1" />
           <rect x="85" y="45" width="10" height="10" rx="1" />
           <rect x="15" y="75" width="10" height="10" rx="1" />
           <rect x="75" y="75" width="10" height="10" rx="1" />
        </g>

        {/* Central 3x3 Grid Menu */}
        <g stroke="#60a5fa" strokeWidth="1.5" fill="#050b14" strokeLinejoin="round" transform="translate(38, 38)" className="gsap-grid-glow" filter="url(#neon62)">
           {/* Row 1 */}
           <rect x="0" y="0" width="6" height="6" rx="1" />
           <rect x="9" y="0" width="6" height="6" rx="1" />
           <rect x="18" y="0" width="6" height="6" rx="1" fill="#bfdbfe" />
           
           {/* Row 2 */}
           <rect x="0" y="9" width="6" height="6" rx="1" />
           <rect x="9" y="9" width="6" height="6" rx="1" />
           <rect x="18" y="9" width="6" height="6" rx="1" />
           
           {/* Row 3 */}
           <rect x="0" y="18" width="6" height="6" rx="1" fill="#bfdbfe" />
           <rect x="9" y="18" width="6" height="6" rx="1" />
           <rect x="18" y="18" width="6" height="6" rx="1" />
        </g>
      </svg>
    </div>
  );
}

// Slide 63: Fashion / Clothing and accessories
export function Slide63CategoryFashion({ id = 63 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#090306] p-4 rounded-3xl overflow-hidden border border-pink-500/25 shadow-[0_0_35px_rgba(236,72,153,0.18)] animate-fade-in">
      {/* Absolute Header Overlay */}
      <div className="absolute top-4 right-4 text-pink-500 font-mono text-[9px] select-none uppercase tracking-widest opacity-80 z-20">
        Fashion & Design Tokenized
      </div>

      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-fashion-sparkle { animation: fashion-twinkle 2.5s ease-in-out infinite alternate; }
              .gsap-mannequin-pulse { animation: mannequin-glow 3.5s ease-in-out infinite alternate; }
              .gsap-orbit-arc-63 { animation: orbit-rot-63 8s linear infinite; transform-origin: 100px 100px; }
              .gsap-coin-swell-63 { animation: coin-grow-63 2.5s ease-in-out infinite alternate; transform-origin: 155px 75px; }
              @keyframes fashion-twinkle {
                0% { opacity: 0.3; transform: scale(0.8) rotate(0deg); filter: drop-shadow(0 0 1px #f472b6); }
                100% { opacity: 1.0; transform: scale(1.15) rotate(15deg); filter: drop-shadow(0 0 8px #fbcfe8); }
              }
              @keyframes mannequin-glow {
                0% { filter: drop-shadow(0 0 3px #db2777); opacity: 0.8; }
                100% { filter: drop-shadow(0 0 12px #f472b6); opacity: 1.0; }
              }
              @keyframes orbit-rot-63 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
              @keyframes coin-grow-63 {
                0% { transform: scale(0.92); }
                100% { transform: scale(1.08); }
              }
            `}
          </style>

          <filter id="neon63">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Technical drafting grid background */}
        <g stroke="#ec4899" strokeWidth="0.5" strokeDasharray="1 8" opacity="0.18">
          <circle cx="100" cy="100" r="90" fill="none" />
          <line x1="100" y1="10" x2="100" y2="190" />
          <line x1="10" y1="100" x2="190" y2="100" />
          <circle cx="100" cy="100" r="60" fill="none" strokeDasharray="3 3" />
        </g>

        {/* 1. Symmetrical Holographic Mannequin / Dress Outlines */}
        <g stroke="#f472b6" strokeWidth="1.6" fill="none" strokeLinejoin="round" className="gsap-mannequin-pulse" filter="url(#neon63)">
          {/* Mannequin stand top hook */}
          <path d="M 100 38 Q 100 28 92 28 Q 84 28 84 35 L 100 45" stroke="#db2777" strokeWidth="1.2" />
          
          {/* Symmetrical Elegant high-collared dress silhouette */}
          <path d="M 100 44 
                   L 82 54 
                   C 78 75, 78 120, 84 150 
                   L 116 150 
                   C 122 120, 122 75, 118 54 Z" fill="#2d0a1b" fillOpacity="0.4" />
          
          {/* Hanger support lines */}
          <line x1="82" y1="54" x2="118" y2="54" strokeWidth="1" strokeDasharray="2 2" />
          
          {/* Symmetrical internal design seams */}
          <path d="M 100 44 L 100 150" strokeWidth="0.8" strokeDasharray="4 2" />
          <path d="M 88 78 Q 100 88 112 78" strokeWidth="0.8" opacity="0.6" />
          <path d="M 85 110 Q 100 120 115 110" strokeWidth="0.8" opacity="0.6" />

          {/* Stand base shaft */}
          <line x1="100" y1="150" x2="100" y2="178" stroke="#db2777" strokeWidth="2" />
          <path d="M 85 180 Q 100 178 115 180" stroke="#db2777" strokeWidth="2.5" />
        </g>

        {/* 2. Twinkling Diamonds / Sparkles around dress */}
        <g stroke="#fbcfe8" strokeWidth="1.2" fill="none" className="gsap-fashion-sparkle">
          {/* Top Left Sparkle */}
          <g transform="translate(62, 58)" style={{ animationDelay: '0.2s' }}>
            <path d="M -4 0 L 0 -8 L 4 0 L 0 8 Z" fill="#090306" />
            <circle cx="0" cy="0" r="1.2" fill="#fbcfe8" />
          </g>
          {/* Bottom Right Sparkle */}
          <g transform="translate(138, 120)" style={{ animationDelay: '1.2s' }}>
            <path d="M -4 0 L 0 -8 L 4 0 L 0 8 Z" fill="#090306" />
            <circle cx="0" cy="0" r="1.2" fill="#fbcfe8" />
          </g>
          {/* Small star dots */}
          <circle cx="132" cy="45" r="1.5" fill="#db2777" stroke="none" />
          <circle cx="68" cy="138" r="1" fill="#f472b6" stroke="none" />
        </g>

        {/* 3. Orbiting Golden ARC Token Platform */}
        <g className="gsap-orbit-arc-63">
          {/* Circular Orbit Path */}
          <circle cx="100" cy="100" r="75" fill="none" stroke="#db2777" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.3" />
          {/* Floating Coin positioned at absolute angle element */}
          <g transform="translate(155, 75)" className="gsap-coin-swell-63" filter="url(#neon63)">
            <circle cx="0" cy="0" r="16" fill="#0c0701" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="12" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 2" />
            {/* ARC Peak Logo */}
            <path d="M -6 6 L 0 -4 L 6 6" stroke="#fbbf24" strokeWidth="2" strokeLinejoin="round" fill="none" />
            <line x1="-4" y1="2" x2="4" y2="2" stroke="#fbbf24" strokeWidth="1.2" />
          </g>
        </g>

        {/* 4. Symmetrical Layout Labels */}
        <foreignObject x="10" y="15" width="80" height="28">
          <div className="w-full h-full flex flex-col items-start select-none">
            <span className="text-[7.5px] font-bold text-pink-400 font-sans tracking-wide">پوشاک و مد</span>
            <span className="text-[5.8px] text-zinc-500 font-mono">Apparel Market</span>
          </div>
        </foreignObject>

        <foreignObject x="115" y="15" width="75" height="28">
          <div className="w-full h-full flex flex-col items-end select-none">
            <span className="text-[7.5px] font-bold text-amber-500 font-sans tracking-wide">ادغام تراکنش ARC</span>
            <span className="text-[5.8px] text-zinc-500 font-mono">ARC Fashion Pay</span>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Slide 64: Art and Handicrafts / Unique artworks
export function Slide64CategoryArt({ id = 64 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0d0601] p-4 rounded-3xl overflow-hidden border border-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-brush-glow { animation: brush-paint 3s ease-in-out infinite alternate; }
              @keyframes brush-paint { 0% { filter: drop-shadow(0 0 4px #ea580c); stroke-dashoffset: 40; } 100% { filter: drop-shadow(0 0 15px #f97316); stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon64">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Palette Outline */}
        <g stroke="#f97316" strokeWidth="1.5" fill="#0d0601" strokeLinejoin="round" opacity="0.8">
           <path d="M 30 75 C 10 75 10 25 50 25 C 80 25 80 60 70 70 C 60 80 50 75 30 75 Z" />
           <circle cx="30" cy="50" r="4" fill="#0d0601" />
           {/* Color Wells / Dots */}
           <circle cx="45" cy="35" r="2.5" fill="#fdba74" stroke="none" />
           <circle cx="60" cy="40" r="2.5" fill="#fdba74" stroke="none" />
           <circle cx="65" cy="55" r="2.5" fill="#fdba74" stroke="none" />
        </g>

        {/* Paintbrush */}
        <g stroke="#fdba74" strokeWidth="1.5" fill="none" strokeLinejoin="round" transform="translate(0,-5)">
           <path d="M 85 15 L 75 25 L 70 20 L 80 10 Z" />
           <path d="M 75 25 Q 70 35 60 40 Q 60 30 70 20" fill="#f97316" fillOpacity="0.2"/>
           <line x1="72.5" y1="22.5" x2="65" y2="30" strokeOpacity="0.4" />
        </g>

        {/* Glowing Brush Stroke */}
        <path d="M 25 85 Q 50 95 75 80" stroke="#fbd38d" strokeWidth="2.5" fill="none" strokeDasharray="60 60" strokeLinecap="round" className="gsap-brush-glow" filter="url(#neon64)" />
      </svg>
    </div>
  );
}

// Slide 65: Health and Wellness / Blockchain-backed
export function Slide65CategoryHealth({ id = 65 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#0d0103] p-4 rounded-3xl overflow-hidden border border-rose-500/20 shadow-[0_0_30px_rgba(244,63,94,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-heart-beat { animation: h-beat 1.5s ease-in-out infinite; transform-origin: 50px 45px; }
              .gsap-shield-protect { animation: s-glow 3s ease-in-out infinite alternate; }
              @keyframes h-beat { 0% { transform: scale(1); filter: drop-shadow(0 0 4px #e11d48); } 20% { transform: scale(1.05); filter: drop-shadow(0 0 15px #f43f5e); } 40% { transform: scale(1); filter: drop-shadow(0 0 4px #e11d48); } 60% { transform: scale(1.05); filter: drop-shadow(0 0 15px #f43f5e); } 100% { transform: scale(1); filter: drop-shadow(0 0 4px #e11d48); } }
              @keyframes s-glow { 0% { filter: drop-shadow(0 0 4px #3b82f6); stroke: #60a5fa; } 100% { filter: drop-shadow(0 0 16px #93c5fd); stroke: #bfdbfe; } }
            `}
          </style>
          <filter id="neon65">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Heart icon with Plus symbol */}
        <g stroke="#f43f5e" strokeWidth="1.5" fill="#0d0103" strokeLinejoin="round" className="gsap-heart-beat">
           <path d="M 50 70 C 50 70 20 45 20 25 C 20 10 35 10 50 25 C 65 10 80 10 80 25 C 80 45 50 70 50 70 Z" fill="#e11d48" fillOpacity="0.1"/>
           <line x1="42" y1="35" x2="58" y2="35" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" />
           <line x1="50" y1="27" x2="50" y2="43" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Shield icon partially overlapping (Blockchain protection) */}
        <g stroke="#60a5fa" strokeWidth="1.5" fill="#0d0103" strokeLinejoin="round" transform="translate(25, 45)" className="gsap-shield-protect" filter="url(#neon65)">
           <path d="M 0 0 L 20 5 L 20 20 C 20 30 10 40 10 40 C 10 40 0 30 0 20 Z" />
           <path d="M 0 5 L 10 8 L 10 20 C 10 28 5 34 5 34 C 5 34 0 28 0 20 Z" stroke="#93c5fd" opacity="0.4" fill="none" />
           <line x1="10" y1="12" x2="10" y2="28" stroke="#93c5fd" />
           <line x1="6" y1="20" x2="14" y2="20" stroke="#93c5fd" />
        </g>
      </svg>
    </div>
  );
}

// Slide 66: Cosmetics and Beauty
export function Slide66CategoryCosmetics({ id = 66 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#07010a] p-4 rounded-3xl overflow-hidden border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-perfume-glow { animation: p-glow 3s ease-in-out infinite alternate; }
              .gsap-shimmer { animation: shimmer 2s linear infinite; stroke-dasharray: 4 8; }
              @keyframes p-glow { 0% { filter: drop-shadow(0 0 5px #a855f7); } 100% { filter: drop-shadow(0 0 20px #e879f9); stroke: #f0abfc; } }
              @keyframes shimmer { from { stroke-dashoffset: 12; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon66">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Perfume Bottle Outline */}
        <g stroke="#c084fc" strokeWidth="1.5" fill="#07010a" strokeLinejoin="round" className="gsap-perfume-glow" filter="url(#neon66)">
           {/* Body */}
           <path d="M 30 50 Q 20 80 30 85 L 70 85 Q 80 80 70 50 Q 60 20 50 40 Q 40 20 30 50 Z" fill="#a855f7" fillOpacity="0.1"/>
           {/* Neck */}
           <rect x="42" y="30" width="16" height="10" rx="1" />
           {/* Cap */}
           <path d="M 40 15 L 60 15 L 55 30 L 45 30 Z" stroke="#e879f9" />
           {/* Spray Pipe */}
           <line x1="50" y1="40" x2="50" y2="80" stroke="#a855f7" opacity="0.5" />
           
           {/* Decorative Facets */}
           <path d="M 30 50 Q 50 60 70 50" stroke="#e879f9" opacity="0.6"/>
           <path d="M 35 70 Q 50 78 65 70" stroke="#e879f9" opacity="0.6"/>
        </g>

        {/* Soft, shimmering glow edges */}
        <path d="M 25 45 Q 15 30 35 15" stroke="#fbcfe8" strokeWidth="1.5" fill="none" className="gsap-shimmer" strokeLinecap="round" />
        <path d="M 75 45 Q 85 30 65 15" stroke="#fbcfe8" strokeWidth="1.5" fill="none" className="gsap-shimmer" strokeLinecap="round" animation-direction="reverse" />
        <circle cx="25" cy="20" r="1.5" fill="#fbcfe8" />
        <circle cx="80" cy="30" r="1" fill="#fbcfe8" />
      </svg>
    </div>
  );
}

// Slide 67: Food Supplements and Organic / Healthy nutrition
export function Slide67CategoryOrganic({ id = 67 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030903] p-4 rounded-3xl overflow-hidden border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-hex-pulse { animation: h-pulse 3s ease-in-out infinite alternate; }
              .gsap-leaf-sway { animation: l-sway 2.5s ease-in-out infinite alternate; transform-origin: 50px 70px; }
              @keyframes h-pulse { 0% { filter: drop-shadow(0 0 2px #22c55e); stroke: #4ade80; } 100% { filter: drop-shadow(0 0 15px #4ade80); stroke: #86efac; } }
              @keyframes l-sway { 0% { transform: rotate(-5deg); filter: drop-shadow(0 0 4px #4ade80); } 100% { transform: rotate(5deg); filter: drop-shadow(0 0 15px #86efac); stroke: #bbf7d0; } }
            `}
          </style>
          <filter id="neon67">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Background Network Hexagons */}
        <g stroke="#16a34a" strokeWidth="1" fill="none" opacity="0.3">
           <polygon points="15,40 15,60 32,70 50,60 50,40 32,30" transform="translate(0, -35)" />
           <polygon points="50,40 50,60 67,70 85,60 85,40 67,30" transform="translate(0, -35)" />
           <polygon points="15,40 15,60 32,70 50,60 50,40 32,30" transform="translate(0, 35)" />
           <polygon points="50,40 50,60 67,70 85,60 85,40 67,30" transform="translate(0, 35)" />
           <polygon points="85,60 85,80 102,90 120,80 120,60 102,50" transform="translate(-35, -5)" />
           <polygon points="-20,60 -20,80 -3,90 15,80 15,60 -3,50" transform="translate(35, -5)" />
        </g>

        {/* Central Hexagon / Nutrient Cell */}
        <polygon points="25,35 25,65 50,80 75,65 75,35 50,20" stroke="#4ade80" strokeWidth="1.5" fill="#030903" strokeLinejoin="round" className="gsap-hex-pulse" filter="url(#neon67)"/>
        
        {/* Leaf / Sprout inside */}
        <g stroke="#86efac" strokeWidth="1.5" fill="none" strokeLinejoin="round" className="gsap-leaf-sway">
           {/* Stem */}
           <path d="M 50 75 C 50 60 50 45 45 35" stroke="#4ade80" />
           {/* Right Leaf */}
           <path d="M 50 60 C 65 60 70 45 70 45 C 70 45 60 40 50 50 Z" fill="#22c55e" fillOpacity="0.2"/>
           {/* Left Leaf */}
           <path d="M 48 50 C 35 50 30 35 30 35 C 30 35 40 30 48 40 Z" fill="#22c55e" fillOpacity="0.2"/>
        </g>
      </svg>
    </div>
  );
}

// Slide 68: Services / Daily services
export function Slide68CategoryServices({ id = 68 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070908] p-4 rounded-3xl overflow-hidden border border-teal-500/20 shadow-[0_0_30px_rgba(20,184,166,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-gear-spin { animation: g-spin 8s linear infinite; transform-origin: 40px 40px; }
              .gsap-clock-spin { animation: c-spin 6s linear infinite; transform-origin: 70px 70px; }
              .gsap-loop-arr { animation: loop-spin 3s linear infinite; transform-origin: 50px 50px; }
              @keyframes g-spin { 100% { transform: rotate(360deg); } }
              @keyframes c-spin { 100% { transform: rotate(-360deg); } }
              @keyframes loop-spin { 100% { transform: rotate(360deg); } }
            `}
          </style>
          <filter id="neon68">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Gear/Tool icon (Top Left) */}
        <g stroke="#f59e0b" strokeWidth="1.5" fill="#070908" strokeLinejoin="round" className="gsap-gear-spin">
           <circle cx="40" cy="40" r="15" />
           <circle cx="40" cy="40" r="5" stroke="#fbbf24" fill="none" />
           {/* Teeth */}
           <path d="M 37 20 L 43 20 L 44 25 L 36 25 Z" />
           <path d="M 37 60 L 43 60 L 44 55 L 36 55 Z" />
           <path d="M 20 37 L 20 43 L 25 44 L 25 36 Z" />
           <path d="M 60 37 L 60 43 L 55 44 L 55 36 Z" />
           <path d="M 25 25 L 30 30 L 32 26 L 27 21 Z" />
           <path d="M 55 55 L 50 50 L 48 54 L 53 59 Z" />
           <path d="M 55 25 L 50 30 L 48 26 L 53 21 Z" />
           <path d="M 25 55 L 30 50 L 32 54 L 27 59 Z" />
        </g>

        {/* Clock icon (Bottom Right) */}
        <g stroke="#14b8a6" strokeWidth="1.5" fill="#070908" strokeLinejoin="round" className="gsap-clock-spin">
           <circle cx="70" cy="70" r="16" />
           <circle cx="70" cy="70" r="12" strokeDasharray="1 3" strokeWidth="2" opacity="0.5"/>
           <circle cx="70" cy="70" r="2" fill="#2dd4bf" />
           {/* Hands */}
           <line x1="70" y1="70" x2="70" y2="60" stroke="#5eead4" strokeLinecap="round" />
           <line x1="70" y1="70" x2="78" y2="70" stroke="#5eead4" strokeLinecap="round" />
        </g>

        {/* Arrow/Path looping around */}
        <g stroke="#0ea5e9" strokeWidth="1.5" fill="none" className="gsap-loop-arr" filter="url(#neon68)">
           <path d="M 50 15 A 35 35 0 1 1 15 50" strokeDasharray="6 6" />
           <polyline points="20,48 15,50 13,45" stroke="#38bdf8" />
           
           <path d="M 50 85 A 35 35 0 0 1 85 50" strokeDasharray="6 6" />
           <polyline points="80,52 85,50 87,55" stroke="#38bdf8" />
        </g>
      </svg>
    </div>
  );
}

// Slide 69: NFTs and Asset Documents / Digital ownership
export function Slide69CategoryNFTs({ id = 69 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#030612] p-4 rounded-3xl overflow-hidden border border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-holo-effect { animation: holo-shimmer 3s infinite linear; stroke-dasharray: 60 140; stroke-dashoffset: 0; }
              .gsap-badge-glow { animation: b-pulse 2.5s ease-in-out infinite alternate; }
              @keyframes holo-shimmer { 100% { stroke-dashoffset: 200; } }
              @keyframes b-pulse { 0% { filter: drop-shadow(0 0 4px #818cf8); stroke: #a5b4fc; transform: scale(1); } 100% { filter: drop-shadow(0 0 15px #c7d2fe); stroke: #e0e7ff; transform: scale(1.05); } }
            `}
          </style>
          <filter id="neon69">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Digital Document */}
        <g stroke="#6366f1" strokeWidth="1.5" fill="#030612" strokeLinejoin="round" opacity="0.8">
           <path d="M 25 10 L 60 10 L 75 25 L 75 85 L 25 85 Z" fill="#030612" />
           <path d="M 60 10 L 60 25 L 75 25" fill="none" />
           <line x1="35" y1="35" x2="65" y2="35" />
           <line x1="35" y1="45" x2="60" y2="45" />
           <line x1="35" y1="55" x2="65" y2="55" />
           {/* Abstract chart/image representing NFT visual */}
           <rect x="35" y="65" width="20" height="15" rx="1" />
           <polyline points="35,75 42,68 48,72 55,65 55,80" stroke="#818cf8" fill="none" />
        </g>

        {/* Holographic Light pulse over document border */}
        <path d="M 25 10 L 60 10 L 75 25 L 75 85 L 25 85 Z" stroke="#c084fc" strokeWidth="2.5" fill="none" className="gsap-holo-effect" filter="url(#neon69)" />

        {/* Verified Badge */}
        <g stroke="#818cf8" strokeWidth="1.5" fill="#030612" strokeLinejoin="round" transform="translate(60, 65)" className="gsap-badge-glow" style={{ transformOrigin: '10px 10px' }}>
           <polygon points="10,0 13,3 17,3 17,7 20,10 17,13 17,17 13,17 10,20 7,17 3,17 3,13 0,10 3,7 3,3 7,3" fill="#030612" />
           {/* Check/Verification */}
           <path d="M 5 10 L 9 14 L 16 6" stroke="#c7d2fe" fill="none" />
        </g>
      </svg>
    </div>
  );
}

// Slide 70: The platform is international / Finds sellers in every city
export function Slide70InternationalReach({ id = 70 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#01080d] p-4 rounded-3xl overflow-hidden border border-sky-500/20 shadow-[0_0_30px_rgba(14,165,233,0.15)]">
      <svg viewBox="0 0 200 200" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-globe-pulse { animation: globe-pulse 4s ease-in-out infinite alternate; }
              .gsap-city-ping { animation: city-ping 2s cubic-bezier(0.16, 1, 0.3, 1) infinite; transform-origin: center; }
              .gsap-signal-line { animation: signal-flow 3s linear infinite; stroke-dasharray: 6 12; }
              @keyframes globe-pulse {
                0% { stroke: #0284c7; filter: drop-shadow(0 0 2px rgba(14,165,233,0.3)); }
                100% { stroke: #38bdf8; filter: drop-shadow(0 0 8px rgba(56,189,248,0.6)); }
              }
              @keyframes city-ping {
                0% { r: 3; opacity: 1; }
                100% { r: 12; opacity: 0; }
              }
              @keyframes signal-flow {
                0% { stroke-dashoffset: 36; }
                100% { stroke-dashoffset: 0; }
              }
            `}
          </style>
          <filter id="neon70">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Outer boundary circle with fine details representing global network */}
        <circle cx="100" cy="100" r="75" stroke="#1e293b" strokeWidth="1.5" fill="none" />
        <circle cx="100" cy="100" r="82" stroke="#334155" strokeWidth="1" strokeDasharray="3 5" fill="none" opacity="0.4" />

        {/* Globe grid coordinates centered precisely at (100,100) inside 20-180 */}
        <g className="gsap-globe-pulse" stroke="#0ea5e9" strokeWidth="1" fill="none">
          {/* Equator and Latitudes */}
          <line x1="25" y1="100" x2="175" y2="100" />
          <path d="M 30 75 Q 100 85 170 75" />
          <path d="M 30 125 Q 100 115 170 125" />
          
          {/* Longitudes */}
          <ellipse cx="100" cy="100" rx="55" ry="75" />
          <ellipse cx="100" cy="100" rx="25" ry="75" />
          <line x1="100" y1="25" x2="100" y2="175" />
        </g>

        {/* Simplified stylized outline of major continents */}
        <g stroke="#0369a1" strokeWidth="1.2" fill="none" opacity="0.55">
          {/* Continent A (left) */}
          <path d="M 40 60 Q 55 50 50 75 T 45 110 T 35 130 Q 30 110 32 85 Z" />
          {/* Continent B (right) */}
          <path d="M 120 55 Q 140 45 155 70 T 160 110 T 140 135 T 125 115 Q 110 90 120 55 Z" />
          {/* Island */}
          <path d="M 105 85 Q 110 82 108 90 Z" />
        </g>

        {/* Pulsing City connections (lines between key cities) */}
        <g stroke="#38bdf8" strokeWidth="1.5" className="gsap-signal-line" fill="none" opacity="0.85" filter="url(#neon70)">
          {/* Path connecting West city (45,85), East city (145,95), North city (105,50), South city (85,140) */}
          <path d="M 45 85 Q 80 45 105 50" />
          <path d="M 105 50 Q 135 65 145 95" />
          <path d="M 145 95 Q 115 130 85 140" />
          <path d="M 85 140 Q 50 120 45 85" />
          <path d="M 45 85 Q 95 95 145 95" />
        </g>

        {/* Cities/Nodes */}
        {/* City 1 (North: 105, 50) */}
        <g transform="translate(105, 50)">
          <circle cx="0" cy="0" r="6" stroke="#06b6d4" strokeWidth="1" className="gsap-city-ping" fill="none" />
          <circle cx="0" cy="0" r="3" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1" />
        </g>

        {/* City 2 (West: 45, 85) */}
        <g transform="translate(45, 85)">
          <circle cx="0" cy="0" r="6" stroke="#06b6d4" strokeWidth="1" className="gsap-city-ping" fill="none" style={{ animationDelay: '0.4s' }} />
          <circle cx="0" cy="0" r="3" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1" />
        </g>

        {/* City 3 (East: 145, 95) */}
        <g transform="translate(145, 95)">
          <circle cx="0" cy="0" r="6" stroke="#06b6d4" strokeWidth="1" className="gsap-city-ping" fill="none" style={{ animationDelay: '0.8s' }} />
          <circle cx="0" cy="0" r="3" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1" />
        </g>

        {/* City 4 (South: 85, 140) */}
        <g transform="translate(85, 140)">
          <circle cx="0" cy="0" r="6" stroke="#06b6d4" strokeWidth="1" className="gsap-city-ping" fill="none" style={{ animationDelay: '1.2s' }} />
          <circle cx="0" cy="0" r="3" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

// Slide 71: Expanding every day / A network that grows
export function Slide71NetworkExpansion({ id = 71 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#020b06] p-4 rounded-3xl overflow-hidden border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-center-node { animation: cn-pulse 3s ease-in-out infinite alternate; }
              .gsap-branch-expand { animation: b-expand 4s cubic-bezier(0.2, 0, 0.8, 1) forwards infinite; stroke-dasharray: 50; stroke-dashoffset: 50; }
              .gsap-node-appear { animation: appear 4s step-end infinite; opacity: 0; }
              @keyframes cn-pulse { 0% { filter: drop-shadow(0 0 5px #10b981); transform: scale(1); } 100% { filter: drop-shadow(0 0 20px #6ee7b7); transform: scale(1.1); } }
              @keyframes b-expand { 0%, 20% { stroke-dashoffset: 50; opacity: 1; } 50%, 90% { stroke-dashoffset: 0; opacity: 1; filter: drop-shadow(0 0 4px #10b981); } 100% { stroke-dashoffset: 0; opacity: 0; } }
              @keyframes appear { 0%, 45% { opacity: 0; } 46%, 90% { opacity: 1; filter: drop-shadow(0 0 8px #34d399); } 100% { opacity: 0; } }
            `}
          </style>
          <filter id="neon71">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Existing Faint Network */}
        <g stroke="#065f46" strokeWidth="1" fill="none" opacity="0.4">
           <line x1="50" y1="50" x2="20" y2="25" />
           <line x1="50" y1="50" x2="80" y2="35" />
           <line x1="50" y1="50" x2="30" y2="75" />
           <circle cx="20" cy="25" r="2" />
           <circle cx="80" cy="35" r="2" />
           <circle cx="30" cy="75" r="2" />
        </g>

        {/* Expanding Branches */}
        <g stroke="#34d399" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="gsap-branch-expand" filter="url(#neon71)">
           <path d="M 50 50 L 50 15 L 65 5" />
           <path d="M 50 50 L 85 65 L 90 85" />
           <path d="M 50 50 L 15 65 L 5 80" />
           <path d="M 50 50 L 10 40 L 5 20" />
        </g>

        {/* New Nodes appearing at endpoints */}
        <g stroke="#10b981" strokeWidth="1.5" fill="#020b06" className="gsap-node-appear" filter="url(#neon71)">
           <circle cx="65" cy="5" r="3" />
           <circle cx="50" cy="15" r="2" />
           
           <circle cx="90" cy="85" r="3" />
           <circle cx="85" cy="65" r="2" />
           
           <circle cx="5" cy="80" r="3" />
           <circle cx="15" cy="65" r="2" />

           <circle cx="5" cy="20" r="3" />
           <circle cx="10" cy="40" r="2" />
        </g>

        {/* Central Origin Node */}
        <g stroke="#10b981" strokeWidth="2" fill="#020b06" className="gsap-center-node" filter="url(#neon71)" style={{ transformOrigin: '50px 50px' }}>
           <circle cx="50" cy="50" r="8" />
           <circle cx="50" cy="50" r="4" fill="#34d399" stroke="none" />
           {/* Inner Crosshair */}
           <line x1="50" y1="40" x2="50" y2="46" strokeWidth="1.5" />
           <line x1="50" y1="54" x2="50" y2="60" strokeWidth="1.5" />
           <line x1="40" y1="50" x2="46" y2="50" strokeWidth="1.5" />
           <line x1="54" y1="50" x2="60" y2="50" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
