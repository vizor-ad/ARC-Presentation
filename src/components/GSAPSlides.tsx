/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// ==========================================
// UTILITY: Generate path points for Gear Teeth
// ==========================================
function getGearTeethPath(cx: number, cy: number, rOuter: number, rInner: number, teeth: number): string {
  let path = "";
  const angleStep = (Math.PI * 2) / teeth;
  
  for (let i = 0; i < teeth; i++) {
    const angle = i * angleStep;
    const nextAngle = (i + 1) * angleStep;
    
    // Four key points per tooth for a clean bevel mechanical look
    const a1 = angle + angleStep * 0.1;
    const a2 = angle + angleStep * 0.4;
    const a3 = angle + angleStep * 0.6;
    const a4 = angle + angleStep * 0.9;
    
    const x1 = cx + Math.cos(a1) * rInner;
    const y1 = cy + Math.sin(a1) * rInner;
    
    const x2 = cx + Math.cos(a2) * rOuter;
    const y2 = cy + Math.sin(a2) * rOuter;
    
    const x3 = cx + Math.cos(a3) * rOuter;
    const y3 = cy + Math.sin(a3) * rOuter;
    
    const x4 = cx + Math.cos(a4) * rInner;
    const y4 = cy + Math.sin(a4) * rInner;
    
    const xNext = cx + Math.cos(nextAngle) * rInner;
    const yNext = cy + Math.sin(nextAngle) * rInner;
    
    if (i === 0) {
      path += `M ${x1} ${y1}`;
    } else {
      path += ` L ${x1} ${y1}`;
    }
    path += ` L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} L ${xNext} ${yNext}`;
  }
  path += " Z";
  return path;
}

// ==========================================
// SLIDE 1: Complex Mechanical Gear System
// ==========================================
export function Slide1Gear() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scale-in entrance for the whole mechanical array
      gsap.from(".main-gear-group", {
        scale: 0.1,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.4)",
        stagger: 0.15
      });

      // Flawless matching gear rotation speeds
      // Gear 1 (large, 12 teeth): rotates clockwise
      gsap.to(".gear-large", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 8,
        ease: "none"
      });

      // Gear 2 (medium, 8 teeth): rotates counter-clockwise (speed ratio = 12 / 8 = 1.5x)
      gsap.to(".gear-medium", {
        rotation: -540,
        svgOrigin: "158 100",
        repeat: -1,
        duration: 8,
        ease: "none"
      });

      // Gear 3 (small, 6 teeth): rotates counter-clockwise (speed ratio = 12 / 6 = 2.0x)
      gsap.to(".gear-small", {
        rotation: -720,
        svgOrigin: "100 48",
        repeat: -1,
        duration: 8,
        ease: "none"
      });

      // Secondary tech decorations
      gsap.to(".tech-ring-left", {
        rotation: -360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 16,
        ease: "none"
      });

      gsap.to(".tech-ring-right", {
        rotation: 360,
        svgOrigin: "158 100",
        repeat: -1,
        duration: 12,
        ease: "none"
      });

      // Orbiting indicator light dots
      gsap.to(".orbit-dot", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 6,
        ease: "none"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const pathLargeTeeth = getGearTeethPath(100, 100, 42, 34, 12);
  const pathMediumTeeth = getGearTeethPath(158, 100, 24, 18, 8);
  const pathSmallTeeth = getGearTeethPath(100, 48, 17, 12, 6);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-emerald-400 select-none">
        
        {/* Background Grid Accent */}
        <circle cx="100" cy="100" r="85" className="stroke-emerald-500/5 fill-none stroke-[0.5]" />
        <line x1="100" y1="5" x2="100" y2="195" className="stroke-emerald-500/5 stroke-[0.5]" />
        <line x1="5" y1="100" x2="195" y2="100" className="stroke-emerald-500/5 stroke-[0.5]" />

        {/* --- GEAR 1 (LARGE - CENTRAL) --- */}
        <g className="main-gear-group">
          {/* Tech decorative dashboard outer rings */}
          <circle cx="100" cy="100" r="54" className="tech-ring-left stroke-emerald-500/10 fill-none stroke-[1] stroke-dasharray-[4,12]" />
          <circle cx="100" cy="100" r="62" className="stroke-emerald-500/5 fill-none stroke-[2] stroke-dasharray-[40,8]" />
          
          <g className="gear-large filter drop-shadow-[0_0_4px_rgba(52,211,153,0.15)]">
            {/* Gear teeth */}
            <path d={pathLargeTeeth} className="fill-none stroke-emerald-400 stroke-2" />
            {/* Concentric rings & spokes */}
            <circle cx="100" cy="100" r="30" className="stroke-emerald-500/30 fill-none stroke-2" />
            <circle cx="100" cy="100" r="14" className="stroke-emerald-400 fill-none stroke-2" />
            <circle cx="100" cy="100" r="5" className="fill-emerald-400" />
            {/* Spokes */}
            <line x1="68" y1="100" x2="132" y2="100" className="stroke-emerald-500/40 stroke-2" />
            <line x1="100" y1="68" x2="100" y2="132" className="stroke-emerald-500/40 stroke-[1.5]" />
            <line x1="77" y1="77" x2="123" y2="123" className="stroke-emerald-500/20 stroke-[1.5]" />
            <line x1="77" y1="123" x2="123" y2="77" className="stroke-emerald-500/20 stroke-[1.5]" />
          </g>
        </g>

        {/* --- GEAR 2 (MEDIUM - RIGHT) --- */}
        <g className="main-gear-group">
          <circle cx="158" cy="100" r="32" className="tech-ring-right stroke-emerald-500/15 fill-none stroke-[0.75] stroke-dasharray-[5,5]" />
          
          <g className="gear-medium filter drop-shadow-[0_0_3px_rgba(52,211,153,0.1)]">
            <path d={pathMediumTeeth} className="fill-none stroke-emerald-400/80 stroke-[1.75]" />
            <circle cx="158" cy="100" r="15" className="stroke-emerald-500/30 fill-none stroke-1.5" />
            <circle cx="158" cy="100" r="6" className="stroke-emerald-400 fill-none stroke-1.5" />
            {/* Triangular spokes */}
            <line x1="141" y1="100" x2="175" y2="100" className="stroke-emerald-500/40 stroke-[1.5]" />
            <line x1="158" y1="83" x2="158" y2="117" className="stroke-emerald-500/40 stroke-[1.5]" />
          </g>
        </g>

        {/* --- GEAR 3 (SMALL - TOP-LEFT) --- */}
        <g className="main-gear-group">
          <g className="gear-small filter drop-shadow-[0_0_2px_rgba(52,211,153,0.1)]">
            <path d={pathSmallTeeth} className="fill-none stroke-emerald-400/90 stroke-1.5" />
            <circle cx="100" cy="48" r="9" className="stroke-emerald-500/40 fill-none stroke-1" />
            <circle cx="100" cy="48" r="3" className="fill-emerald-400" />
            {/* Horizontal connection spokes */}
            <line x1="88" y1="48" x2="112" y2="48" className="stroke-emerald-500/40 stroke-[1]" />
            <line x1="100" y1="36" x2="100" y2="60" className="stroke-emerald-500/40 stroke-[1]" />
          </g>
        </g>

        {/* --- ORBIT SYSTEM --- */}
        <g className="orbit-dot">
          <circle cx="100" cy="100" r="76" className="stroke-emerald-500/5 fill-none stroke-[1] stroke-dasharray-[2,24]" />
          <circle cx="176" cy="100" r="3" className="fill-emerald-400 animate-pulse" />
        </g>
        
      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 2: Network of Nodes (People's Power)
// ==========================================
export function Slide2Network() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial spring scales for nodes
      gsap.from(".network-node", {
        scale: 0,
        opacity: 0,
        duration: 1.0,
        ease: "back.out(1.6)",
        stagger: {
          each: 0.1,
          from: "center"
        }
      });

      // 2. Connector lines drawing in
      gsap.from(".network-line", {
        strokeDasharray: "100",
        strokeDashoffset: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
        stagger: 0.05,
        delay: 0.4
      });

      // 3. Constant floating breathing motion for organic network feel
      gsap.utils.toArray<SVGElement>(".network-node").forEach((node, idx) => {
        gsap.to(node, {
          y: (idx % 2 === 0 ? "+=4" : "-=4"),
          x: (idx % 3 === 0 ? "+=3" : "-=3"),
          repeat: -1,
          yoyo: true,
          duration: 3 + (idx * 0.4),
          ease: "power1.inOut"
        });
      });

      // 3. Infinite running data packets (simulated by strokeDashoffset on neon layer)
      gsap.to(".network-pulse-line", {
        strokeDashoffset: -120,
        repeat: -1,
        duration: 4,
        ease: "none"
      });

      // 4. Subtle inner core glow pulsing
      gsap.to(".network-core-glow", {
        r: 16,
        opacity: 0.2,
        yoyo: true,
        repeat: -1,
        duration: 1.5,
        ease: "power1.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Coordinates matching central topology: Node points (cx, cy)
  const nodes = [
    { id: 'center', cx: 100, cy: 100, r: 8, label: 'C', color: 'text-emerald-400' },
    { id: 's1', cx: 50, cy: 68, r: 5, label: '1', color: 'text-teal-400' },
    { id: 's2', cx: 152, cy: 58, r: 5.5, label: '2', color: 'text-teal-400' },
    { id: 's3', cx: 162, cy: 132, r: 5, label: '3', color: 'text-teal-400' },
    { id: 's4', cx: 100, cy: 164, r: 6.5, label: '4', color: 'text-emerald-400' },
    { id: 's5', cx: 42, cy: 126, r: 5, label: '5', color: 'text-teal-400' },
  ];

  // Connection links to construct wire loops: [from, to] ids matching index positions
  const connections = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 0, to: 3 },
    { from: 0, to: 4 },
    { from: 0, to: 5 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
    { from: 5, to: 1 },
  ];

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Background decorative outer web halo */}
        <circle cx="100" cy="100" r="75" className="stroke-teal-500/10 fill-none stroke-[0.5] stroke-dasharray-[2,10]" />
        <circle cx="100" cy="100" r="88" className="stroke-emerald-500/5 fill-none stroke-[0.5]" />

        {/* 1. LAYER ONE: Static background lines */}
        <g>
          {connections.map((c, i) => {
            const start = nodes[c.from];
            const end = nodes[c.to];
            return (
              <line
                key={`bg-line-${i}`}
                x1={start.cx}
                y1={start.cy}
                x2={end.cx}
                y2={end.cy}
                strokeDasharray="100"
                strokeDashoffset="0"
                className="network-line stroke-emerald-950/50 stroke-[1]"
              />
            );
          })}
        </g>

        {/* 2. LAYER TWO: Animated neon active connection paths */}
        <g>
          {connections.map((c, i) => {
            const start = nodes[c.from];
            const end = nodes[c.to];
            // Compute line length roughly to set strokeDasharray
            const distance = Math.hypot(end.cx - start.cx, end.cy - start.cy);
            return (
              <line
                key={`glow-line-${i}`}
                x1={start.cx}
                y1={start.cy}
                x2={end.cx}
                y2={end.cy}
                strokeDasharray={`${distance * 0.15}, ${distance}`}
                strokeDashoffset={distance}
                className="network-pulse-line stroke-emerald-400 stroke-[1.5] opacity-80"
                style={{ strokeLinecap: 'round' }}
              />
            );
          })}
        </g>

        {/* 3. LAYER THREE: Core glow indicators under the nodes */}
        <circle cx="100" cy="100" r="10" className="network-core-glow fill-emerald-500/10 opacity-0" />

        {/* 4. LAYER FOUR: Scalable nodes with micro-labels */}
        <g>
          {nodes.map((node, i) => {
            return (
              <g key={`node-g-${node.id}`} className="network-node origin-center" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                {/* Node outer pulse border */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r + 2.5}
                  className={`fill-none stroke-current opacity-25 stroke-[1.5] ${node.color}`}
                />
                {/* Solid inner core dot */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r}
                  className={`fill-[#04091a] stroke-current stroke-2 ${node.color} filter drop-shadow-[0_0_3px_rgba(52,211,153,0.3)]`}
                />
                
                {/* Visual node design: Small core point in central node */}
                {node.id === 'center' && (
                  <circle cx={node.cx} cy={node.cy} r={2} className="fill-emerald-400" />
                )}
              </g>
            );
          })}
        </g>
        
      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 3: Secure Shield Scanner (Transparency)
// ==========================================
export function Slide3Shield() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Shield entry layout
      gsap.from(".shield-vector", {
        scale: 0.6,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.5)"
      });

      // 2. Infinite horizontal laser scanning loop
      gsap.to(".laser-line", {
        y: 122, // sweeps relative from top boundary (starts around y=44)
        repeat: -1,
        yoyo: true,
        duration: 2.2,
        ease: "power1.inOut"
      });

      // 3. Grid line overlays flickering/reacting to laser line
      gsap.to(".grid-layer", {
        opacity: 0.45,
        stagger: {
          each: 0.15,
          yoyo: true,
          repeat: -1
        },
        duration: 0.8,
        ease: "sine.inOut"
      });

      // 4. Concentric secure radar pulse rings back in Z-dimension
      gsap.fromTo(".radar-arc", 
        { r: 25, opacity: 0.75, strokeWidth: 2 },
        { r: 84, opacity: 0, strokeWidth: 0.25, repeat: -1, duration: 2.5, ease: "power2.out", stagger: 0.8 }
      );

      // Checkmark illustration drawing animation
      const path = containerRef.current?.querySelector('.checkmark-path');
      if (path) {
        const length = (path as SVGPathElement).getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, { strokeDashoffset: 0, duration: 1.2, delay: 0.6, ease: "power2.out" });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-cyan-400 select-none">
        
        {/* --- RADAR WAVE SYSTEM IN BACKGROUND --- */}
        <g>
          <circle cx="100" cy="105" r="25" className="radar-arc stroke-cyan-500/30 fill-none" />
          <circle cx="100" cy="105" r="25" className="radar-arc stroke-cyan-500/20 fill-none" />
          <circle cx="100" cy="105" r="25" className="radar-arc stroke-cyan-500/10 fill-none" />
        </g>
        
        {/* Tech decorative coordinate points and crosshairs */}
        <line x1="10" y1="20" x2="25" y2="20" className="stroke-cyan-500/20 stroke-1" />
        <line x1="10" y1="20" x2="10" y2="35" className="stroke-cyan-500/20 stroke-1" />
        
        <line x1="190" y1="20" x2="175" y2="20" className="stroke-cyan-500/20 stroke-1" />
        <line x1="190" y1="20" x2="190" y2="35" className="stroke-cyan-500/20 stroke-1" />

        {/* --- SHIELD VECTOR DESIGN --- */}
        <g className="shield-vector origin-center filter drop-shadow-[0_0_15px_rgba(34,211,238,0.15)]" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          {/* External decorative futuristic outline shield */}
          <path 
            d="M 100 40 L 146 40 C 146 102, 134 153, 100 174 C 66 153, 54 102, 54 40 Z" 
            className="fill-[#020613]/85 stroke-cyan-500/30 stroke-[1.5]" 
          />
          
          {/* Glowing cyber grid pattern inside shield */}
          <path 
            d="M 100 40 L 146 40 C 146 102, 134 153, 100 174 C 66 153, 54 102, 54 40 Z" 
            className="fill-none stroke-cyan-500/5 stroke-2 stroke-dasharray-[3,3]" 
          />
          
          {/* Inner core primary security shield */}
          <path 
            d="M 100 48 L 138 48 C 138 98, 128 140, 100 160 C 72 140, 62 98, 62 48 Z" 
            className="fill-[#03091f]/90 stroke-cyan-400 stroke-2" 
          />

          {/* Grid lines inside the inner core block */}
          <g className="grid-layer opacity-20">
            <line x1="80" y1="65" x2="120" y2="65" className="stroke-cyan-400 stroke-[0.5]" />
            <line x1="72" y1="85" x2="128" y2="85" className="stroke-cyan-400 stroke-[0.5]" />
            <line x1="68" y1="105" x2="132" y2="105" className="stroke-cyan-400 stroke-[0.5]" />
            <line x1="72" y1="125" x2="128" y2="125" className="stroke-cyan-400 stroke-[0.5]" />
            
            <line x1="100" y1="48" x2="100" y2="159" className="stroke-cyan-400 stroke-[0.5]" />
          </g>

          {/* Centerpiece design: Beautiful Glowing Checkmark for verified accuracy */}
          <path
            d="M 82 102 L 94 114 L 118 84"
            className="checkmark-path fill-none stroke-emerald-400 stroke-[3.5]"
            style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
          />
          
        </g>
        
        {/* --- HORIZONTAL SCANNING LASER BAR --- */}
        <g className="laser-line" style={{ transform: 'translateY(44px)' }}>
          {/* Glowing ambient scan halo beam */}
          <line x1="45" y1="0" x2="155" y2="0" className="stroke-cyan-400/25 stroke-[6]" style={{ strokeLinecap: 'round' }} />
          {/* Core high-intensity laser trigger point line */}
          <line x1="48" y1="0" x2="152" y2="0" className="stroke-cyan-300 stroke-[1.5]" style={{ strokeLinecap: 'round' }} />
          {/* Laser left-end target element */}
          <circle cx="48" cy="0" r="2.5" className="fill-cyan-300 filter drop-shadow-[0_0_2px_#22d3ee]" />
          {/* Laser right-end target element */}
          <circle cx="152" cy="0" r="2.5" className="fill-cyan-300 filter drop-shadow-[0_0_2px_#22d3ee]" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 4: Glowing Diamond Crystal (Real Ownership)
// ==========================================
export function Slide4Diamond() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial spring layout
      gsap.from(".diamond-group", {
        scale: 0.1,
        opacity: 0,
        duration: 1.4,
        ease: "back.out(1.2)"
      });

      // 2. Double-axis floating rotation & hover motion (simulating premium 3D crystal weight)
      gsap.to(".diamond-group", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 3.5,
        ease: "power1.inOut"
      });

      gsap.to(".diamond-group", {
        rotationY: "12",
        rotationX: "-6",
        repeat: -1,
        yoyo: true,
        duration: 4.5,
        ease: "sine.inOut"
      });

      // 3. Independent face shimmer looping (giving high-end jewel sparkle reflection)
      gsap.to(".facet-shimmer-fast", {
        opacity: 0.85,
        yoyo: true,
        repeat: -1,
        duration: 1.4,
        ease: "power1.inOut",
        stagger: 0.25
      });

      gsap.to(".facet-shimmer-slow", {
        opacity: 0.6,
        yoyo: true,
        repeat: -1,
        duration: 2.2,
        ease: "sine.inOut",
        stagger: 0.4
      });

      // 4. Sparkle loops: twinkle and rotate
      const sparkles = gsap.utils.toArray<SVGElement>(".crystal-sparkle");
      sparkles.forEach((s, idx) => {
        gsap.fromTo(s, 
          { scale: 0, opacity: 0, rotation: 0 },
          { 
            scale: 1, 
            opacity: 1, 
            rotation: 180,
            repeat: -1, 
            yoyo: true, 
            duration: 1.2 + (idx * 0.3), 
            delay: idx * 0.4, 
            ease: "power2.inOut" 
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden" style={{ perspective: '600px' }}>
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-indigo-400 select-none">
        
        {/* Ambient energy concentric circular glow contours */}
        <circle cx="100" cy="100" r="54" className="stroke-indigo-500/5 fill-none stroke-[1] stroke-dasharray-[25,2]" />
        <circle cx="100" cy="100" r="74" className="stroke-indigo-500/5 fill-none stroke-[0.5]" />

        {/* --- GEOMETRIC DIAMOND ASSEMBLY --- */}
        <g className="diamond-group origin-center" style={{ transformBox: 'fill-box', transformOrigin: 'center', style: { transformStyle: 'preserve-3d' } as any }}>
          
          {/* Base bottom drop radial glow backup */}
          <polygon points="100,150 148,95 100,60 52,95" className="fill-indigo-500/5 stroke-none" />

          {/* FACET PLATES (Using math coordinates centered at (100, 102)) */}
          
          {/* 1. Face upper shelf facets */}
          <polygon points="80,65 120,65 110,80 90,80" className="facet-shimmer-fast fill-indigo-400/25 stroke-indigo-400/60 stroke-[1.5]" />
          <polygon points="80,65 90,80 58,95" className="facet-shimmer-slow fill-indigo-500/15 stroke-indigo-400/50 stroke-[1]" />
          <polygon points="120,65 110,80 142,95" className="facet-shimmer-slow fill-indigo-600/25 stroke-indigo-400/50 stroke-[1]" />

          {/* 2. Face mid triangle row (central facet clusters) */}
          <polygon points="90,80 110,80 100,105" className="facet-shimmer-fast fill-indigo-300/40 stroke-indigo-300/80 stroke-[1.5]" />
          <polygon points="90,80 58,95 100,105" className="facet-shimmer-slow fill-indigo-500/30 stroke-indigo-400/50 stroke-[1]" />
          <polygon points="110,80 142,95 100,105" className="facet-shimmer-slow fill-indigo-600/35 stroke-indigo-400/50 stroke-[1]" />

          {/* 3. Drop bottom facets (creating length/facet complexity) */}
          <polygon points="100,105 58,95 100,148" className="facet-shimmer-fast fill-indigo-500/20 stroke-indigo-400/60 stroke-[1.5]" />
          <polygon points="100,105 142,95 100,148" className="facet-shimmer-slow fill-indigo-600/40 stroke-indigo-400/60 stroke-[1.5]" />

          {/* Core crystal shine central accent lines */}
          <line x1="100" y1="65" x2="100" y2="148" className="stroke-indigo-300/35 stroke-[1]" />

        </g>

        {/* --- PRECISION VECTOR SPARKLERS --- */}
        
        {/* Sparkle 1 (Top-Left) */}
        <g className="crystal-sparkle origin-center" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <path 
            d="M 52 50 C 52 50 52 55 57 55 C 52 55 52 60 52 60 C 52 60 52 55 47 55 C 52 55 52 50 52 50 Z" 
            className="fill-cyan-300 filter drop-shadow-[0_0_2px_#67e8f9]" 
          />
        </g>

        {/* Sparkle 2 (Lower-Right) */}
        <g className="crystal-sparkle origin-center" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <path 
            d="M 154 135 C 154 135 154 139 158 139 C 154 139 154 143 154 143 C 154 143 154 139 150 139 C 154 139 154 135 154 135 Z" 
            className="fill-indigo-300 filter drop-shadow-[0_0_2px_#a5b4fc]" 
          />
        </g>

        {/* Sparkle 3 (Top-Right Micro) */}
        <g className="crystal-sparkle origin-center" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <path 
            d="M 142 45 C 142 45 142 48 145 48 C 142 48 142 51 142 51 C 142 51 142 48 139 48 C 142 48 142 45 142 45 Z" 
            className="fill-purple-300" 
          />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 5: Interconnected Blockchain Blocks
// ==========================================
export function Slide5Blockchain() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Flowing energy streams along the decentralised network
      gsap.fromTo(".gsap-new-mesh-active", 
        { strokeDashoffset: 40 },
        { strokeDashoffset: 0, duration: 2.5, repeat: -1, ease: 'none' }
      );

      // 2. Dissolving central monolithic shards drift apart and spin away slowly
      gsap.to(".shatter-shard", {
        x: (index) => {
          const angles = [-15, 12, -22, 18, 25, -10];
          return angles[index % angles.length];
        },
        y: (index) => {
          const angles = [-12, -18, 15, 20, -10, 22];
          return angles[index % angles.length];
        },
        rotation: (index) => (index % 2 === 0 ? 35 : -35),
        opacity: 0.15,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });

      // 3. Spikes and dissolved tiny particles floating upward
      gsap.to(".sparkle", {
        y: "-=8",
        x: (index) => (index % 2 === 0 ? "+=3" : "-=3"),
        opacity: 0.1,
        repeat: -1,
        duration: 2.2,
        ease: "sine.inOut"
      });

      // 4. Mesh network nodes pulse beautifully
      gsap.fromTo(".gsap-new-mesh circle", 
        { opacity: 0.5, scale: 0.9 },
        { 
          opacity: 1, 
          scale: 1.2, 
          duration: 1.5, 
          repeat: -1, 
          yoyo: true, 
          stagger: { each: 0.1, from: "center" }, 
          ease: "power1.inOut" 
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center p-2 rounded-3xl overflow-hidden select-none">
      <svg viewBox="0 0 100 100" className="w-[180px] h-[180px] select-none">
        <defs>
          {/* Ambient spatial shift glow gradient */}
          <radialGradient id="shiftGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#10b981" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          
          {/* Mesh connection color gradient */}
          <linearGradient id="meshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer ambient spectrum glow */}
        <circle cx="50" cy="50" r="48" fill="url(#shiftGlow)" />

        {/* Static background mesh connecting lines */}
        <g className="gsap-mesh-flow" fill="none" stroke="url(#meshGradient)" strokeWidth="0.32" strokeLinecap="round">
          {/* Outer edge polygonal lines */}
          <path d="M15,15 L50,10" />
          <path d="M50,10 L85,15" />
          <path d="M85,15 L90,50" />
          <path d="M90,50 L85,85" />
          <path d="M85,85 L50,90" />
          <path d="M50,90 L15,85" />
          <path d="M15,85 L10,50" />
          <path d="M10,50 L15,15" />

          {/* Radial expansion mesh connectors */}
          <path d="M15,15 L30,30" />
          <path d="M50,10 L50,25" />
          <path d="M85,15 L70,30" />
          <path d="M90,50 L75,50" />
          <path d="M85,85 L70,70" />
          <path d="M50,90 L50,75" />
          <path d="M15,85 L30,70" />
          <path d="M10,50 L25,50" />

          {/* Inner ring P2P connections */}
          <path d="M30,30 L50,25" />
          <path d="M50,25 L70,30" />
          <path d="M70,30 L75,50" />
          <path d="M75,50 L70,70" />
          <path d="M70,70 L50,75" />
          <path d="M50,75 L30,70" />
          <path d="M30,70 L25,50" />
          <path d="M25,50 L30,30" />

          {/* Central diamond links */}
          <path d="M25,50 L50,25" />
          <path d="M50,25 L75,50" />
          <path d="M75,50 L50,75" />
          <path d="M50,75 L25,50" />
        </g>

        {/* Running pulse wires mapped on top of mesh structure */}
        <g className="gsap-new-mesh-active" fill="none" stroke="#10b981" strokeWidth="0.5" strokeLinecap="round" style={{ strokeDasharray: '5, 15' }}>
          <path d="M15,15 L50,10 L85,15 L90,50 L85,85 L50,90 L15,85 L10,50 Z" />
          <path d="M30,30 L50,25 L70,30 L75,50 L70,70 L50,75 L30,70 L25,50 Z" />
          <path d="M25,50 L50,25 L75,50 L50,75 Z" />
        </g>

        {/* Shattering Monolithic Fortress Shards dissolving out of central coordinate (50, 50) */}
        <g className="gsap-old-shatter">
          {/* Fragmented Top wall projection elements */}
          <path d="M48,34 L43,37 L49,42 L52,38 Z" fill="#475569" stroke="#94A3B8" strokeWidth="0.2" className="shatter-shard" />
          <path d="M52,36 L61,41 L56,45 L48,40 Z" fill="#334155" stroke="#64748B" strokeWidth="0.2" className="shatter-shard" />
          
          {/* Fragmented Left wall projection elements */}
          <path d="M35,43 L42,46 L40,54 L32,50 Z" fill="#1E293B" stroke="#334155" strokeWidth="0.2" className="shatter-shard" />
          <path d="M41,48 L48,51 L48,57 L41,54 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="0.2" className="shatter-shard" />

          {/* Fragmented Right wall projection elements */}
          <path d="M52,50 L60,45 L62,53 L54,58 Z" fill="#0F172A" stroke="#1E293B" strokeWidth="0.2" className="shatter-shard" />
          <path d="M49,55 L56,51 L58,61 L49,64 Z" fill="#1E293B" stroke="#334155" strokeWidth="0.2" className="shatter-shard" />

          {/* Dissolving/escaping sparks of concentrated old value */}
          <circle cx="45" cy="42" r="0.6" fill="#F59E0B" className="sparkle" />
          <circle cx="55" cy="46" r="0.8" fill="#F59E0B" className="sparkle" />
          <circle cx="39" cy="51" r="0.5" fill="#F59E0B" className="sparkle" />
          <circle cx="58" cy="54" r="0.7" fill="#F59E0B" className="sparkle" />
          <circle cx="48" cy="62" r="0.6" fill="#F59E0B" className="sparkle" />
        </g>

        {/* Brilliant, glowing nodes representing the new peer-to-peer decentralized mesh network */}
        <g className="gsap-new-mesh">
          {/* Middle Ring Node Layer */}
          <circle cx="30" cy="30" r="1.5" fill="#10B981" />
          <circle cx="70" cy="30" r="1.5" fill="#06B6D4" />
          <circle cx="30" cy="70" r="1.5" fill="#06B6D4" />
          <circle cx="70" cy="70" r="1.5" fill="#10B981" />
          <circle cx="50" cy="25" r="1.5" fill="#3B82F6" />
          <circle cx="25" cy="50" r="1.5" fill="#10B981" />
          <circle cx="75" cy="50" r="1.5" fill="#10B981" />
          <circle cx="50" cy="75" r="1.5" fill="#3B82F6" />

          {/* Outer Ring Node Layer */}
          <circle cx="15" cy="15" r="1.2" fill="#06B6D4" />
          <circle cx="85" cy="15" r="1.2" fill="#10B981" />
          <circle cx="15" cy="85" r="1.2" fill="#10B981" />
          <circle cx="85" cy="85" r="1.2" fill="#06B6D4" />
          <circle cx="50" cy="10" r="1.2" fill="#3B82F6" />
          <circle cx="10" cy="50" r="1.2" fill="#10B981" />
          <circle cx="90" cy="50" r="1.2" fill="#10B981" />
          <circle cx="50" cy="90" r="1.2" fill="#3B82F6" />
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 6: Bitcoin (Gold Digital Coin)
// ==========================================
export function Slide6Bitcoin() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Vertical float animation of the coin
      gsap.to(".btc-coin-group", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "power1.inOut"
      });

      // 2. Slow rotation of internal geometric pattern
      gsap.to(".btc-rotor", {
        rotation: 360,
        transformOrigin: "100px 100px",
        repeat: -1,
        duration: 15,
        ease: "none"
      });

      // 3. Floating background nodes (orbit & fade)
      const btcNodes = gsap.utils.toArray<SVGElement>(".btc-node");
      btcNodes.forEach((node, i) => {
        gsap.to(node, {
          y: (i % 2 === 0 ? "-=6" : "+=6"),
          x: (i % 3 === 0 ? "+=5" : "-=5"),
          opacity: 0.3 + (i * 0.15),
          repeat: -1,
          yoyo: true,
          duration: 2 + i * 0.5,
          ease: "sine.inOut"
        });
      });

      // 4. Subtle scale pulse for outer active ring
      gsap.to(".btc-pulse-ring", {
        scale: 1.08,
        opacity: 0.1,
        transformOrigin: "100px 100px",
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "power1.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-amber-500 select-none">
        {/* Ambient surrounding halo */}
        <circle cx="100" cy="100" r="70" className="btc-pulse-ring stroke-amber-500/25 fill-none stroke-[1.5] stroke-dasharray-[12,4]" />
        
        {/* Background circuit lines */}
        <g className="opacity-15">
          <line x1="100" y1="15" x2="100" y2="40" className="stroke-amber-400 stroke-1" />
          <line x1="100" y1="160" x2="100" y2="185" className="stroke-amber-400 stroke-1" />
          <line x1="15" y1="100" x2="40" y2="100" className="stroke-amber-400 stroke-1" />
          <line x1="160" y1="100" x2="185" y2="100" className="stroke-amber-400 stroke-1" />
        </g>

        {/* --- FLOATING COIN STRUCTURE --- */}
        <g className="btc-coin-group origin-center">
          {/* Inner rotor pattern */}
          <g className="btc-rotor origin-center">
            <circle cx="100" cy="100" r="54" className="stroke-amber-500/15 fill-none stroke-[0.75] stroke-dasharray-[3,3]" />
            <path d="M 100 46 L 100 52 M 100 148 L 100 154 M 46 100 L 52 100 M 148 100 L 154 100" className="stroke-amber-500/45 stroke-[1.5]" />
            <polygon points="100,48 136,64 152,100 136,136 100,152 64,136 48,100 64,64" className="stroke-amber-500/10 fill-none stroke-[0.5]" />
          </g>

          {/* Solid premium copper/gold colored outer coin layer */}
          <circle cx="100" cy="100" r="48" className="fill-[#050b1a]/95 stroke-amber-500 stroke-[2.5] filter drop-shadow-[0_0_12px_rgba(245,158,11,0.25)]" />
          <circle cx="100" cy="100" r="41" className="stroke-amber-400/30 fill-none stroke-[1.5] stroke-dasharray-[2,4]" />

          {/* Central iconic physical Bitcoin 'B' logo design */}
          <g className="fill-amber-400 filter drop-shadow-[0_0_5px_rgba(245,158,11,0.4)]">
            {/* Upper vertical tabs */}
            <rect x="94" y="74" width="4" height="6" rx="1" />
            <rect x="102" y="74" width="4" height="6" rx="1" />
            {/* Lower vertical tabs */}
            <rect x="94" y="120" width="4" height="6" rx="1" />
            <rect x="102" y="120" width="4" height="6" rx="1" />
            {/* Main B structure */}
            <path d="M 88 80 L 105 80 C 111 80, 115 83, 115 89 C 115 94, 111 98, 105 98 L 88 98 Z M 88 98 L 107 98 C 113 98, 117 101, 117 108 C 117 115, 113 118, 107 118 L 88 118 Z" />
            {/* Left anchor spine */}
            <rect x="84" y="80" width="4" height="38" rx="1" />
            {/* Inner holes to give the genuine B letter structure */}
            <path d="M 94 86 H 104 C 107 86, 109 88, 109 91 C 109 94, 107 96, 104 96 H 94 Z" className="fill-[#050b1a]" />
            <path d="M 94 104 H 106 C 109 104, 111 106, 111 109 C 111 112, 109 114, 106 114 H 94 Z" className="fill-[#050b1a]" />
          </g>
        </g>

        {/* --- DYNAMIC AMBIENT CHIPS/NODES --- */}
        <circle cx="45" cy="50" r="3.5" className="btc-node fill-teal-400 filter drop-shadow-[0_0_2px_#2dd4bf] opacity-80" />
        <circle cx="152" cy="55" r="4" className="btc-node fill-amber-300 filter drop-shadow-[0_0_2px_rgba(245,158,11,0.5)] opacity-90" />
        <circle cx="36" cy="135" r="3" className="btc-node fill-amber-300 filter drop-shadow-[0_0_2px_rgba(245,158,11,0.5)] opacity-70" />
        <circle cx="162" cy="142" r="3" className="btc-node fill-teal-400 filter drop-shadow-[0_0_2px_#2dd4bf] opacity-60" />

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 7: Smart Contract (Processor Microchip)
// ==========================================
export function Slide7SmartContract() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Microchip breathing motion
      gsap.to(".chip-core", {
        scale: 1.05,
        transformOrigin: "100px 100px",
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: "power1.inOut"
      });

      // 2. Pulse running streams along the circuit pathways
      gsap.to(".circuit-stream", {
        strokeDashoffset: -50,
        repeat: -1,
        duration: 2,
        ease: "none"
      });

      // 3. Dynamic micro pin flickers around the chip edges
      gsap.to(".chip-pin", {
        opacity: 0.25,
        stagger: {
          each: 0.1,
          repeat: -1,
          yoyo: true
        },
        duration: 0.6,
        ease: "sine.inOut"
      });

      // 4. Center data register core blinking LEDs
      gsap.to(".data-glow-point", {
        opacity: 0.2,
        stagger: {
          each: 0.2,
          repeat: -1,
          yoyo: true
        },
        duration: 0.4
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-cyan-400 select-none">
        
        {/* --- CIRCUIT NETWORK LINES (BACKGROUND) --- */}
        <g>
          {/* Main system buses */}
          <path d="M 40 40 L 68 68 M 160 40 L 132 68 M 40 160 L 68 132 M 160 160 L 132 132" className="stroke-cyan-500/20 stroke-1.5" />
          <path d="M 100 20 L 100 55 M 100 145 L 100 180 M 20 100 L 55 100 M 145 100 L 180 100" className="stroke-cyan-500/20 stroke-1.5" />
          
          {/* Animated pulsing data lines */}
          <path d="M 40 40 L 68 68" strokeDasharray="4, 12" className="circuit-stream stroke-cyan-400 stroke-2" />
          <path d="M 160 160 L 132 132" strokeDasharray="4, 12" className="circuit-stream stroke-indigo-400 stroke-2" />
          <path d="M 20 100 L 55 100" strokeDasharray="6, 10" className="circuit-stream stroke-cyan-400 stroke-1.5" />
          <path d="M 180 100 L 145 100" strokeDasharray="6, 10" className="circuit-stream stroke-indigo-400 stroke-1.5" />
        </g>

        {/* --- MICROCHIP CPU PACKAGING --- */}
        <g className="chip-core origin-center filter drop-shadow-[0_0_12px_rgba(34,211,238,0.2)]">
          {/* CPU Outer Heatspreader Substrate */}
          <rect x="58" y="58" width="84" height="84" rx="10" className="fill-[#03091e] stroke-cyan-500/40 stroke-2" />
          {/* Shiny inner metallic core */}
          <rect x="68" y="68" width="64" height="64" rx="6" className="fill-[#04112e] stroke-cyan-400 stroke-2" />

          {/* Inner high-speed GPU/Alu crystal die */}
          <rect x="80" y="80" width="40" height="40" rx="3" className="fill-[#02050e] stroke-cyan-300 stroke-[1.5]" />

          {/* Micro Led Registers inside the main Core */}
          <g>
            <circle cx="89" cy="89" r="2.5" className="data-glow-point fill-cyan-400" />
            <circle cx="111" cy="89" r="2.5" className="data-glow-point fill-indigo-400" />
            <circle cx="89" cy="111" r="2.5" className="data-glow-point fill-purple-400" />
            <circle cx="111" cy="111" r="2.5" className="data-glow-point fill-emerald-400" />
            
            <line x1="94" y1="100" x2="106" y2="100" className="stroke-indigo-400/40 stroke-1 stroke-dasharray-[2,2]" />
            <line x1="100" y1="94" x2="100" y2="106" className="stroke-indigo-400/40 stroke-1 stroke-dasharray-[2,2]" />
          </g>

          {/* --- EXTERNAL METAL CHIP PINS --- */}
          {/* Top Pins */}
          <g className="chip-pin">
            <line x1="72" y1="58" x2="72" y2="52" className="stroke-cyan-400 stroke-2" />
            <line x1="86" y1="58" x2="86" y2="52" className="stroke-cyan-400 stroke-2" />
            <line x1="100" y1="58" x2="100" y2="52" className="stroke-cyan-400 stroke-2" />
            <line x1="114" y1="58" x2="114" y2="52" className="stroke-cyan-400 stroke-2" />
            <line x1="128" y1="58" x2="128" y2="52" className="stroke-cyan-400 stroke-2" />
          </g>
          {/* Bottom Pins */}
          <g className="chip-pin">
            <line x1="72" y1="142" x2="72" y2="148" className="stroke-cyan-400 stroke-2" />
            <line x1="86" y1="142" x2="86" y2="148" className="stroke-cyan-400 stroke-2" />
            <line x1="100" y1="142" x2="100" y2="148" className="stroke-cyan-400 stroke-2" />
            <line x1="114" y1="142" x2="114" y2="148" className="stroke-cyan-400 stroke-2" />
            <line x1="128" y1="142" x2="128" y2="148" className="stroke-cyan-400 stroke-2" />
          </g>
          {/* Left Pins */}
          <g className="chip-pin">
            <line x1="58" y1="72" x2="52" y2="72" className="stroke-cyan-400 stroke-2" />
            <line x1="58" y1="86" x2="52" y2="86" className="stroke-cyan-400 stroke-2" />
            <line x1="58" y1="100" x2="52" y2="100" className="stroke-cyan-400 stroke-2" />
            <line x1="58" y1="114" x2="52" y2="114" className="stroke-cyan-400 stroke-2" />
            <line x1="58" y1="128" x2="52" y2="128" className="stroke-cyan-400 stroke-2" />
          </g>
          {/* Right Pins */}
          <g className="chip-pin">
            <line x1="142" y1="72" x2="148" y2="72" className="stroke-cyan-400 stroke-2" />
            <line x1="142" y1="86" x2="148" y2="86" className="stroke-cyan-400 stroke-2" />
            <line x1="142" y1="100" x2="148" y2="100" className="stroke-cyan-400 stroke-2" />
            <line x1="142" y1="114" x2="148" y2="114" className="stroke-cyan-400 stroke-2" />
            <line x1="142" y1="128" x2="148" y2="128" className="stroke-cyan-400 stroke-2" />
          </g>
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 8: 3 Interlocking Gears (Decentralized Automation)
// ==========================================
export function Slide8Decentralized() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scale entry for gears
      gsap.from(".automation-gear-group", {
        scale: 0.2,
        opacity: 0,
        duration: 1.3,
        ease: "back.out(1.3)",
        stagger: 0.12
      });

      // 2. Main Center-Large Gear (teeth = 12): Clockwise
      gsap.to(".auto-gear-large", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 10,
        ease: "none"
      });

      // 3. Medium Left Gear (teeth = 8): Counter-clockwise (Ratio = 12/8 = 1.5x speed)
      gsap.to(".auto-gear-medium", {
        rotation: -540,
        svgOrigin: "49 100",
        repeat: -1,
        duration: 10,
        ease: "none"
      });

      // 4. Small Top Gear (teeth = 6): Counter-clockwise (Ratio = 12/6 = 2.0x speed)
      // Rotates counter-clockwise
      gsap.to(".auto-gear-small", {
        rotation: -720,
        svgOrigin: "100 55",
        repeat: -1,
        duration: 10,
        ease: "none"
      });

      // 5. Ambient glowing background node wave pulse
      gsap.to(".automation-glow", {
        scale: 1.15,
        opacity: 0.25,
        svgOrigin: "100 100",
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "power1.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Compute our procedural gear teeth meshes
  const bigPath = getGearTeethPath(100, 100, 33, 27, 12);
  const midPath = getGearTeethPath(49, 100, 24, 18, 8);
  const smallPath = getGearTeethPath(100, 55, 18, 12, 6);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-pink-500 select-none">
        
        {/* Ambient energy background */}
        <circle cx="100" cy="100" r="75" className="automation-glow fill-[#ff2e93]/5 stroke-pink-500/5 stroke-1" />
        
        {/* --- GEAR A (LARGE - CENTRAL) --- */}
        <g className="automation-gear-group">
          <g className="auto-gear-large filter drop-shadow-[0_0_8px_rgba(236,72,153,0.3)]">
            <path d={bigPath} className="fill-none stroke-pink-500 stroke-[2]" />
            <circle cx="100" cy="100" r="18" className="stroke-pink-400/50 fill-[#030612]/90 stroke-[1.5]" />
            <circle cx="100" cy="100" r="6" className="stroke-pink-500 fill-none stroke-[2]" />
            {/* Triangular spokes lines */}
            <line x1="84" y1="100" x2="116" y2="100" className="stroke-pink-500/50 stroke-1.5" />
            <line x1="100" y1="84" x2="100" y2="116" className="stroke-pink-500/50 stroke-1.5" />
          </g>
        </g>

        {/* --- GEAR B (MEDIUM - LEFT INTERMUTED) --- */}
        <g className="automation-gear-group">
          <g className="auto-gear-medium filter drop-shadow-[0_0_6px_rgba(168,85,247,0.25)]">
            <path d={midPath} className="fill-none stroke-purple-500 stroke-[1.75]" />
            <circle cx="49" cy="100" r="12" className="stroke-purple-400/50 fill-[#030612]/90 stroke-1" />
            <circle cx="49" cy="100" r="4" className="fill-purple-500" />
            <line x1="39" y1="100" x2="59" y2="100" className="stroke-purple-500/40 stroke-1" />
            <line x1="49" y1="90" x2="49" y2="110" className="stroke-purple-500/40 stroke-1" />
          </g>
        </g>

        {/* --- GEAR C (SMALL - TOP INTERMUTED) --- */}
        <g className="automation-gear-group">
          <g className="auto-gear-small filter drop-shadow-[0_0_4px_rgba(236,72,153,0.2)]">
            <path d={smallPath} className="fill-none stroke-pink-400 stroke-1.5" />
            <circle cx="100" cy="55" r="8" className="stroke-pink-500/40 fill-[#030612]/95 stroke-[0.75]" />
            <circle cx="100" cy="55" r="2.5" className="fill-pink-400" />
          </g>
        </g>

        {/* Outer Tech Decorative Data Loop */}
        <circle cx="100" cy="100" r="84" className="stroke-pink-500/10 fill-none stroke-[0.5] stroke-dasharray-[2,18]" />
        
      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 9: Ethereum (Faceted Floating Octahedron)
// ==========================================
export function Slide9Ethereum() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Floating animation
      gsap.to(".eth-crystal-group", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 3.2,
        ease: "power1.inOut"
      });

      // 2. Slow rotation in pseudo 3D space
      gsap.to(".eth-crystal-group", {
        rotationY: "15",
        rotationX: "-5",
        transformOrigin: "100px 100px",
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut"
      });

      // 3. Staggered shimmering for diamond facets
      gsap.to(".eth-facet-glow", {
        opacity: 0.9,
        yoyo: true,
        repeat: -1,
        duration: 1.5,
        stagger: 0.2,
        ease: "power1.inOut"
      });

      // 4. Energy rings orbiting underneath
      gsap.to(".eth-orbit-ring", {
        rotation: 360,
        transformOrigin: "100px 100px",
        repeat: -1,
        duration: 8,
        ease: "none"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden" style={{ perspective: '500px' }}>
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-purple-400 select-none">
        
        {/* Orbital tech ring */}
        <g className="eth-orbit-ring opacity-25">
          <ellipse cx="100" cy="148" rx="64" ry="12" className="stroke-indigo-400 fill-none stroke-[0.75] stroke-dasharray-[4,8]" />
          <circle cx="44" cy="144" r="2.5" className="fill-indigo-300 filter drop-shadow-[0_0_2px_#818cf8]" />
          <circle cx="156" cy="152" r="2" className="fill-purple-300" />
        </g>

        {/* Ambient background energy wave */}
        <circle cx="100" cy="100" r="64" className="stroke-purple-500/5 fill-none stroke-[0.5]" />

        {/* --- GEOMETRIC ETHEREUM ASSEMBLY --- */}
        <g className="eth-crystal-group origin-center" style={{ transformBox: 'fill-box', transformOrigin: 'center', style: { transformStyle: 'preserve-3d' } as any }}>
          
          {/* Base bottom drop drop glow */}
          <polygon points="100,154 132,100 100,116 68,100" className="fill-purple-500/5 stroke-none" />

          {/* FACET PLATES (characteristic split Ethereum diamond shape) */}
          
          {/* TOP PYRAMID OVERLAY */}
          {/* Left Upper Face */}
          <polygon points="100,42 68,100 100,115" className="eth-facet-glow fill-purple-400/20 stroke-purple-400/75 stroke-[1]" />
          {/* Right Upper Face */}
          <polygon points="100,42 132,100 100,115" className="eth-facet-glow fill-indigo-500/35 stroke-indigo-400/75 stroke-[1]" />
          {/* Back Left Upper Face (shadowed) */}
          <polygon points="100,42 68,100 84,80" className="fill-purple-900/10 stroke-purple-500/20 stroke-[0.5]" />
          {/* Back Right Upper Face (shadowed) */}
          <polygon points="100,42 132,100 116,80" className="fill-indigo-950/20 stroke-indigo-500/20 stroke-[0.5]" />

          {/* Gap Horizontal Split Accent Line */}
          <polyline points="68,100 100,115 132,100" className="stroke-[#02050c] stroke-2 fill-none" />

          {/* BOTTOM PYRAMID OVERLAY */}
          {/* Left Lower Face */}
          <polygon points="100,158 68,104 100,120" className="eth-facet-glow fill-purple-500/30 stroke-purple-400/75 stroke-[1]" />
          {/* Right Lower Face */}
          <polygon points="100,158 132,104 100,120" className="eth-facet-glow fill-indigo-600/40 stroke-indigo-400/75 stroke-[1]" />

          {/* Core crystal shine central splits */}
          <line x1="100" y1="42" x2="100" y2="158" className="stroke-indigo-300/30 stroke-[1]" />

        </g>

        {/* Floating magic spark particles */}
        <g className="opacity-70">
          <circle cx="50" cy="60" r="1.5" className="fill-purple-400 animate-ping" />
          <circle cx="155" cy="70" r="1.5" className="fill-indigo-400 animate-ping" style={{ animationDelay: '1s' }} />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 10: Proof of Work vs Proof of Stake
// ==========================================
export function Slide10Miners() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. PoW Flame (High Energy) Flicker
      gsap.to(".pow-flicker", {
        scaleY: 1.1,
        skewX: 2,
        opacity: 0.9,
        transformOrigin: "60px 135px",
        repeat: -1,
        yoyo: true,
        duration: 0.15,
        ease: "bounce.out"
      });

      // 2. PoW sparks rising and burning out
      const sparks = gsap.utils.toArray<SVGElement>(".pow-spark");
      sparks.forEach((spark, i) => {
        gsap.fromTo(spark,
          { y: 120, x: 50 + (i * 6), scale: 1, opacity: 0.9 },
          {
            y: 50,
            x: 45 + (Math.sin(i) * 12),
            scale: 0.1,
            opacity: 0,
            repeat: -1,
            duration: 1.2 + (i * 0.25),
            ease: "power1.out"
          }
        );
      });

      // 3. PoS Leaf Breathing (Eco-friendly, Clean)
      gsap.to(".pos-breath", {
        scale: 1.05,
        transformOrigin: "140px 135px",
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: "sine.inOut"
      });

      // 4. Green energy particles floating up slowly
      const greenNodes = gsap.utils.toArray<SVGElement>(".pos-eco-node");
      greenNodes.forEach((node, i) => {
        // Floating up and scaling
        gsap.fromTo(node,
          { y: 130, x: 135 + (i * 5), scale: 0.5 },
          {
            y: 40,
            x: 140 + (i * 3),
            scale: 1.1,
            repeat: -1,
            duration: 2.2 + (i * 0.35),
            ease: "sine.inOut"
          }
        );
        // Fading in and out independently
        gsap.fromTo(node,
          { opacity: 0 },
          {
            opacity: 0.8,
            repeat: -1,
            yoyo: true,
            duration: 1.1 + (i * 0.175),
            ease: "sine.inOut"
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Central futuristic balance/split divider line */}
        <line x1="100" y1="30" x2="100" y2="170" className="stroke-indigo-950/40 stroke-2 stroke-dasharray-[4,4]" />
        
        {/* Ground/baseline shadow contours */}
        <ellipse cx="100" cy="154" rx="72" ry="6" className="fill-none stroke-indigo-950/20 stroke-[0.75]" />

        {/* ==========================================
            LEFT SIDE: Proof of Work (Flame / Heavy Energy)
            ========================================== */}
        <g className="origin-center">
          {/* PoW Base Fire Pot / Ground Anchor */}
          <path d="M 40 145 L 80 145 L 72 153 L 48 153 Z" className="fill-red-950/40 stroke-red-500/20 stroke-[1]" />
          
          {/* PoW Glowing Flickering Flame vector */}
          <g className="pow-flicker">
            {/* Outer flame */}
            <path d="M 60 135 C 44 120, 42 90, 60 62 C 64 80, 56 100, 68 112 C 78 100, 72 82, 74 74 C 84 94, 82 120, 60 135 Z" className="fill-red-600/30 stroke-red-500/60 stroke-[1.5]" />
            {/* Inner primary hot core flame */}
            <path d="M 60 135 C 50 125, 48 105, 60 85 C 62 100, 58 112, 64 118 C 70 110, 68 100, 69 94 C 74 106, 73 124, 60 135 Z" className="fill-amber-500/70 stroke-amber-400 stroke-[1]" />
          </g>

          {/* Leftside High Energy Spark Particles */}
          <circle cx="58" cy="120" r="1.5" className="pow-spark fill-red-400 filter drop-shadow-[0_0_1px_#ef4444]" />
          <circle cx="62" cy="120" r="2.5" className="pow-spark fill-amber-300 filter drop-shadow-[0_0_2px_#f59e0b]" />
          <circle cx="66" cy="120" r="1" className="pow-spark fill-yellow-400" />

          {/* Dynamic flame tech cross indicating "Heavy Cost/Proof" */}
          <line x1="32" y1="46" x2="44" y2="46" className="stroke-red-500/35 stroke-[1]" />
          <line x1="38" y1="40" x2="38" y2="52" className="stroke-red-500/35 stroke-[1]" />
        </g>

        {/* ==========================================
            RIGHT SIDE: Proof of Stake (Green Eco Leaf / Coin)
            ========================================== */}
        <g className="origin-center">
          {/* PoS Base Plant Pot / Grid Anchor */}
          <path d="M 120 145 L 160 145 L 152 153 L 128 153 Z" className="fill-emerald-950/40 stroke-emerald-500/20 stroke-[1]" />
          
          {/* PoS Healthy Breathing Green Leaf vector */}
          <g className="pos-breath">
            {/* Outer leaf border and skin */}
            <path d="M 140 135 C 115 120, 118 78, 140 60 C 162 78, 165 120, 140 135 Z" className="fill-emerald-500/20 stroke-emerald-400 stroke-[2] filter drop-shadow-[0_0_8px_rgba(52,211,153,0.2)]" />
            {/* Inner veins / eco structures */}
            <path d="M 140 135 L 140 60" className="stroke-emerald-300/40 stroke-[1.5]" />
            <path d="M 140 120 L 148 112 M 140 110 L 152 98 M 140 100 L 148 92" className="stroke-emerald-400/40 stroke-[1]" />
            <path d="M 140 120 L 132 112 M 140 110 L 128 98 M 140 100 L 132 92" className="stroke-emerald-400/40 stroke-[1]" />
          </g>

          {/* Rightside Green Eco Ions */}
          <circle cx="135" cy="130" r="2" className="pos-eco-node fill-emerald-300 filter drop-shadow-[0_0_2px_#34d399]" />
          <circle cx="140" cy="130" r="1.5" className="pos-eco-node fill-teal-400" />
          <circle cx="145" cy="130" r="2.5" className="pos-eco-node fill-emerald-400 filter drop-shadow-[0_0_2px_#34d399]" />

          {/* Green battery/energy charge status bar indicia */}
          <rect x="158" y="40" width="10" height="15" rx="1.5" className="stroke-emerald-500/40 fill-none stroke-[1]" />
          <line x1="163" y1="38" x2="163" y2="40" className="stroke-emerald-400/40 stroke-[1]" />
          <rect x="160" y="46" width="6" height="7" rx="0.5" className="fill-emerald-400/80" />
        </g>

      </svg>
    </div>
  );
}


// ==========================================
// SLIDE 11: PoW (Proof of Work Server Flame)
// ==========================================
export function Slide11PoW() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Harsh, chaotic flickering core
      gsap.to(".pow-heat-core", {
        opacity: 0.45,
        scaleY: 1.15,
        scaleX: 1.05,
        transformOrigin: "100px 145px",
        repeat: -1,
        yoyo: true,
        duration: 0.08,
        ease: "rough({strength: 2, points: 15, template: 'none'})"
      });

      // 2. Rising heat wave distortions
      gsap.to(".pow-heat-wave", {
        y: -15,
        opacity: 0,
        stagger: {
          each: 0.4,
          repeat: -1
        },
        duration: 2.2,
        ease: "sine.out"
      });

      // 3. Staggered mechanical server glowing grids
      gsap.fromTo(".pow-server-led", 
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: {
            amount: 0.6,
            grid: [4, 4],
            from: "center",
            repeat: -1,
            yoyo: true
          },
          duration: 0.8,
          ease: "power2.inOut"
        }
      );

      // 4. Heavy high-frequency spark nodes
      const sparkNodes = gsap.utils.toArray<SVGElement>(".pow-spark-node");
      sparkNodes.forEach((node, i) => {
        gsap.fromTo(node,
          { y: 145, x: 80 + i * 10, scale: 0.8, opacity: 0.9 },
          {
            y: 35,
            x: 75 + i * 12 + Math.sin(i) * 15,
            scale: 0.1,
            opacity: 0,
            repeat: -1,
            duration: 1.1 + i * 0.22,
            ease: "power2.out"
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Advanced Filters Definitions */}
        <defs>
          <filter id="glow-pow-flame" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 -0.1" result="boost" />
            <feMerge>
              <feMergeNode in="boost" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="pow-flame-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="45%" stopColor="#f97316" stopOpacity="0.9" />
            <stop offset="85%" stopColor="#eab308" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="pow-server-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Server Block Chassis */}
        <g id="pow-servers" className="opacity-90">
          {/* Main Chassis outline */}
          <rect x="35" y="45" width="130" height="110" rx="12" fill="url(#pow-server-grad)" className="stroke-[#ef4444]/20 stroke-2" />
          
          {/* Grids inside */}
          <line x1="35" y1="72" x2="165" y2="72" className="stroke-slate-800/80 stroke-1" />
          <line x1="35" y1="100" x2="165" y2="100" className="stroke-slate-800/80 stroke-1" />
          <line x1="35" y1="128" x2="165" y2="128" className="stroke-slate-800/80 stroke-1" />

          {/* LED matrices representing power processors */}
          <g className="fill-[#1e293b]">
            {/* Server Rack Row 1 */}
            <circle cx="48" cy="58" r="2.5" className="pow-server-led fill-red-500" />
            <circle cx="58" cy="58" r="2.5" className="pow-server-led fill-orange-500" />
            <circle cx="68" cy="58" r="2.5" className="pow-server-led fill-red-500" />
            <circle cx="78" cy="58" r="2.5" className="pow-server-led fill-amber-500" />
            
            {/* Server Rack Row 2 */}
            <circle cx="48" cy="86" r="2.5" className="pow-server-led fill-amber-500" />
            <circle cx="58" cy="86" r="2.5" className="pow-server-led fill-red-400" />
            <circle cx="68" cy="86" r="2.5" className="pow-server-led fill-orange-500" />
            <circle cx="78" cy="86" r="2.5" className="pow-server-led fill-red-500" />

            {/* Server Rack Row 3 */}
            <circle cx="48" cy="114" r="2.5" className="pow-server-led fill-red-500" />
            <circle cx="58" cy="114" r="2.5" className="pow-server-led fill-amber-400" />
            <circle cx="68" cy="114" r="2.5" className="pow-server-led fill-orange-600" />
            <circle cx="78" cy="114" r="2.5" className="pow-server-led fill-red-400" />

            {/* Server Rack Row 4 */}
            <circle cx="48" cy="142" r="2.5" className="pow-server-led fill-orange-500" />
            <circle cx="58" cy="142" r="2.5" className="pow-server-led fill-red-500" />
            <circle cx="68" cy="142" r="2.5" className="pow-server-led fill-amber-500" />
            <circle cx="78" cy="142" r="2.5" className="pow-server-led fill-red-500" />
          </g>
        </g>

        {/* Left and Right Vent Lines */}
        <path d="M 145 55 H 155 M 145 61 H 155 M 145 83 H 155 M 145 89 H 155 M 145 111 H 155 M 145 117 H 155 M 145 139 H 155 M 145 145 H 155" 
              className="stroke-slate-600 stroke-1.5 stroke-linecap-round opacity-60" />

        {/* --- GEOMETRIC INTENSE HOT FLAME --- */}
        <g filter="url(#glow-pow-flame)" className="opacity-95">
          {/* Animated Wave Distortion Layers */}
          <path d="M 100 152 C 84 134, 76 100, 100 50 C 124 100, 116 134, 100 152 Z" fill="url(#pow-flame-grad)" className="pow-heat-wave pow-heat-core" />
          <path d="M 100 148 C 88 132, 82 108, 100 68 C 118 108, 112 132, 100 148 Z" fill="url(#pow-flame-grad)" className="pow-heat-wave opacity-75" />
          <path d="M 100 145 C 92 130, 88 115, 100 80 C 112 115, 108 130, 100 145 Z" fill="url(#pow-flame-grad)" className="pow-heat-wave opacity-50" />
        </g>

        {/* Sparks and Energy Discharges */}
        <g>
          <circle cx="90" cy="145" r="2" className="pow-spark-node fill-red-400 filter blur-[0.5px]" />
          <circle cx="100" cy="145" r="3" className="pow-spark-node fill-amber-300 filter blur-[0.5px]" />
          <circle cx="110" cy="145" r="1.5" className="pow-spark-node fill-yellow-400" />
          <circle cx="95" cy="145" r="2.5" className="pow-spark-node fill-orange-500" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 12: PoS (Proof of Stake Eco Coin / Leaf)
// ==========================================
export function Slide12PoS() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Serene float animation
      gsap.to(".pos-coin-holder", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut"
      });

      // 2. Soft expanding breath aura
      gsap.to(".pos-aura-glow", {
        scale: 1.15,
        opacity: 0.12,
        transformOrigin: "100px 100px",
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "sine.inOut"
      });

      // 3. Calm rotation of outer mechanical/eco ring segments
      gsap.to(".pos-outer-ring", {
        rotation: 360,
        transformOrigin: "100px 100px",
        repeat: -1,
        duration: 25,
        ease: "none"
      });

      // 4. Subtle leaf vein bioluminescent pulse
      gsap.fromTo(".pos-leaf-vein", 
        { strokeWidth: 0.5, opacity: 0.3 },
        {
          strokeWidth: 1.5,
          opacity: 1,
          repeat: -1,
          yoyo: true,
          duration: 2,
          ease: "power1.inOut"
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Filters and Gradients definitions */}
        <defs>
          <filter id="glow-pos" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="pos-eco-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#047857" />
            <stop offset="60%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>

          <linearGradient id="pos-coin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#022c22" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
        </defs>

        {/* Glowing Aura (Behind) */}
        <circle cx="100" cy="100" r="70" fill="none" className="pos-aura-glow stroke-emerald-500/15 stroke-[3] filter" filter="url(#glow-pos)" />

        {/* --- MAIN FLOATING ASSEMBLY --- */}
        <g className="pos-coin-holder origin-center">
          
          {/* Rotating Outer Tech Ring */}
          <circle cx="100" cy="100" r="62" fill="none" 
                  className="pos-outer-ring stroke-emerald-400/25 stroke-[1.5] stroke-dasharray-[16,8]" />
          
          {/* Inner Premium Eco-Coin base */}
          <circle cx="100" cy="100" r="50" fill="url(#pos-coin-grad)" className="stroke-emerald-500/80 stroke-2 filter drop-shadow-[0_0_12px_rgba(16,185,129,0.3)]" />
          <circle cx="100" cy="100" r="44" fill="none" className="stroke-emerald-400/35 stroke-[1] stroke-dasharray-[2,4]" />

          {/* Central Stylized Sacred Leaf */}
          <g filter="url(#glow-pos)">
            {/* Main leaf blade outline with lush organic slope */}
            <path d="M 100 138 C 76 122, 70 85, 100 58 C 130 85, 124 122, 100 138 Z" fill="url(#pos-eco-grad)" />
            {/* Center leaf spine */}
            <line x1="100" y1="138" x2="100" y2="58" className="stroke-emerald-100/50 stroke-1.5" />
            {/* Rib lines radiating outwards (Veins) */}
            <path d="M 100 120 L 115 110 M 100 106 L 118 92 M 100 92 L 115 78" className="pos-leaf-vein stroke-emerald-200/60 stroke-linecap-round" />
            <path d="M 100 120 L 85 110 M 100 106 L 82 92 M 100 92 L 85 78" className="pos-leaf-vein stroke-emerald-200/60 stroke-linecap-round" strokeWidth="1" />
          </g>

          {/* Golden Eco ions hovering inside the coin borders */}
          <circle cx="100" cy="74" r="2" className="fill-emerald-300 opacity-85" />
          <circle cx="78" cy="104" r="1.5" className="fill-emerald-300 opacity-60" />
          <circle cx="122" cy="104" r="1.5" className="fill-emerald-300 opacity-60" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 13: Proof of Shopping (Futuristic Cart Pulse)
// ==========================================
export function Slide13ProofOfShopping() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Shopping particles flying smoothly and sequentially into Cart
      gsap.fromTo(".shop-data-node", 
        { cx: (i) => i % 2 === 0 ? 30 : 170, cy: 35, opacity: 0, scale: 0.5 },
        { 
          cx: 100, 
          cy: 100, 
          opacity: 1, 
          scale: 1, 
          stagger: {
            each: 0.35,
            repeat: -1
          },
          duration: 1.4,
          ease: "power2.in"
        }
      );

      // 2. Neon-shoppers cart breathing & mining pulse
      gsap.to(".shop-cart-pulse", {
        scale: 1.07,
        opacity: 0.95,
        transformOrigin: "100px 105px",
        repeat: -1,
        yoyo: true,
        duration: 0.7,
        ease: "power2.inOut"
      });

      // 3. Radiant cyber lines animating
      gsap.to(".shop-cyber-line", {
        strokeDashoffset: -40,
        repeat: -1,
        duration: 2,
        ease: "none"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Neon definitions for Apple Visual fidelity */}
        <defs>
          <filter id="glow-neon-cyan" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="cart-linear-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>

        {/* Cyber pathways for shopping transaction blocks */}
        <g className="opacity-25">
          <path d="M 30 35 Q 100 60 100 105" className="shop-cyber-line fill-none stroke-cyan-400 stroke-[1.5] stroke-dasharray-[4,8]" />
          <path d="M 170 35 Q 100 60 100 105" className="shop-cyber-line fill-none stroke-indigo-400 stroke-[1.5] stroke-dasharray-[4,8]" />
          
          {/* Base Platform Ring */}
          <ellipse cx="100" cy="155" rx="55" ry="12" className="stroke-cyan-500 fill-none stroke-1 opacity-40 stroke-dasharray-[4,4]" />
        </g>

        {/* --- SHOPPING DATA PARTICLES (MINING FLOW) --- */}
        <g>
          <circle cx="30" cy="35" r="4.5" className="shop-data-node fill-cyan-400 filter" filter="url(#glow-neon-cyan)" />
          <circle cx="170" cy="35" r="4.5" className="shop-data-node fill-cyan-400 filter" filter="url(#glow-neon-cyan)" />
          <circle cx="30" cy="35" r="4" className="shop-data-node fill-indigo-400 filter" filter="url(#glow-neon-cyan)" />
        </g>

        {/* --- NEON SHOPPING CART (MINE GENERATOR) --- */}
        <g className="shop-cart-pulse origin-center filter drop-shadow-[0_0_15px_rgba(6,182,212,0.35)]">
          {/* Futuristic Shopping Cart Skeleton */}
          <path d="M 54 75 H 68 L 74 125 H 132 L 144 85 H 68" 
                fill="none" 
                stroke="url(#cart-linear-grad)" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" />
          
          {/* Cart wire decoration structures */}
          <path d="M 86 85 L 82 125 M 102 85 L 100 125 M 118 85 L 118 125" 
                className="stroke-cyan-400/40 stroke-1.5" />

          {/* Premium Tech Wheels */}
          <circle cx="82" cy="136" r="6" className="fill-[#02050c] stroke-cyan-400 stroke-2" />
          <circle cx="82" cy="136" r="2" className="fill-cyan-400" />

          <circle cx="124" cy="136" r="6" className="fill-[#02050c] stroke-cyan-400 stroke-2" />
          <circle cx="124" cy="136" r="2" className="fill-cyan-400" />
          
          {/* Glowing central block signifying newly mined transaction blocks */}
          <rect x="85" y="90" width="30" height="20" rx="3" fill="none" className="stroke-cyan-400 stroke-2 animate-pulse filter" filter="url(#glow-neon-cyan)" />
          <path d="M 94 100 L 98 104 L 106 96" className="stroke-cyan-300 stroke-2 fill-none stroke-linecap-round" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 14: The ARC Token (Majestic Coin with Sweep)
// ==========================================
export function Slide14ARCToken() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Fine subtle float animation
      gsap.to(".arc-coin-mesh", {
        y: -10,
        rotationY: "8",
        rotationX: "5",
        repeat: -1,
        yoyo: true,
        duration: 3.5,
        ease: "power1.inOut"
      });

      // 2. High-end gold-shining sweep effect across coin face
      gsap.fromTo(".arc-shine-sweep", 
        { x: -140 },
        {
          x: 140,
          duration: 3,
          repeat: -1,
          repeatDelay: 1,
          ease: "power2.inOut"
        }
      );

      // 3. Background magnetic field rings expansion
      gsap.to(".arc-magnet-field", {
        scale: 1.12,
        opacity: 0.15,
        transformOrigin: "100px 100px",
        repeat: -1,
        yoyo: true,
        duration: 2.2,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden" style={{ perspective: '600px' }}>
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Advanced defs */}
        <defs>
          <filter id="glow-arc-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="arc-face-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="60%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="arc-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="40%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>

          {/* Sweep linear gradient */}
          <linearGradient id="arc-sweep-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>

          <clipPath id="arc-coin-clip">
            <circle cx="100" cy="100" r="54" />
          </clipPath>
        </defs>

        {/* Magnetic field line ripples */}
        <circle cx="100" cy="100" r="74" fill="none" className="arc-magnet-field stroke-indigo-500/10 stroke-[1.5] stroke-dasharray-[10,6]" />
        <circle cx="100" cy="100" r="64" fill="none" className="stroke-indigo-400/5 stroke-2" />

        {/* --- THE COIN STRUCTURE --- */}
        <g className="arc-coin-mesh origin-center" style={{ transformStyle: 'preserve-3d' }}>
          
          {/* Main Solid Coin frame */}
          <circle cx="100" cy="100" r="56" fill="url(#arc-gold-rim)" className="stroke-[#22d3ee]/30 stroke-1.5" />
          
          {/* Dynamic Clipped Sweep Face */}
          <g clipPath="url(#arc-coin-clip)">
            {/* Dark titanium carbon coin face */}
            <circle cx="100" cy="100" r="54" fill="url(#arc-face-grad)" />

            {/* Sweep overlay line */}
            <rect x="0" y="30" width="200" height="140" fill="url(#arc-sweep-line)" className="arc-shine-sweep transform -skew-x-[25deg]" />

            {/* Micro grid circuits inside coin */}
            <circle cx="100" cy="100" r="46" fill="none" className="stroke-indigo-500/15 stroke-1" />
            <line x1="50" y1="100" x2="65" y2="100" className="stroke-indigo-400/25 stroke-1" />
            <line x1="135" y1="100" x2="150" y2="100" className="stroke-indigo-400/25 stroke-1" />
            <circle cx="65" cy="100" r="1.5" className="fill-cyan-400/30" />
            <circle cx="135" cy="100" r="1.5" className="fill-cyan-400/30" />
          </g>

          {/* Coin Solid Bezel Ring */}
          <circle cx="100" cy="100" r="50" fill="none" className="stroke-[#22d3ee]/80 stroke-2 filter drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]" />

          {/* Central majestic monospace ARC letters typography */}
          
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 15: Ownership Rights (Key/Vault Shockwave Lock)
// ==========================================
export function Slide15Ownership() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Radial cyberpunk expansion shockwaves
      gsap.fromTo(".cyber-shield-ring",
        { r: 48, opacity: 0.95, strokeWidth: 3.5 },
        { 
          r: 90, 
          opacity: 0, 
          strokeWidth: 0.5, 
          stagger: 0.6,
          repeat: -1,
          duration: 2.4,
          ease: "power2.out"
        }
      );

      // 2. High tech vault dial rotations
      gsap.to(".cyber-vault-ring", {
        rotation: 360,
        transformOrigin: "100px 100px",
        repeat: -1,
        duration: 22,
        ease: "none"
      });

      // 3. Cyberpunk central key unlock turning action
      gsap.to(".cyber-key-turn", {
        rotation: 90,
        repeat: -1,
        repeatDelay: 1.5,
        duration: 1.8,
        transformOrigin: "100px 100px",
        ease: "elastic.out(1, 0.45)"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Cyberpunk access defs */}
        <defs>
          <filter id="glow-cyber-fuchsia" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="cyber-key-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>

        {/* --- SHOCKWAVE RADIAL SECURITY RINGS --- */}
        <g>
          <circle cx="100" cy="100" r="48" fill="none" className="cyber-shield-ring stroke-pink-500/80" filter="url(#glow-cyber-fuchsia)" />
          <circle cx="100" cy="100" r="48" fill="none" className="cyber-shield-ring stroke-rose-500/80" filter="url(#glow-cyber-fuchsia)" />
        </g>

        {/* High spec central digital vault boundary */}
        <circle cx="100" cy="100" r="44" fill="none" className="stroke-pink-500/5 fill-[#02050e] stroke-[3]" />

        {/* --- TECH VAULT ROTATING DIAL --- */}
        <g className="cyber-vault-ring">
          <circle cx="100" cy="100" r="38" fill="none" className="stroke-pink-500/35 stroke-[1.5] stroke-dasharray-[12,18]" />
          <path d="M 100 58 L 100 62 M 100 138 L 100 142 M 58 100 L 62 100 M 138 100 L 142 100" className="stroke-pink-400 stroke-2" />
        </g>

        {/* --- DYNAMIC SECURE SMART KEY --- */}
        <g className="cyber-key-turn origin-center filter drop-shadow-[0_0_12px_rgba(236,72,153,0.45)]">
          {/* Main Key Bow/Handle Frame */}
          <circle cx="100" cy="74" r="14" fill="none" stroke="url(#cyber-key-grad)" strokeWidth="3" />
          <circle cx="100" cy="74" r="7" fill="none" className="stroke-pink-400 stroke-1 stroke-dasharray-[2,2]" />
          
          {/* Key Shaft */}
          <line x1="100" y1="88" x2="100" y2="134" stroke="url(#cyber-key-grad)" strokeWidth="4" strokeLinecap="round" />
          
          {/* Technical Lock Bit details */}
          <path d="M 100 134 V 116 H 112 V 122 H 100 V 128 H 112 V 134 Z" fill="url(#cyber-key-grad)" strokeLinejoin="bevel" />
          
          {/* Tiny cryptographic glow light node */}
          <circle cx="100" cy="74" r="2.5" className="fill-fuchsia-100 animate-pulse" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 16: No Hardware Miners Needed (Ban Circle over CPU)
// ==========================================
export function Slide16NoHardware() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Drawing the prohibition symbols path (drawing circle and diagonal slash)
      gsap.fromTo(".hardware-ban-ring", 
        { strokeDashoffset: 440 },
        { 
          strokeDashoffset: 0, 
          duration: 1.5, 
          ease: "power2.out",
          repeat: -1,
          repeatDelay: 1.5
        }
      );
      
      gsap.fromTo(".hardware-ban-slash", 
        { strokeDashoffset: 140 },
        { 
          strokeDashoffset: 0, 
          duration: 1.1, 
          ease: "power1.out",
          repeat: -1,
          repeatDelay: 1.9,
          delay: 0.1
        }
      );

      // 2. Heavy CPU bus lines dimming down on ban completion
      gsap.fromTo(".hardware-cpu-bus",
        { stroke: "rgb(34, 211, 238)", opacity: 0.7 },
        { 
          stroke: "rgb(239, 68, 68)", 
          opacity: 0.12, 
          duration: 1.3, 
          repeat: -1, 
          yoyo: true,
          repeatDelay: 1.7
        }
      );

      // 3. Central processor crystal core dying down flickering
      gsap.fromTo(".hardware-cpu-core",
        { fill: "#0c4a6e", filter: "drop-shadow(0 0 10px #22d3ee)" },
        {
          fill: "#111827",
          filter: "drop-shadow(0 0 0px #22d3ee)",
          duration: 1.3,
          repeat: -1,
          yoyo: true,
          repeatDelay: 1.7
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Apple Prohibition styles defs */}
        <defs>
          <filter id="glow-hard-red" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="cpu-silicon-sub" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <linearGradient id="ban-sign" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>

        {/* --- CENTRAL PROCESSOR CPU ASSEMBLY --- */}
        <g id="hardware-cpu" className="origin-center">
          {/* CPU Carrier Substrate */}
          <rect x="52" y="52" width="96" height="96" rx="10" fill="url(#cpu-silicon-sub)" className="stroke-slate-800 stroke-[2]" />
          
          {/* Heat spreader borders */}
          <rect x="64" y="64" width="72" height="72" rx="4" className="stroke-slate-700/60 fill-none stroke-[1.5]" />
          
          {/* Interconnecting electrical buses */}
          <g>
            <path d="M 64 74 H 42 M 64 88 H 42 M 64 112 H 42 M 64 126 H 42" className="hardware-cpu-bus stroke-[1.5]" />
            <path d="M 136 74 H 158 M 136 88 H 158 M 136 112 H 158 M 136 126 H 158" className="hardware-cpu-bus stroke-[1.5]" />
            <path d="M 74 64 V 42 M 88 64 V 42 M 112 64 V 42 M 126 64 V 42" className="hardware-cpu-bus stroke-[1.5]" />
            <path d="M 74 136 V 158 M 88 136 V 158 M 112 136 V 158 M 126 136 V 158" className="hardware-cpu-bus stroke-[1.5]" />
          </g>

          {/* Central processor core crystal */}
          <rect x="76" y="76" width="48" height="48" rx="2" className="hardware-cpu-core stroke-[#22d3ee]/30 transition-all" />
          
          {/* Digital Die Circuit structures */}
          <circle cx="100" cy="100" r="10" className="stroke-cyan-500/20 fill-none stroke-[0.75]" />
        </g>

        {/* --- BAN PROHIBITION STRAP (AGGRESSIVE RED RED NEON) --- */}
        <g filter="url(#glow-hard-red)" className="opacity-95">
          {/* Main Prohibition outer circle */}
          <circle cx="100" cy="100" r="54" 
                  fill="none" 
                  stroke="url(#ban-sign)" 
                  strokeWidth="5.5" 
                  strokeDasharray="440" 
                  strokeDashoffset="440" 
                  className="hardware-ban-ring origin-center rotate-45 transform" />
          
          {/* Prohibition diagonal slash */}
          <line x1="62" y1="62" x2="138" y2="138" 
                stroke="url(#ban-sign)" 
                strokeWidth="5.5" 
                strokeLinecap="round"
                strokeDasharray="140" 
                strokeDashoffset="140" 
                className="hardware-ban-slash" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 17: Mining via Everyday Shopping (Store checkout to Coin)
// ==========================================
export function Slide17EverydayShopping() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Interactive particles transfering from checkout to coin
      gsap.fromTo(".checkout-energy-ion", 
        { cx: 35, cy: 100, r: 1.5, opacity: 0 },
        {
          cx: 165,
          cy: 100,
          r: 4.5,
          opacity: 1,
          stagger: 0.35,
          repeat: -1,
          duration: 1.8,
          ease: "power2.in"
        }
      );

      // 2. Store device soft hover floating
      gsap.to(".checkout-store-device", {
        y: -4,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut"
      });

      // 3. Central coin elastic scale bounds matching particle input
      gsap.to(".checkout-target-coin", {
        scale: 1.08,
        transformOrigin: "165px 100px",
        repeat: -1,
        yoyo: true,
        duration: 0.9,
        ease: "elastic.out(1, 0.45)"
      });

      // 4. Energy waves pulsing along the connection bridge
      gsap.to(".checkout-bridge", {
        strokeDashoffset: -50,
        repeat: -1,
        duration: 2.2,
        ease: "none"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Interactive glow defs */}
        <defs>
          <filter id="glow-emerald-shimmer" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="grad-checkout-store" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>

          <linearGradient id="grad-minted-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        {/* --- DATA S-CURVED LAUNCH BRIDGE --- */}
        <g className="opacity-50">
          <path d="M 35 100 Q 100 135 165 100" fill="none" className="stroke-cyan-500/30 stroke-[1.5]" />
          <path d="M 35 100 Q 100 135 165 100" fill="none" 
                className="checkout-bridge stroke-cyan-400 stroke-2 stroke-dasharray-[6,12] filter" filter="url(#glow-emerald-shimmer)" />
        </g>

        {/* --- STOREFRONT POS SIDEBAR --- */}
        <g className="checkout-store-device origin-center">
          {/* Card Reader base body */}
          <rect x="15" y="72" width="38" height="56" rx="6" fill="url(#grad-checkout-store)" className="stroke-cyan-400/40 stroke-[1.5]" />
          <rect x="20" y="78" width="28" height="20" rx="2" className="fill-[#020617] stroke-cyan-500/40" />
          
          {/* Mini product scanning beam */}
          <line x1="22" y1="88" x2="46" y2="88" className="stroke-cyan-400 stroke-[1.5] animate-pulse" />
          
          {/* Card numeric slots */}
          <line x1="20" y1="108" x2="32" y2="108" className="stroke-cyan-300 stroke-1" />
          <line x1="20" y1="114" x2="38" y2="114" className="stroke-cyan-300 stroke-1" />
          <circle cx="44" cy="110" r="1.5" className="fill-emerald-400 animate-ping" />
        </g>

        {/* --- TARGET MINTED ARC COIN --- */}
        <g className="checkout-target-coin origin-center filter drop-shadow-[0_0_12px_rgba(16,185,129,0.3)]">
          {/* Mint coin structure */}
          <circle cx="165" cy="100" r="24" fill="url(#grad-minted-gold)" className="stroke-emerald-400 stroke-2" />
          <circle cx="165" cy="100" r="19" fill="none" className="stroke-emerald-200/30 stroke-[1] stroke-dasharray-[2,3]" />
          
          
        </g>

        {/* --- INTERACTIVE INGESTION PARTICLES --- */}
        <g filter="url(#glow-emerald-shimmer)">
          <circle cx="35" cy="100" r="2" className="checkout-energy-ion fill-cyan-300" />
          <circle cx="35" cy="100" r="2" className="checkout-energy-ion fill-emerald-400" />
          <circle cx="35" cy="100" r="2" className="checkout-energy-ion fill-cyan-400" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 18: Where does the value come from? (Dynamic Progress Line Chart)
// ==========================================
export function Slide18ValueSource() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Coordinated bars rising up and trend line drawing on a repeating timeline
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });

      tl.set(".source-bar-1", { attr: { y: 150, height: 0 } })
        .set(".source-bar-2", { attr: { y: 150, height: 0 } })
        .set(".source-bar-3", { attr: { y: 150, height: 0 } })
        .set(".source-bar-4", { attr: { y: 150, height: 0 } })
        .set(".source-trend-line", { strokeDashoffset: 350 })
        .set(".source-trend-pointer", { scale: 0, opacity: 0 });

      // Animate line drawing and corresponding bar heights simultaneously
      tl.to(".source-trend-line", { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 0)
        .to(".source-bar-1", { attr: { y: 112, height: 38 }, duration: 0.5, ease: "power1.out" }, 0.1)
        .to(".source-bar-2", { attr: { y: 90, height: 60 }, duration: 0.5, ease: "power1.out" }, 0.6)
        .to(".source-bar-3", { attr: { y: 68, height: 82 }, duration: 0.5, ease: "power1.out" }, 1.1)
        .to(".source-bar-4", { attr: { y: 52, height: 98 }, duration: 0.5, ease: "power1.out" }, 1.6)
        .to(".source-trend-pointer", { scale: 1, opacity: 1, svgOrigin: "169 52", duration: 0.45, ease: "back.out(1.5)" }, 2.0);

      // 2. Continuous ambient pulse for the top trend indicator when stable
      gsap.to(".source-trend-pointer", {
        scale: 1.2,
        opacity: 0.95,
        svgOrigin: "169 52",
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Premium financial metric defs */}
        <defs>
          <filter id="source-glow-teal" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="bar-grad-source-1" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#115e59" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>

          <linearGradient id="bar-grad-source-2" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>

          <linearGradient id="bar-grad-source-3" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#047857" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>

        {/* Grid lines layout */}
        <g className="stroke-slate-900/40 stroke-1 stroke-dasharray-[2,4]">
          <line x1="20" y1="52" x2="180" y2="52" />
          <line x1="20" y1="90" x2="180" y2="90" />
          <line x1="20" y1="128" x2="180" y2="128" />
          <line x1="20" y1="150" x2="180" y2="150" className="stroke-slate-800" />
        </g>

        {/* --- VERTICAL VOLUMETRIC GRID BARS --- */}
        <g>
          {/* Bar 1: Base Platform Value */}
          <rect x="40" y="112" width="18" height="38" rx="3.5" fill="url(#bar-grad-source-1)" className="source-bar source-bar-1" stroke="#14b8a6/25" />
          
          {/* Bar 2: Accumulating Fee Margin */}
          <rect x="80" y="90" width="18" height="60" rx="3.5" fill="url(#bar-grad-source-2)" className="source-bar source-bar-2" />
          
          {/* Bar 3: Real Backing Liquid assets */}
          <rect x="120" y="68" width="18" height="82" rx="3.5" fill="url(#bar-grad-source-3)" className="source-bar source-bar-3" />

          {/* Bar 4: Compound Total Margin expansion */}
          <rect x="160" y="52" width="18" height="98" rx="3.5" fill="url(#bar-grad-source-1)" className="source-bar source-bar-4" />
        </g>

        {/* --- SEC LIQUID ASSETS LINE GRAPH TRACK --- */}
        <g>
          <path d="M 49 112 L 89 90 L 129 68 L 169 52" 
                fill="none" 
                stroke="#020617" 
                strokeWidth="5" 
                strokeLinecap="round" />
          <path d="M 49 112 L 89 90 L 129 68 L 169 52" 
                fill="none" 
                stroke="#22d3ee" 
                strokeWidth="2.5" 
                strokeLinecap="round"
                strokeDasharray="350"
                strokeDashoffset="350"
                className="source-trend-line filter"
                filter="url(#source-glow-teal)" />
        </g>

        {/* Glowing point at the top indicator */}
        <g className="source-trend-pointer filter" filter="url(#source-glow-teal)">
          <circle cx="169" cy="52" r="6" fill="#14b8a6" className="animate-ping" />
          <circle cx="169" cy="52" r="3.5" fill="#fef08a" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 19: Eliminating Middlemen (Fragment Decoupler)
// ==========================================
export function Slide19NoMiddlemen() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.0 });

      // Reset State
      tl.set(".mid-link-left", { strokeDashoffset: 100, opacity: 1 })
        .set(".mid-link-right", { strokeDashoffset: 100, opacity: 1 })
        .set(".middleman-node", { opacity: 1, scale: 1 })
        .set(".middleman-blocker", { opacity: 0, scale: 1.5 })
        .set(".mid-direct-bridge", { strokeDashoffset: 220, opacity: 0 })
        .set(".direct-arrow", { opacity: 0, scale: 0.1 })
        .set(".node-pulse", { r: 16, opacity: 0.3 });

      // 1. Draw old route going through central Middleman
      tl.to(".mid-link-left", { strokeDashoffset: 0, duration: 0.6, ease: "power1.out" })
        .to(".mid-link-right", { strokeDashoffset: 0, duration: 0.6, ease: "power1.out" }, "-=0.2")
        .to(".middleman-node", { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1 })
        
        // Wait briefly
        .to({}, { duration: 0.4 })
        
        // 2. BLOCK Middleman! Red glow and block overlay scales in
        .to(".middleman-blocker", { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.8)" })
        // Dim the old indirect paths and old node
        .to([".mid-link-left", ".mid-link-right", ".middleman-node"], { opacity: 0.15, duration: 0.4 }, "<")
        
        // 3. Ultra-fast peer-to-peer bypass direct neon bridge draws!
        .to(".mid-direct-bridge", { strokeDashoffset: 0, opacity: 1, duration: 0.8, ease: "power2.out" })
        .to(".direct-arrow", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.5)" }, "-=0.2")
        
        // 4. Stable ring expansions signifying active secure transactions
        .to(".node-pulse", { r: 28, opacity: 0, repeat: 1, duration: 0.6, ease: "power2.out" })
        .to({}, { duration: 1.5 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        <defs>
          <filter id="glow-p2p" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="grad-user" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="grad-merchant" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          <linearGradient id="grad-direct" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>

        {/* --- INDIRECT LINK PATHS (Through Middleman) --- */}
        <line x1="35" y1="100" x2="100" y2="100" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="100" y1="100" x2="165" y2="100" stroke="#1e293b" strokeWidth="2.5" />

        <line x1="35" y1="100" x2="100" y2="100" stroke="#fb7185" strokeWidth="2" strokeDasharray="100" strokeDashoffset="100" className="mid-link-left" />
        <line x1="100" y1="100" x2="165" y2="100" stroke="#fb7185" strokeWidth="2" strokeDasharray="100" strokeDashoffset="100" className="mid-link-right" />


        {/* --- BYPASS DIRECT PEER-TO-PEER BRIDGE --- */}
        <path d="M 35 100 Q 100 50 165 100" fill="none" stroke="#0f172a" strokeWidth="6" />
        <path d="M 35 100 Q 100 50 165 100" fill="none" 
              stroke="url(#grad-direct)" 
              strokeWidth="3.5" 
              strokeDasharray="220" 
              strokeDashoffset="220" 
              className="mid-direct-bridge filter" filter="url(#glow-p2p)" />

        {/* --- DYNAMIC TRANSIT ARROW ON DIRECT PATH --- */}
        <g className="direct-arrow origin-center">
          <circle cx="100" cy="62.5" r="4.5" fill="#fef08a" className="filter" filter="url(#glow-p2p)" />
        </g>


        {/* --- LEFT NODE (CLIENT/BUYER) --- */}
        <g className="origin-center">
          <circle cx="35" cy="100" r="16" className="node-pulse stroke-cyan-500/50 stroke-[1.5]" fill="none" />
          <circle cx="35" cy="100" r="14" fill="url(#grad-user)" className="stroke-cyan-300 stroke-[1.5]" />
          {/* Minimalist User icon */}
          <path d="M 28 107 C 28 103, 31 101, 35 101 C 39 101, 42 103, 42 107 Z" fill="#e0f2fe" />
          <circle cx="35" cy="95" r="3.5" fill="#e0f2fe" />
        </g>


        {/* --- CENTRAL INTERMEDIARY (MIDDLEMAN) --- */}
        <g className="middleman-node origin-center">
          <circle cx="100" cy="100" r="14" fill="#1e293b" className="stroke-slate-700 stroke-[1.5]" />
          {/* Centralized Broker box icon */}
          <rect x="94" y="93" width="12" height="11" rx="1.5" fill="none" className="stroke-slate-400 stroke-[1.5]" />
          <line x1="97" y1="98" x2="103" y2="98" className="stroke-slate-400 stroke-1" />
        </g>

        {/* --- BLOCKED MIDDLEMAN OVERLAY --- */}
        <g className="middleman-blocker origin-center">
          {/* Intense red-orange warning background glow */}
          <circle cx="100" cy="100" r="14" fill="#f43f5e" fillOpacity="0.15" className="stroke-red-500/80 stroke-2 filter" filter="url(#glow-p2p)" />
          {/* Unmistakable direct P2P bypass block shape (Interdictor) */}
          <circle cx="100" cy="100" r="10" fill="none" className="stroke-red-500 stroke-[2.5]" />
          <line x1="93" y1="93" x2="107" y2="107" className="stroke-red-500 stroke-[2.5]" />
        </g>


        {/* --- RIGHT NODE (MERCHANT/STORE) --- */}
        <g className="origin-center">
          <circle cx="165" cy="100" r="16" className="node-pulse stroke-emerald-500/50 stroke-[1.5]" fill="none" />
          <circle cx="165" cy="100" r="14" fill="url(#grad-merchant)" className="stroke-emerald-300 stroke-[1.5]" />
          {/* Minimalist Store icon */}
          <rect x="158" y="96" width="14" height="10" rx="1" fill="#ecfdf5" />
          <path d="M 156 96 L 161 92 L 169 92 L 174 96 Z" fill="#a7f3d0" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 20: Weekly Regular Minting (Chronos Dial Engine)
// ==========================================
export function Slide20WeeklyMinting() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Indefinite rotating precision core radar hand
      gsap.to(".weekly-chronos-hand", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 8,
        ease: "none"
      });

      // 2. Sequential lightning up of week days crystalline plates in circle
      gsap.fromTo(".weekly-crystal-plate", 
        { fillOpacity: 0.1, filter: "none" },
        {
          fillOpacity: 0.85,
          filter: "url(#glow-weekly-shimmer)",
          stagger: {
            each: 0.55,
            repeat: -1,
            yoyo: true
          },
          duration: 0.6,
          ease: "power2.inOut"
        }
      );

      // 3. Micro central timeline lock indicators blinking
      gsap.to(".weekly-ledger-led", {
        opacity: 0.25,
        repeat: -1,
        yoyo: true,
        duration: 0.4
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        
        {/* Timing calendar defs */}
        <defs>
          <filter id="glow-weekly-shimmer" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="grad-weekly-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>

        {/* Outer tech scale ticks ring (Clock-like layout) */}
        <circle cx="100" cy="100" r="76" fill="none" className="stroke-indigo-500/10 stroke-1.5" />
        <circle cx="100" cy="100" r="72" fill="none" className="stroke-indigo-400/20 stroke-[1] stroke-dasharray-[3,9]" />

        {/* --- PRECISION CHRONOS ROTOR ROTATION --- */}
        <g className="weekly-chronos-hand">
          {/* The radar sweeping glow slice */}
          <path d="M 100 100 L 100 32 A 68 68 0 0 1 148 52 Z" fill="url(#grad-weekly-blue)" className="opacity-[0.14]" />
          
          {/* Laser needle selector hand */}
          <line x1="100" y1="100" x2="100" y2="35" className="stroke-cyan-400 stroke-2 filter" filter="url(#glow-weekly-shimmer)" />
          <polygon points="100,28 103,36 97,36" className="fill-cyan-300" />
        </g>

        {/* --- CRYSTALLINE LUSTROUS DAY PLATES SEQUENCE (Saturdays to Fridays) --- */}
        <g>
          {/* Day 1 (Top / Saturday - cx=100, cy=44) */}
          <circle cx="100" cy="44" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />
          
          {/* Day 2 (Top Right / Sunday - cx=140, cy=55) */}
          <circle cx="140" cy="55" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />
          
          {/* Day 3 (Bottom Right / Monday - cx=156, cy=94) */}
          <circle cx="156" cy="94" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />

          {/* Day 4 (Bottom Center Right / Tuesday - cx=136, cy=136) */}
          <circle cx="136" cy="136" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />

          {/* Day 5 (Bottom Center Left / Wednesday - cx=64, cy=136) */}
          <circle cx="64" cy="136" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />

          {/* Day 6 (Bottom Left / Thursday - cx=44, cy=94) */}
          <circle cx="44" cy="94" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />

          {/* Day 7 (Top Left / Friday - cx=60, cy=55) */}
          <circle cx="60" cy="55" r="7" className="weekly-crystal-plate fill-cyan-400 stroke-cyan-500/30" />
        </g>

        {/* --- PRECISION CENTRAL REGISTER LEDS --- */}
        <circle cx="100" cy="100" r="18" className="stroke-indigo-400/25 fill-[#02050e] stroke-[2]" />
        <circle cx="100" cy="100" r="10" className="stroke-cyan-500/40 fill-none stroke-1" />
        
        {/* Core processor sync LED */}
        <circle cx="100" cy="100" r="3.5" className="weekly-ledger-led fill-cyan-400 filter" filter="url(#glow-weekly-shimmer)" />

      </svg>
    </div>
  );
}


// ==========================================
// SLIDE 21: Transparent Financial Vault (Glassmorphism)
// ==========================================
export function Slide21TransparentVault() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Soft breath of the secure core
      gsap.to(".vault-core-g", {
        scale: 1.1,
        opacity: 0.9,
        transformOrigin: "100px 110px",
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: "sine.inOut"
      });

      // 2. Light sweep running along the edges of the isometric glass plates
      gsap.fromTo(".vault-sweep",
        { strokeDashoffset: 160 },
        {
          strokeDashoffset: -160,
          repeat: -1,
          duration: 3,
          ease: "power2.inOut"
        }
      );

      // 3. Tiny digital protection nodes orbiting in 3D-like space
      gsap.to(".vault-node", {
        y: -12,
        opacity: 0,
        stagger: {
          each: 0.5,
          repeat: -1
        },
        duration: 3,
        ease: "power1.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-emerald-vault" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="vault-glass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id="vault-core-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orbit paths background */}
        <ellipse cx="100" cy="110" rx="65" ry="25" fill="none" className="stroke-emerald-500/10 stroke-1 stroke-dasharray-[4,6]" />

        {/* --- GLASS VAULT FRONT/TOP ISOMETRIC SHIELDS --- */}
        {/* Rear Wall structure */}
        <polygon points="100,50 145,72 100,95 55,72" fill="#060d1d" className="stroke-emerald-500/10 stroke-1" />
        
        {/* Core Assets Chamber (Pulsing Emerald Heart) */}
        <g className="vault-core-g filter" filter="url(#glow-emerald-vault)">
          <circle cx="100" cy="110" r="18" fill="url(#vault-core-grad)" />
          <circle cx="100" cy="110" r="6" className="fill-emerald-200 animate-pulse" />
        </g>

        {/* Transparent Left Wall */}
        <polygon points="55,72 100,95 100,150 55,127" fill="url(#vault-glass-grad)" className="stroke-emerald-400/25 stroke-[1.5]" />
        
        {/* Transparent Right Wall */}
        <polygon points="100,95 145,72 145,127 100,150" fill="url(#vault-glass-grad)" className="stroke-emerald-400/25 stroke-[1.5]" />
        
        {/* Transparent Top Ceiling */}
        <polygon points="100,50 145,72 100,95 55,72" fill="url(#vault-glass-grad)" className="stroke-emerald-400/30 stroke-[1.5]" />

        {/* Glowing sweep of verification line */}
        <polygon points="100,95 145,72 145,127 100,150" fill="none" 
                 stroke="#10b981" 
                 strokeWidth="1.5" 
                 strokeDasharray="160" 
                 strokeDashoffset="160"
                 className="vault-sweep filter" 
                 filter="url(#glow-emerald-vault)" />

        {/* Floating Digital particles inside the vault */}
        <circle cx="85" cy="110" r="1.5" className="vault-node fill-emerald-400 opacity-60" />
        <circle cx="115" cy="100" r="2" className="vault-node fill-cyan-400 opacity-80" />
        <circle cx="100" cy="85" r="1.2" className="vault-node fill-teal-300" />

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 22: The $1000 Example (Interactive Display)
// ==========================================
export function Slide22DigitalDisplay({ val }: { val?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const displayVal = val !== undefined ? val.toLocaleString() : "1,000";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scan-line loop sweeping continuously
      gsap.fromTo(".display-scanline",
        { y: 40, opacity: 0.1 },
        {
          y: 155,
          opacity: 0.8,
          repeat: -1,
          duration: 2.2,
          ease: "none"
        }
      );

      // 2. Cyan aura slow breath
      gsap.to(".display-aura", {
        scale: 1.05,
        opacity: 0.12,
        transformOrigin: "100px 100px",
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-display-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="display-chassis-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
        </defs>

        {/* Ambient cyan backdrop aura */}
        <circle cx="100" cy="100" r="70" fill="none" className="display-aura stroke-cyan-500/15 stroke-[3]" />

        {/* Outer futuristic terminal monitor frame */}
        <rect x="25" y="42" width="150" height="116" rx="14" fill="#03081a" className="stroke-cyan-500/20 stroke-2" />
        <rect x="30" y="47" width="140" height="106" rx="9" fill="#02050c" className="stroke-indigo-950 stroke-1" />

        {/* Grid lines layout */}
        <g className="stroke-cyan-500/5 stroke-[0.75]">
          <line x1="30" y1="65" x2="170" y2="65" />
          <line x1="30" y1="85" x2="170" y2="85" />
          <line x1="30" y1="105" x2="170" y2="105" />
          <line x1="30" y1="125" x2="170" y2="125" />
          <line x1="65" y1="47" x2="65" y2="153" />
          <line x1="100" y1="47" x2="100" y2="153" />
          <line x1="135" y1="47" x2="135" y2="153" />
        </g>

        {/* Premium Neon bezel bars */}
        <path d="M 28 55 V 45 H 38 M 162 45 H 172 V 55 M 28 145 V 155 H 38 M 162 155 H 172 V 145" 
              className="stroke-cyan-400 stroke-2 stroke-linecap-round filter" filter="url(#glow-display-cyan)" />

        {/* Scan-line sweep */}
        <line x1="32" y1="0" x2="168" y2="0" className="display-scanline stroke-cyan-400 stroke-[2] opacity-60 filter" filter="url(#glow-display-cyan)" />

        {/* Digital Value Label Text */}
        

        {/* Dynamic Big Monospace numeric text */}
        

        {/* Led terminal signals code */}
        <rect x="38" y="132" width="6" height="5" rx="1" className="fill-cyan-400 animate-pulse" />
        <rect x="48" y="132" width="14" height="5" rx="1" className="fill-indigo-500/40" />
        

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 23: Generated ARC Unit
// ==========================================
export function Slide23ARCUnit({ val }: { val?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const formattedArc = "0.002";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Beautiful endless rotating outer dashboard ring
      gsap.to(".arc-coin-ring", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 12,
        ease: "none"
      });

      // 2. Slow proud float hover of the central holographic coin
      gsap.to(".arc-coin-center", {
        y: -5,
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: "sine.inOut"
      });

      // 3. Gentle ambient pulse of the outermost core glow
      gsap.fromTo(".arc-coin-pulse",
        { r: 48, opacity: 0.3 },
        { r: 75, opacity: 0, repeat: -1, duration: 2, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center select-none">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px]">
        <defs>
          <filter id="glow-arc-emerald" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="arc-glass-back" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#064e3b" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#022c22" stopOpacity="0.9" />
          </radialGradient>
        </defs>

        {/* Dynamic expanding pulse circle */}
        <circle cx="100" cy="100" r="50" fill="none" className="arc-coin-pulse stroke-emerald-500/30 stroke-1.5" />

        {/* The rotating ring decorations */}
        <g className="arc-coin-ring">
          <circle cx="100" cy="100" r="55" fill="none" className="stroke-emerald-500/25 stroke-[1] stroke-dasharray-[4,8]" />
          <circle cx="100" cy="100" r="62" fill="none" className="stroke-cyan-500/20 stroke-[1.5] stroke-dasharray-[20,40]" />
        </g>

        {/* Floating primary center card token */}
        <g className="arc-coin-center">
          {/* Glass background coin */}
          <circle cx="100" cy="100" r="46" fill="url(#arc-glass-back)" className="stroke-emerald-400 stroke-1.5 filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)]" />
          
          {/* Glowing rim */}
          <circle cx="100" cy="100" r="46" fill="none" className="stroke-emerald-400/30 stroke-1 filter" filter="url(#glow-arc-emerald)" />

          {/* Simple premium symbol "A" badge */}
          <polygon points="100,68 114,94 86,94" fill="none" className="stroke-teal-400 stroke-[2] stroke-linejoin-round" />
          <line x1="93" y1="88" x2="107" y2="88" className="stroke-teal-400 stroke-[2]" />
          <circle cx="100" cy="80" r="2" className="fill-emerald-300 animate-ping" />

          {/* Value amount text - simplified, clean typography */}
          
          
          
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 24: Global Platform Reach (Rotating Globe)
// ==========================================
export function Slide24GlobalReach() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Sleek continuous rotation of outer cyber ring structures
      gsap.to(".globe-ring-outer", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 25,
        ease: "none"
      });

      gsap.to(".globe-ring-inner", {
        rotation: -360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 15,
        ease: "none"
      });

      // 2. Continuous rotating radar sweeping line
      gsap.to(".globe-radar-sweep", {
        rotation: 360,
        svgOrigin: "100 100",
        repeat: -1,
        duration: 4,
        ease: "none"
      });

      // 3. Perfect smooth drawing of transcontinental connection data streams
      gsap.fromTo(".globe-stream-path",
        { strokeDashoffset: 140 },
        {
          strokeDashoffset: -140,
          stagger: 0.6,
          repeat: -1,
          duration: 3.5,
          ease: "sine.inOut"
        }
      );

      // 4. Staggered organic core pulse for active continental nodes
      gsap.fromTo(".globe-live-node",
        { r: 2, opacity: 0.9 },
        { r: 7.5, opacity: 0, stagger: 0.3, repeat: -1, duration: 1.8, ease: "power1.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-globe-cyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <radialGradient id="globe-core-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#020617" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#020617" stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* Ambient background world map core layout */}
        <circle cx="100" cy="100" r="75" fill="url(#globe-core-grad)" className="stroke-cyan-500/10 stroke-[0.75]" />

        {/* --- CENTRAL GLOBAL RADAR SURFACE --- */}
        <g className="opacity-40">
          <circle cx="100" cy="100" r="60" fill="none" className="stroke-cyan-500/15 stroke-1" />
          <circle cx="100" cy="100" r="45" fill="none" className="stroke-cyan-500/10 stroke-[0.75] stroke-dasharray-[2,4]" />
          <circle cx="100" cy="100" r="30" fill="none" className="stroke-cyan-500/15 stroke-1" />
          <circle cx="100" cy="100" r="15" fill="none" className="stroke-cyan-500/10 stroke-[0.75]" />
          
          {/* Axis markers */}
          <line x1="25" y1="100" x2="175" y2="100" className="stroke-cyan-500/10 stroke-[0.5]" />
          <line x1="100" y1="25" x2="100" y2="175" className="stroke-cyan-500/10 stroke-[0.5]" />
        </g>

        {/* --- ROTATING HIGH-TECH CYBER STRUCTURES --- */}
        {/* Outer scale tick ring */}
        <g className="globe-ring-outer opacity-60">
          <circle cx="100" cy="100" r="70" fill="none" className="stroke-cyan-400/25 stroke-[1] stroke-dasharray-[6,12]" />
          <circle cx="100" cy="100" r="74" fill="none" className="stroke-indigo-400/20 stroke-[1.5] stroke-dasharray-[40,100]" />
          <circle cx="100" cy="100" r="78" fill="none" className="stroke-cyan-400/10 stroke-[0.75] stroke-dasharray-[3,3]" />
        </g>

        {/* Inner reverse navigation ring */}
        <g className="globe-ring-inner opacity-50">
          <circle cx="100" cy="100" r="52" fill="none" className="stroke-indigo-400/35 stroke-[1.25] stroke-dasharray-[15,30]" />
          <circle cx="100" cy="100" r="40" fill="none" className="stroke-cyan-400/20 stroke-[0.75]" />
        </g>

        {/* Rotating Radar Sweep beam */}
        <g className="globe-radar-sweep opacity-30">
          <line x1="100" y1="100" x2="100" y2="25" className="stroke-cyan-400 stroke-1" />
          <polygon points="100,100 100,25 115,28" fill="none" className="stroke-none fill-gradient-to-r from-cyan-400 to-transparent" opacity="0.3" />
        </g>

        {/* --- HIGH-ALTITUDE GLOBAL DATA FLIGHT PATHS --- */}
        <g className="filter" filter="url(#glow-globe-cyan)">
          {/* Stream 1: America -> Europe */}
          <path d="M 45 80 Q 95 30 145 75" fill="none" 
                stroke="#22d3ee" strokeWidth="2" strokeDasharray="140" strokeDashoffset="140" className="globe-stream-path" />
          
          {/* Stream 2: Africa -> Asia */}
          <path d="M 65 130 Q 105 165 145 125" fill="none" 
                stroke="#38bdf8" strokeWidth="1.75" strokeDasharray="140" strokeDashoffset="140" className="globe-stream-path" />

          {/* Stream 3: Australia -> America */}
          <path d="M 135 145 Q 75 140 55 95" fill="none" 
                stroke="#6366f1" strokeWidth="1.5" strokeDasharray="140" strokeDashoffset="140" className="globe-stream-path" />
        </g>

        {/* --- DYNAMIC PEER NODES WITH REAL CONCENTRIC EXPANSIONS --- */}
        <g>
          {/* Node 1: North America */}
          <g>
            <circle cx="45" cy="80" r="2.5" className="fill-cyan-400" />
            <circle cx="45" cy="80" r="1.2" className="fill-white" />
            <circle cx="45" cy="80" r="2" fill="none" className="globe-live-node stroke-cyan-400 stroke-[1.2]" />
          </g>

          {/* Node 2: Northern Europe */}
          <g>
            <circle cx="145" cy="75" r="2.5" className="fill-cyan-400" />
            <circle cx="145" cy="75" r="1.2" className="fill-white" />
            <circle cx="145" cy="75" r="2" fill="none" className="globe-live-node stroke-cyan-400 stroke-[1.2]" />
          </g>

          {/* Node 3: Southern Africa */}
          <g>
            <circle cx="65" cy="130" r="2.5" className="fill-sky-400" />
            <circle cx="65" cy="130" r="1.2" className="fill-white" />
            <circle cx="65" cy="130" r="2" fill="none" className="globe-live-node stroke-sky-400 stroke-[1.2]" />
          </g>

          {/* Node 4: East Asia */}
          <g>
            <circle cx="145" cy="125" r="2.5" className="fill-indigo-400" />
            <circle cx="145" cy="125" r="1.2" className="fill-white" />
            <circle cx="145" cy="125" r="2" fill="none" className="globe-live-node stroke-indigo-400 stroke-[1.2]" />
          </g>

          {/* Node 5: Oceania */}
          <g>
            <circle cx="135" cy="145" r="2.5" className="fill-teal-400" />
            <circle cx="135" cy="145" r="1.2" className="fill-white" />
            <circle cx="135" cy="145" r="2" fill="none" className="globe-live-node stroke-teal-400 stroke-[1.2]" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 25: Art & NFTs (Holographic Zero-G Orbit)
// ==========================================
export function Slide25ArtNFTs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Central holographic canvas hover float
      gsap.to(".art-canvas", {
        y: -10,
        rotationZ: "3",
        repeat: -1,
        yoyo: true,
        duration: 3.5,
        ease: "power1.inOut"
      });

      // 2. Infinite elegant orbital rotation of neon satellite chips
      gsap.to(".art-orbit-system", {
        rotation: 360,
        transformOrigin: "100px 100px",
        repeat: -1,
        duration: 18,
        ease: "none"
      });

      // 3. Staggered float scale actions for inner polygon colors
      gsap.to(".art-fluid", {
        scale: 1.08,
        opacity: 0.9,
        stagger: 0.4,
        repeat: -1,
        yoyo: true,
        duration: 2.2,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-art-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6px" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="art-canvas-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="art-fluid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {/* Orbit System Ring outlines */}
        <circle cx="100" cy="100" r="76" fill="none" className="stroke-indigo-500/10 stroke-1 stroke-dasharray-[6,8]" />
        
        {/* --- ROTATING ORBITS SYSTEM CHIPS --- */}
        <g className="art-orbit-system origin-center">
          {/* Orbit Satellite Chip 1 (Cyan Neon particle) */}
          <g filter="url(#glow-art-cyan)">
            <circle cx="100" cy="24" r="5" className="fill-cyan-400 stroke-[#02050c] stroke-1.5" />
            <circle cx="100" cy="24" r="1.5" className="fill-white" />
          </g>

          {/* Orbit Satellite Chip 2 (Violet Star) */}
          <g filter="url(#glow-art-cyan)">
            <polygon points="176,100 178,94 184,100 178,106" className="fill-fuchsia-400" />
          </g>

          {/* Orbit Satellite Chip 3 (Emerald square) */}
          <rect x="96" y="172" width="8" height="8" rx="2" className="fill-emerald-400 stroke-[#02050c] stroke-1.5 transform rotate-45" />
        </g>

        {/* --- CENTERING ABSTRACT ART HOLO PLATTER --- */}
        <g className="art-canvas origin-center filter drop-shadow-[0_8px_20px_rgba(168,85,247,0.25)]">
          
          {/* Glass floating platform easel */}
          <rect x="42" y="42" width="116" height="116" rx="16" fill="url(#art-canvas-grad)" className="stroke-indigo-400/40 stroke-2" />
          <rect x="48" y="48" width="104" height="104" rx="11" fill="#02040d" className="stroke-indigo-950 stroke-1.5" />
          
          {/* Cyber lines background framing */}
          <line x1="58" y1="48" x2="58" y2="152" className="stroke-fuchsia-500/5 stroke-1" />
          <line x1="142" y1="48" x2="142" y2="152" className="stroke-cyan-500/5 stroke-1" />

          {/* Dynamic organic fluids (The Abstract artwork) inside */}
          <g filter="url(#glow-art-cyan)">
            {/* Liquid shape layered vectors */}
            <path d="M 85 64 Q 100 48 115 64 T 130 96 T 100 136 T 70 96 Z" fill="url(#art-fluid-grad)" className="art-fluid opacity-85" />
            <path d="M 100 76 Q 112 60 120 78 T 115 106 T 100 124 T 80 100 Z" fill="#22d3ee" className="art-fluid opacity-40 mix-blend-color-dodge" />
          </g>

          {/* Mini NFT Verification Badge */}
          <rect x="110" y="58" width="32" height="12" rx="3" fill="#02050d" className="stroke-indigo-500/50 stroke-1" />
          
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 26: Health & Wellness (Polygonal Electric Heart)
// ==========================================
export function Slide26Health() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Organic double heartbeat elastic scale animation
      const heartTl = gsap.timeline({ repeat: -1 });
      heartTl.to(".well-heart-mesh", {
        scale: 1.15,
        duration: 0.14,
        ease: "power2.in"
      })
      .to(".well-heart-mesh", {
        scale: 0.95,
        duration: 0.1,
        ease: "power1.out"
      })
      .to(".well-heart-mesh", {
        scale: 1.08,
        duration: 0.14,
        ease: "power2.in"
      })
      .to(".well-heart-mesh", {
        scale: 1.0,
        duration: 0.65,
        ease: "power1.out"
      });

      // 2. High impact concentric glowing pulse ripple wave
      gsap.fromTo(".well-ripple-circle",
        { r: 40, opacity: 0.8 },
        {
          r: 90,
          opacity: 0,
          stagger: {
            each: 0.51, // Matches heart rate intervals
            repeat: -1
          },
          duration: 1.5,
          ease: "power1.out"
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-well-emerald" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="heart-poly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="60%" stopColor="#059669" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
        </defs>

        {/* --- CONCENTRIC HEARTBEAT SHOCKWAVE RIPPLES --- */}
        <g className="stroke-emerald-400" filter="url(#glow-well-emerald)">
          <circle cx="100" cy="95" r="40" fill="none" strokeWidth="2" className="well-ripple-circle opacity-0" />
          <circle cx="100" cy="95" r="40" fill="none" strokeWidth="1.5" className="well-ripple-circle opacity-0" />
        </g>

        {/* --- GEOMETRIC POLYGONAL MODERN HEART (REAL ACTION) --- */}
        <g className="well-heart-mesh origin-center filter drop-shadow-[0_0_15px_rgba(16,185,129,0.45)]" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          
          {/* Main detailed polygonal layout heart */}
          <path d="M 100 145 
                   C 48 108, 38 68, 70 48 
                   C 90 33, 100 48, 100 53 
                   C 100 48, 110 33, 130 48 
                   C 162 68, 152 108, 100 145 Z" 
                fill="url(#heart-poly-grad)" 
                stroke="#a7f3d0" 
                strokeWidth="2.5" 
                strokeLinejoin="round" />

          {/* Intricate digital low-poly mesh dividers */}
          <path d="M 100 53 L 100 145" className="stroke-emerald-900/35 stroke-1" />
          <path d="M 70 48 L 100 75 M 130 48 L 100 75" className="stroke-emerald-950/40 stroke-1" />
          <path d="M 52 75 L 100 95 M 148 75 L 100 95" className="stroke-emerald-950/40 stroke-1" />
          <path d="M 64 112 L 100 120 M 136 112 L 100 120" className="stroke-emerald-950/40 stroke-1" />

          {/* Central crystalline energy dot */}
          <circle cx="100" cy="85" r="4.5" fill="#fef08a" className="animate-pulse" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 27: Fashion & Beauty (Starlight Diamonds Sparkle)
// ==========================================
export function Slide27Fashion() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Beautiful staggered luxury twinkling starlights scaling and spinning around their EXACT center coordinates
      gsap.fromTo(".beauty-star-center",
        { scale: 0.1, rotation: 0, opacity: 0.4 },
        { scale: 1, rotation: 135, opacity: 1, svgOrigin: "100 100", repeat: -1, yoyo: true, duration: 1.6, ease: "back.out(1.5)" }
      );
      gsap.fromTo(".beauty-star-tr",
        { scale: 0.1, rotation: 0, opacity: 0.4 },
        { scale: 1, rotation: -135, opacity: 1, svgOrigin: "152 70", repeat: -1, yoyo: true, duration: 1.6, delay: 0.4, ease: "back.out(1.5)" }
      );
      gsap.fromTo(".beauty-star-bl",
        { scale: 0.1, rotation: 0, opacity: 0.4 },
        { scale: 1, rotation: 90, opacity: 1, svgOrigin: "52 130", repeat: -1, yoyo: true, duration: 1.6, delay: 0.8, ease: "back.out(1.5)" }
      );
      gsap.fromTo(".beauty-star-br",
        { scale: 0.1, opacity: 0.3 },
        { scale: 1.1, opacity: 1, svgOrigin: "145 132", repeat: -1, yoyo: true, duration: 1.2, delay: 1.2, ease: "sine.inOut" }
      );

      // 2. Continuous rotating background radial aura
      gsap.to(".beauty-bg-auras", {
        scale: 1.15,
        opacity: 0.4,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-beauty-rose" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="beauty-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="40%" stopColor="#ec4899" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient luxury purple/rose glowing background aura */}
        <circle cx="100" cy="100" r="65" fill="none" className="stroke-pink-500/10 stroke-[2] stroke-dasharray-[3,12]" />
        <circle cx="100" cy="100" r="55" fill="url(#beauty-core)" className="beauty-bg-auras opacity-25 filter blur-[3px]" />

        {/* --- STARLIGHT SPARKLING ASSEMBLEY --- */}
        {/* Diamond Center Core (Majestic star 1) */}
        <g id="beauty-core-star" className="beauty-star-center origin-center">
          <path d="M 100 50 Q 100 100, 50 100 Q 100 100, 100 150 Q 100 100, 150 100 Q 100 100, 100 50 Z" 
                fill="url(#beauty-core)" 
                className="stroke-pink-400 stroke-2 filter" 
                filter="url(#glow-beauty-rose)" />
          {/* Inner small sparkling diamond core */}
          <polygon points="100,90 110,100 100,110 90,100" className="fill-white" />
        </g>

        {/* Satellite Support Star 2 (Top Right) */}
        <g id="beauty-star-tr" className="beauty-star-tr origin-center filter" filter="url(#glow-beauty-rose)">
          <path d="M 152 50 Q 152 70, 132 70 Q 152 70, 152 90 Q 152 70, 172 70 Q 152 70, 152 50 Z" 
                fill="#f43f5e" />
        </g>

        {/* Satellite Support Star 3 (Bottom Left) */}
        <g id="beauty-star-bl" className="beauty-star-bl origin-center filter" filter="url(#glow-beauty-rose)">
          <path d="M 52 114 Q 52 130, 36 130 Q 52 130, 52 146 Q 52 130, 68 130 Q 52 130, 52 114 Z" 
                fill="#ec4899" />
        </g>

        {/* Satellite Support Star 4 (Mini gold sparkling) */}
        <g id="beauty-star-br" className="beauty-star-br origin-center">
          <circle cx="145" cy="132" r="3" fill="#fef08a" className="animate-ping" />
          <circle cx="145" cy="132" r="1.5" fill="#ffffff" />
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 28: Network Development/Referrals (Viral Cascading Spreader)
// ==========================================
export function Slide28Referrals() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate coordinates for binary tree up to 6 levels: 1 -> 2 -> 4 -> 8 -> 16 -> 32
  const levels: { x: number; y: number }[][] = [];
  const startY = 30;
  const dy = 28;
  const centerX = 110;

  // Level 0 (1 Node)
  levels.push([{ x: centerX, y: startY }]);

  // Level 1 (2 Nodes)
  levels.push([
    { x: centerX - 30, y: startY + dy },
    { x: centerX + 30, y: startY + dy }
  ]);

  // Level 2 (4 Nodes)
  levels.push([
    { x: centerX - 42, y: startY + 2 * dy },
    { x: centerX - 14, y: startY + 2 * dy },
    { x: centerX + 14, y: startY + 2 * dy },
    { x: centerX + 42, y: startY + 2 * dy }
  ]);

  // Level 3 (8 Nodes)
  const l3: { x: number; y: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const px = levels[2][i].x;
    l3.push({ x: px - 6, y: startY + 3 * dy });
    l3.push({ x: px + 6, y: startY + 3 * dy });
  }
  levels.push(l3);

  // Level 4 (16 Nodes)
  const l4: { x: number; y: number }[] = [];
  for (let i = 0; i < 8; i++) {
    const px = levels[3][i].x;
    l4.push({ x: px - 3, y: startY + 4 * dy });
    l4.push({ x: px + 3, y: startY + 4 * dy });
  }
  levels.push(l4);

  // Level 5 (32 Nodes)
  const l5: { x: number; y: number }[] = [];
  for (let i = 0; i < 16; i++) {
    const px = levels[4][i].x;
    l5.push({ x: px - 1.5, y: startY + 5 * dy });
    l5.push({ x: px + 1.5, y: startY + 5 * dy });
  }
  levels.push(l5);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });

      // Init State
      tl.set(".net-node-all", { scale: 0, opacity: 0 })
        .set(".net-line-all", { strokeDashoffset: 100 })
        .set(".net-label-all", { opacity: 0, x: -10 });

      // Build sequential fade and draw animations
      for (let L = 0; L <= 5; L++) {
        // Animate label on left scale axis
        tl.to(`.net-label-${L}`, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, L * 0.4);

        // Animate nodes of level L
        tl.to(`.net-node-${L}`, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, L * 0.4);

        if (L < 5) {
          // Draw connecting branches leading to L+1
          tl.to(`.net-line-from-${L}`, { strokeDashoffset: 0, duration: 0.4, ease: "power1.out" }, L * 0.4 + 0.15);
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const persianLabels = ["۱", "۲", "۴", "۸", "۱۶", "۳۲"];

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-referral-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- LEFT SCALE TIMELINE SYSTEM --- */}
        <line x1="20" y1="20" x2="20" y2="180" stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" />
        
        {persianLabels.map((val, L) => {
          const cy = startY + L * dy;
          return (
            <g key={L} className={`net-label-all net-label-${L}`}>
              {/* Timeline notch notch tick mark */}
              <line x1="18" y1={cy} x2="22" y2={cy} stroke="#38bdf8" strokeWidth="1.5" />
              {/* Persian label numerical value */}
              
            </g>
          );
        })}

        {/* --- CONNECTIONS LAYER --- */}
        <g stroke="#0ea5e9" strokeOpacity="0.45" fill="none">
          {levels.slice(0, 5).map((levelNodes, L) => (
            <g key={L}>
              {levels[L + 1].map((child, childIndex) => {
                const parent = levelNodes[Math.floor(childIndex / 2)];
                const strokeWidth = Math.max(0.5, 1.8 - L * 0.3);
                const strokeColor = L === 0 ? "#6366f1" : L < 3 ? "#06b6d4" : "#10b981";
                return (
                  <line
                    key={childIndex}
                    x1={parent.x}
                    y1={parent.y}
                    x2={child.x}
                    y2={child.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray="100"
                    strokeDashoffset="100"
                    className={`net-line-all net-line-from-${L}`}
                  />
                );
              })}
            </g>
          ))}
        </g>

        {/* --- EXPONENTIAL NODES LAYER --- */}
        <g filter="url(#glow-referral-cyan)">
          {levels.map((levelNodes, L) => {
            const r = Math.max(1.1, 5.0 - L * 0.8);
            // Color mapping matching node development levels
            const nodeClass = L === 0 
              ? "fill-indigo-500 stroke-indigo-100 stroke-[1.5]" 
              : L === 1 
                ? "fill-cyan-400 stroke-cyan-100 stroke-[1]"
                : L === 2
                  ? "fill-teal-400 stroke-teal-100 stroke-[0.5]"
                  : L === 3
                    ? "fill-emerald-400 stroke-none"
                    : "fill-emerald-500/90 stroke-none";

            return (
              <g key={L}>
                {levelNodes.map((node, i) => (
                  <circle
                    key={i}
                    cx={node.x}
                    cy={node.y}
                    r={r}
                    className={`net-node-all net-node-${L} ${nodeClass}`}
                  />
                ))}
              </g>
            );
          })}
        </g>

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 29: Time Travel to 2031 (Warp Dial)
// ==========================================
export function Slide29TimeTravel({ currentYear }: { currentYear?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeYear = currentYear !== undefined ? currentYear : 2031;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hands spin WILDLY forward, then snap beautifully with correct rotation origin centers
      const tl = gsap.timeline({ repeat: -1 });
      
      tl.set(".timewarp-hand-minute", { rotation: 0, svgOrigin: "100 100", filter: "none" })
        .set(".timewarp-hand-hour", { rotation: 0, svgOrigin: "100 100", filter: "none" })
        .set(".timewarp-blast", { opacity: 0, scale: 0.8 });

      // Wild warp spin forward
      tl.to(".timewarp-hand-minute", {
        rotation: 1800,
        svgOrigin: "100 100",
        filter: "blur(1.5px)",
        duration: 1.8,
        ease: "power2.inOut"
      })
      .to(".timewarp-hand-hour", {
        rotation: 360,
        svgOrigin: "100 100",
        filter: "blur(0.8px)",
        duration: 1.8,
        ease: "power2.inOut"
      }, "<")
      // Portal flashes / blast zone
      .to(".timewarp-blast", {
        opacity: 0.9,
        scale: 1.35,
        duration: 0.35,
        ease: "power3.out"
      }, "-=0.35")
      // Portal settles
      .to(".timewarp-blast", {
        opacity: 0,
        scale: 0.8,
        duration: 1.1,
        ease: "power1.inOut"
      })
      // Snap back stable when traveling wraps
      .to(".timewarp-hand-minute", {
        rotation: 0,
        svgOrigin: "100 100",
        filter: "none",
        duration: 1.0,
        ease: "elastic.out(1.1, 0.45)"
      }, "-=1.1")
      .to(".timewarp-hand-hour", {
        rotation: 0,
        svgOrigin: "100 100",
        filter: "none",
        duration: 1.0,
        ease: "elastic.out(1.1, 0.45)"
      }, "<")
      // Stable buffer delay
      .to(".timewarp-hand-minute", { duration: 1.5 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-warp-indigo" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="warp-shield-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#4f46e5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warp background portal vortex */}
        <circle cx="100" cy="100" r="55" fill="url(#warp-shield-grad)" className="timewarp-blast opacity-0 filter" filter="url(#glow-warp-indigo)" />
        <ellipse cx="100" cy="100" rx="72" ry="72" fill="none" className="stroke-indigo-500/15 stroke-[1.5] stroke-dasharray-[4,12]" />

        {/* High precision Chronos Bezel ring */}
        <circle cx="100" cy="100" r="62" fill="none" className="stroke-indigo-500/35 stroke-[2]" />
        
        {/* --- PRECISION ROTATING CLOCK NEEDLES --- */}
        {/* Minute hand pointing to 12 o'clock */}
        <line x1="100" y1="100" x2="100" y2="38" className="timewarp-hand-minute stroke-cyan-400 stroke-[2.5]" style={{ strokeLinecap: 'round', filter: 'drop-shadow(0 0 8px #22d3ee)' }} />
        {/* Hour hand pointing to 3 o'clock */}
        <line x1="100" y1="100" x2="134" y2="100" className="timewarp-hand-hour stroke-indigo-400 stroke-[2]" style={{ strokeLinecap: 'round' }} />

        {/* Chronometer Ticks inside */}
        <g className="stroke-indigo-400/40 stroke-1.5">
          <line x1="100" y1="38" x2="100" y2="43" />
          <line x1="100" y1="157" x2="100" y2="162" />
          <line x1="38" y1="100" x2="43" y2="100" />
          <line x1="157" y1="100" x2="162" y2="100" />
        </g>

        {/* Center hub stability pin */}
        <circle cx="100" cy="100" r="10" className="fill-[#02050c] stroke-indigo-400 stroke-2" />
        <circle cx="100" cy="100" r="4.5" className="fill-cyan-400 animate-pulse" />

        {/* Crystalline Year projection plaque overlay */}
        

      </svg>
    </div>
  );
}

// ==========================================
// SLIDE 30: CTA Future (Invite Portal)
// ==========================================
export function Slide30CTAChat() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Magnetic continuous floating hover gesture
      gsap.to(".cta-hub", {
        y: -10,
        scale: 1.03,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut"
      });

      // 2. Continuous portal ripple waves expanding outwards
      gsap.fromTo(".cta-pulse-wave",
        { r: 24, opacity: 0.95 },
        {
          r: 85,
          opacity: 0,
          stagger: {
            each: 0.75,
            repeat: -1
          },
          duration: 2.2,
          ease: "power2.out"
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] select-none">
        <defs>
          <filter id="glow-cta-emerald" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="cta-portal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>

        {/* Concentric invite portal ripples */}
        <g className="stroke-emerald-400" filter="url(#glow-cta-emerald)">
          <circle cx="100" cy="100" r="24" fill="none" className="cta-pulse-wave stroke-[1.5] opacity-0" />
          <circle cx="100" cy="100" r="24" fill="none" className="cta-pulse-wave stroke-[0.75] opacity-0" />
        </g>

        {/* Stable tracking perimeter ring */}
        <ellipse cx="100" cy="100" rx="72" ry="72" fill="none" className="stroke-emerald-500/10 stroke-[1] stroke-dasharray-[5,10]" />

        {/* --- PREMIUM FLOATING CTA DIAL HUB --- */}
        <g className="cta-hub origin-center filter drop-shadow-[0_4px_18px_rgba(16,185,129,0.35)]">
          
          {/* Main container sphere portal */}
          <circle cx="100" cy="100" r="32" fill="url(#cta-portal-grad)" className="stroke-emerald-200 stroke-2" />
          <circle cx="100" cy="100" r="28" fill="none" className="stroke-emerald-100/20 stroke-[1] stroke-dasharray-[2,3]" />

          {/* Cryptographic Hologram check symbols */}
          <g filter="url(#glow-cta-emerald)">
            {/* Elegant chat bubble visual vector details */}
            <path d="M 90 92 Q 88 92 88 94 V 104 Q 88 106 91 106 H 105 L 111 112 V 106 H 112 Q 114 106 114 104 V 94 Q 114 92 112 92 Z" 
                  fill="#ffffff" />
            
            {/* Direct message mini design points inside chat icon */}
            <circle cx="96" cy="98" r="1.5" fill="#10b981" />
            <circle cx="101" cy="98" r="1.5" fill="#10b981" />
            <circle cx="106" cy="98" r="1.5" fill="#10b981" />
          </g>

          {/* Core high-tech neon indicators */}
          <circle cx="100" cy="100" r="32" fill="none" className="stroke-emerald-300 stroke-1 filter" filter="url(#glow-cta-emerald)" opacity="0.3" />
        </g>

        {/* Spark node satellites */}
        <circle cx="58" cy="64" r="2" className="fill-emerald-400 animate-ping" />
        <circle cx="142" cy="136" r="1.5" className="fill-emerald-400 opacity-60" />

      </svg>
    </div>
  );
}


// ==========================================
// REUSABLE FALLBACK SLIDE (Elegant Glowing Tech Orb)
// ==========================================
export function SlideFallback({ id }: { id: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Orb breathing
      gsap.to(".fallback-orb", {
        scale: 1.08,
        opacity: 0.85,
        repeat: -1,
        yoyo: true,
        duration: 2.2,
        ease: "sine.inOut"
      });

      // 2. Slow rotation of technical grid lines inside
      gsap.to(".fallback-rings", {
        rotation: 360,
        transformOrigin: "100px 100px",
        repeat: -1,
        duration: 12,
        ease: "none"
      });

      // 3. Floating backup particle clouds
      gsap.to(".fallback-particle", {
        y: -15,
        opacity: 0,
        stagger: {
          each: 0.4,
          repeat: -1
        },
        duration: 2.5,
        ease: "power1.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, [id]);

  // Determine a themed color based on the slide category/type
  const theme = (() => {
    switch (id) {
      case 11: case 16:
        return { stroke: "stroke-rose-500", fill: "fill-rose-500", text: "text-rose-400", hex: "#f43f5e" };
      case 14: case 20: case 25:
        return { stroke: "stroke-cyan-500", fill: "fill-cyan-500", text: "text-cyan-400", hex: "#06b6d4" };
      case 13: case 15: case 24: case 29:
        return { stroke: "stroke-indigo-500", fill: "fill-indigo-500", text: "text-indigo-400", hex: "#6366f1" };
      case 12: case 17: case 21: case 26: case 28:
        return { stroke: "stroke-emerald-500", fill: "fill-emerald-500", text: "text-emerald-400", hex: "#10b981" };
      case 18: case 19:
        return { stroke: "stroke-teal-500", fill: "fill-teal-500", text: "text-teal-400", hex: "#14b8a6" };
      case 27:
        return { stroke: "stroke-pink-500", fill: "fill-pink-500", text: "text-pink-400", hex: "#ec4899" };
      default:
        return { stroke: "stroke-indigo-500", fill: "fill-indigo-500", text: "text-indigo-400", hex: "#6366f1" };
    }
  })();

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#02050c]/40 p-4 rounded-3xl overflow-hidden">
      <svg viewBox="0 0 200 200" className={`w-[180px] h-[180px] ${theme.text} select-none`}>
        
        {/* Particle nodes floating up */}
        <g className="opacity-40">
          <circle cx="85" cy="140" r="2" className="fallback-particle fill-current" />
          <circle cx="115" cy="130" r="1.5" className="fallback-particle fill-current" />
          <circle cx="100" cy="145" r="2.5" className="fallback-particle fill-current" />
        </g>

        {/* Rotating technical rings */}
        <g className="fallback-rings">
          <circle cx="100" cy="100" r="75" className="stroke-current opacity-10 fill-none stroke-[0.75]" />
          <circle cx="100" cy="100" r="68" className="stroke-current opacity-20 fill-none stroke-[1] stroke-dasharray-[4,12]" />
          <path d="M 100 25 L 100 35 M 100 165 L 100 175 M 25 100 L 35 100 M 165 100 L 175 100" className="stroke-current opacity-30 stroke-[1.5]" />
        </g>

        {/* Core Glowing Orb */}
        <g className="fallback-orb origin-center" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          {/* Radial blur circle glow */}
          <circle cx="100" cy="100" r="44" className={`${theme.fill} opacity-5 filter blur-sm`} />
          
          {/* Main capsule/sphere outline */}
          <circle cx="100" cy="100" r="42" className="fill-[#03081a]/95 stroke-current stroke-2" style={{ filter: `drop-shadow(0 0 8px ${theme.hex}40)` }} />
          <circle cx="100" cy="100" r="35" className="stroke-current opacity-25 fill-none stroke-1 stroke-dasharray-[2,4]" />
          
          {/* Center core target */}
          <circle cx="100" cy="100" r="10" className="stroke-current fill-none stroke-2" />
          <circle cx="100" cy="100" r="4" className="fill-current animate-pulse" />
          
          {/* Futuristic grid cross */}
          <line x1="82" y1="100" x2="118" y2="100" className="stroke-current opacity-35 stroke-[0.75]" />
          <line x1="100" y1="82" x2="100" y2="118" className="stroke-current opacity-35 stroke-[0.75]" />
        </g>
        
      </svg>
    </div>
  );
}


