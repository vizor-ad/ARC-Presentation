import React, { useRef } from 'react';

// Slide 21: Web3 Wallets / You are your own bank
export function Slide21SelfCustodyWallet({ id = 21 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#05060f] p-4 rounded-3xl overflow-hidden border border-indigo-500/20 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-shield-breath { animation: shield-glow 3s ease-in-out infinite alternate; }
              .gsap-key-float { animation: item-float 3s ease-in-out infinite alternate; }
              @keyframes shield-glow { 0% { filter: drop-shadow(0 0 4px #4f46e5); stroke: #6366f1; opacity: 0.8; } 100% { filter: drop-shadow(0 0 16px #818cf8); stroke: #a5b4fc; opacity: 1; } }
              @keyframes item-float { 0% { transform: translateY(0px); filter: drop-shadow(0 0 2px #38bdf8); } 100% { transform: translateY(-4px); filter: drop-shadow(0 0 10px #7dd3fc); } }
            `}
          </style>
          <filter id="neon21">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Digital Wallet / Smartphone Base */}
        <g stroke="#4f46e5" strokeWidth="1.5" fill="#05060f" strokeLinejoin="round">
          {/* Phone body */}
          <rect x="35" y="55" width="30" height="40" rx="3" />
          {/* Screen inner edge */}
          <rect x="39" y="59" width="22" height="28" rx="1" fill="none" stroke="#312e81" strokeWidth="1" />
          {/* Home button / Indicator */}
          <line x1="46" y1="91" x2="54" y2="91" strokeLinecap="round" />
          
          {/* Glowing connector from phone to shield perfectly centered */}
          <line x1="50" y1="55" x2="50" y2="48" stroke="#6366f1" strokeDasharray="2 3" fill="none" opacity="0.6" />
        </g>

        {/* Floating Security Shield with Breathing Animation */}
        <g strokeLinecap="round" strokeLinejoin="round" className="gsap-shield-breath" fill="none" strokeWidth="1.5">
          <path d="M 50 12 L 68 20 L 68 35 C 68 48 50 60 50 60 C 50 60 32 48 32 35 L 32 20 Z" fill="#05060f" />
          <path d="M 50 16 L 64 23 L 64 35 C 64 45 50 55 50 55 C 50 55 36 45 36 35 L 36 23 Z" stroke="#4f46e5" opacity="0.5" />
        </g>

        {/* Internal Glowing Private Key cleanly aligned inside shield */}
        <g stroke="#38bdf8" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="gsap-key-float" filter="url(#neon21)">
          {/* Key Head */}
          <circle cx="50" cy="26" r="4" />
          {/* Key Shaft */}
          <line x1="50" y1="30" x2="50" y2="42" />
          {/* Key Teeth */}
          <line x1="50" y1="36" x2="54" y2="36" />
          <line x1="50" y1="40" x2="55" y2="40" />
        </g>
      </svg>
    </div>
  );
}

// Slide 22: DEX / Trade directly, without intermediaries
export function Slide22DecentralizedExchange({ id = 22 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#070404] p-4 rounded-3xl overflow-hidden border border-rose-500/20 shadow-[0_0_30px_rgba(244,63,94,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-swap-spin { animation: spin-arrow 4s linear infinite; transform-origin: 50px 45px; }
              .gsap-coin-glow { animation: coin-pulse 2s ease-in-out infinite alternate; }
              @keyframes spin-arrow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes coin-pulse { 0% { filter: drop-shadow(0 0 4px #ec4899); } 100% { filter: drop-shadow(0 0 12px #f472b6); } }
            `}
          </style>
          <filter id="neon22">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Faded Central Bank crossed out (Background) */}
        <g stroke="#94a3b8" strokeWidth="1.5" fill="none" opacity="0.25">
          <path d="M 50 65 L 35 75 L 65 75 Z" strokeLinejoin="round" />
          <rect x="35" y="80" width="30" height="5" />
          <line x1="38" y1="75" x2="38" y2="80" />
          <line x1="46" y1="75" x2="46" y2="80" />
          <line x1="54" y1="75" x2="54" y2="80" />
          <line x1="62" y1="75" x2="62" y2="80" />
          {/* Prohibition / Cancel Line */}
          <line x1="30" y1="90" x2="70" y2="60" stroke="#ef4444" strokeWidth="2.5" />
        </g>

        {/* Infinite Swap Arrows between coins */}
        <g stroke="#38bdf8" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="gsap-swap-spin" filter="url(#neon22)">
          {/* Top Arc -> Right */}
          <path d="M 40 40 A 12 12 0 0 1 60 40" />
          <polygon points="60,40 56,36 60,40 64,40" fill="#38bdf8" />
          {/* Bottom Arc -> Left */}
          <path d="M 60 50 A 12 12 0 0 1 40 50" />
          <polygon points="40,50 44,54 40,50 36,50" fill="#38bdf8" />
        </g>

        {/* Left Coin (Asset A) cleanly isolated */}
        <g className="gsap-coin-glow" fill="#070404" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="25" cy="45" r="14" />
          {/* Etheruem diamond inside */}
          <path d="M 25 35 L 20 45 L 25 48 L 30 45 Z" fill="none" />
          <path d="M 20 47 L 25 55 L 30 47 Z" fill="none" />
          <line x1="25" y1="35" x2="25" y2="48" />
        </g>

        {/* Right Coin (Asset B) cleanly isolated */}
        <g className="gsap-coin-glow" fill="#070404" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '1s' }}>
          <circle cx="75" cy="45" r="14" />
          {/* Abstract B inside */}
          <line x1="72" y1="36" x2="72" y2="54" />
          <path d="M 72 38 L 76 38 A 3.5 3.5 0 0 1 76 45 L 72 45" fill="none" />
          <path d="M 72 45 L 77 45 A 3.5 3.5 0 0 1 77 52 L 72 52" fill="none" />
          <line x1="74" y1="34" x2="74" y2="38" />
          <line x1="74" y1="52" x2="74" y2="56" />
        </g>

      </svg>
    </div>
  );
}

// Slide 23: Liquidity Pools / Earn the fees
export function Slide23LiquidityPools({ id = 23 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010408] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_40px_rgba(16,185,129,0.14)] animate-fade-in">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#021410_1px,transparent_1px),linear-gradient(to_bottom,#021410_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-pulse-validator { animation: float-validate 3s ease-in-out infinite alternate; }
              .gsap-flow-stream-l { animation: stream-flows 1.8s linear infinite; }
              .gsap-flow-stream-r { animation: stream-flows 1.8s linear infinite; animation-delay: 0.9s; }
              .gsap-stamp-rotate { animation: stamp-spin 10s linear infinite; transform-origin: 50px 52px; }
              
              .gsap-receipt-up-1 { animation: float-receipt-1 3.2s ease-in infinite; opacity: 0; transform: translate(50px, 46px) scale(0.5); }
              .gsap-receipt-up-2 { animation: float-receipt-2 3.2s ease-in infinite; animation-delay: 1.6s; opacity: 0; transform: translate(50px, 46px) scale(0.5); }
              
              @keyframes float-validate { 0% { transform: translateY(0px); filter: drop-shadow(0 0 2px #10b981); } 100% { transform: translateY(-3px); filter: drop-shadow(0 0 12px #34d399); } }
              @keyframes stream-flows { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
              @keyframes stamp-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes float-receipt-1 {
                0% { transform: translate(50px, 46px) translateY(0px) scale(0.5); opacity: 0; }
                15% { opacity: 1; }
                85% { opacity: 1; filter: drop-shadow(0 0 4px #34d399); }
                100% { transform: translate(50px, 46px) translateY(-32px) scale(1.1); opacity: 0; }
              }
              @keyframes float-receipt-2 {
                0% { transform: translate(50px, 46px) translateY(0px) scale(0.5); opacity: 0; }
                15% { opacity: 1; }
                85% { opacity: 1; filter: drop-shadow(0 0 4px #34d399); }
                100% { transform: translate(50px, 46px) translateY(-32px) scale(1.1); opacity: 0; }
              }
            `}
          </style>
          
          <filter id="neon23-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="party-a-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.01" />
          </linearGradient>

          <linearGradient id="party-b-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#db2777" stopOpacity="0.01" />
          </linearGradient>

          <linearGradient id="shield-grad-23" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Concentric high-tech technical orbits */}
        <circle cx="50" cy="52" r="45" fill="none" stroke="#052018" strokeWidth="0.5" />
        <circle cx="50" cy="52" r="41" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.3" />

        {/* Pipeline from left wallet (Party A) to center validator */}
        <path d="M 22 52 C 34 52, 36 52, 44 52" stroke="#38bdf8" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="gsap-flow-stream-l" opacity="0.8" />
        
        {/* Pipeline from right wallet (Party B) to center validator */}
        <path d="M 78 52 C 66 52, 64 52, 56 52" stroke="#f472b6" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="gsap-flow-stream-r" opacity="0.8" />

        {/* PARTY A: Sender Wallet Mobile Capsule (Left) */}
        <g>
          <rect x="5" y="32" width="18" height="36" rx="4" fill="url(#party-a-grad)" stroke="#0ea5e9" strokeWidth="1.2" filter="url(#neon23-glow)" />
          
          {/* Internal cell-wallet design */}
          <rect x="8" y="35" width="12" height="30" rx="2" fill="#020813" stroke="#0284c7" strokeWidth="0.5" opacity="0.6" />
          
          {/* Biometric Scan Fingerprint Icon inside */}
          <circle cx="14" cy="48" r="3" fill="none" stroke="#22d3ee" strokeWidth="0.8" />
          <path d="M 12 48 Q 14 45 16 48" stroke="#22d3ee" strokeWidth="0.8" fill="none" />
          <path d="M 11 50 Q 14 47 17 50" stroke="#22d3ee" strokeWidth="0.8" fill="none" />
          
          <circle cx="14" cy="61" r="1.2" fill="#38bdf8" />
          
          <foreignObject x="5" y="38" width="18" height="6">
            <div className="w-full h-full flex items-center justify-center text-[#38bdf8] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.0px', fontFamily: 'system-ui, sans-serif' }}>
              فرستنده
            </div>
          </foreignObject>
        </g>

        {/* PARTY B: Recipient Wallet Mobile Capsule (Right) */}
        <g>
          <rect x="77" y="32" width="18" height="36" rx="4" fill="url(#party-b-grad)" stroke="#ec4899" strokeWidth="1.2" filter="url(#neon23-glow)" />
          
          {/* Internal cell-wallet design */}
          <rect x="80" y="35" width="12" height="30" rx="2" fill="#0c0209" stroke="#db2777" strokeWidth="0.5" opacity="0.6" />
          
          {/* Green Vault Lock Check inside */}
          <circle cx="86" cy="48" r="3" fill="none" stroke="#f472b6" strokeWidth="0.8" />
          <polyline points="84.5,48 85.5,49 87.5,47" stroke="#f472b6" strokeWidth="0.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          <circle cx="86" cy="61" r="1.2" fill="#ec4899" />

          <foreignObject x="77" y="38" width="18" height="6">
            <div className="w-full h-full flex items-center justify-center text-[#f472b6] font-bold text-center select-none" style={{ direction: 'rtl', fontSize: '2.0px', fontFamily: 'system-ui, sans-serif' }}>
              گیرنده
            </div>
          </foreignObject>
        </g>

        {/* CENTER CRYPTOGRAPHIC VALIDATION SEAL CORE */}
        <g className="gsap-pulse-validator">
          {/* Symmetrical glowing base frame hex/shield */}
          <polygon points="50,37 63,44.5 63,59.5 50,67 37,59.5 37,44.5" fill="url(#shield-grad-23)" stroke="#10b981" strokeWidth="1.4" filter="url(#neon23-glow)" />
          
          {/* Symmetrical security check concentric circles */}
          <circle cx="50" cy="52" r="10" fill="none" stroke="#6ee7b7" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.5" />
          
          {/* Rotating cryptographic validation dial */}
          <g className="gsap-stamp-rotate">
            <circle cx="50" cy="52" r="7.5" fill="none" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4 2" />
          </g>

          {/* Secure Checkmark of successful validation */}
          <polyline points="46.5,52 49,54.5 54,49.5" stroke="#34d399" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Dynamic transaction flow receipts floating out seamlessly */}
        <g>
          {/* Receipt 1 - Safely anchored with static SVG translate */}
          <g className="gsap-receipt-up-1">
            <rect x="-8" y="-4" width="16" height="8" rx="1.5" fill="#042c1c" stroke="#34d399" strokeWidth="0.5" opacity="0.9" />
            <foreignObject x="-8" y="-4" width="16" height="8">
              <div className="w-full h-full flex flex-col items-center justify-center select-none text-[2.2px] leading-tight font-black text-[#52fa90]" style={{ direction: 'rtl', fontFamily: 'system-ui, sans-serif' }}>
                <div>تأیید شد</div>
                <div style={{ fontSize: '1.4px', opacity: 0.8, fontFamily: 'monospace' }}>SEC_OK_09</div>
              </div>
            </foreignObject>
          </g>
          
          {/* Receipt 2 - Safely anchored with static SVG translate */}
          <g className="gsap-receipt-up-2">
            <rect x="-8" y="-4" width="16" height="8" rx="1.5" fill="#042c1c" stroke="#34d399" strokeWidth="0.5" opacity="0.9" />
            <foreignObject x="-8" y="-4" width="16" height="8">
              <div className="w-full h-full flex flex-col items-center justify-center select-none text-[2.2px] leading-tight font-black text-[#52fa90]" style={{ direction: 'rtl', fontFamily: 'system-ui, sans-serif' }}>
                <div>امضا شد</div>
                <div style={{ fontSize: '1.4px', opacity: 0.8, fontFamily: 'monospace' }}>TX_SIG_23</div>
              </div>
            </foreignObject>
          </g>
        </g>
      </svg>
    </div>
  );
}

// Slide 24: Absolute Transparency / Ledger verify
export function Slide24AbsoluteTransparency({ id = 24 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#010603] p-4 rounded-3xl overflow-hidden border border-emerald-500/25 shadow-[0_0_40px_rgba(16,185,129,0.14)] animate-fade-in">
      {/* Background cyber grid decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.08)_0%,transparent_70%)] opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#02140d_1px,transparent_1px),linear-gradient(to_bottom,#02140d_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />

      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[260px] sm:h-[260px] select-none z-10">
        <defs>
          <filter id="neon24-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="ledger-grad-24" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.02" />
          </linearGradient>

          <style>
            {`
              .gsap-scan-sweep { animation: scanner-sweep 3s ease-in-out infinite; }
              .gsap-rot-dial { animation: dial-spin 12s linear infinite; transform-origin: 50px 50px; }
              .gsap-node-pulse { animation: pulse-dot 1.5s ease-in-out infinite alternate; }
              .gsap-packet-flow { animation: packet-move 2.4s linear infinite; }
              
              @keyframes scanner-sweep {
                0% { transform: translateY(18px); opacity: 0.1; }
                50% { opacity: 1; filter: drop-shadow(0 0 8px #10b981); }
                100% { transform: translateY(82px); opacity: 0.1; }
              }
              @keyframes dial-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              @keyframes pulse-dot { 0% { r: 1.2; opacity: 0.5; } 100% { r: 2.2; opacity: 1; } }
              @keyframes packet-move {
                0% { stroke-dashoffset: 20; }
                100% { stroke-dashoffset: 0; }
              }
            `}
          </style>
        </defs>

        {/* Outer technical orbits */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="#051f15" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="43" fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="1 5" opacity="0.3" />

        {/* Chronological block chain pathways */}
        <line x1="28" y1="50" x2="38" y2="50" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" className="gsap-packet-flow" />
        <line x1="62" y1="50" x2="72" y2="50" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" className="gsap-packet-flow" />

        {/* Left Block (Absolute Coordinates) */}
        <g stroke="#10b981" strokeWidth="1.2" fill="none" filter="url(#neon24-glow)">
          <rect x="6" y="32" width="22" height="36" rx="4" fill="url(#ledger-grad-24)" />
          <line x1="9" y1="44" x2="25" y2="44" stroke="#047857" strokeWidth="0.8" />
          <circle cx="17" cy="38" r="1.5" fill="#34d399" className="gsap-node-pulse" />
          <foreignObject x="7" y="48" width="20" height="15">
            <div className="w-full h-full flex flex-col items-center justify-center text-[#a7f3d0] font-black text-center select-none" style={{ direction: 'rtl', fontSize: '1.8px', fontFamily: 'system-ui, sans-serif' }}>
              <div>بلوک قدیمی</div>
              <div style={{ fontSize: '1.2px', opacity: 0.7, fontFamily: 'monospace', marginTop: '1px' }}>H_001A7</div>
            </div>
          </foreignObject>
        </g>

        {/* Middle Block (Active ledger block being scanned) */}
        <g stroke="#34d399" strokeWidth="1.5" fill="none" filter="url(#neon24-glow)">
          <rect x="38" y="32" width="24" height="36" rx="4" fill="url(#ledger-grad-24)" />
          <line x1="41" y1="44" x2="59" y2="44" stroke="#10b981" strokeWidth="1" />
          
          <rect x="46" y="35" width="8" height="6" rx="1.5" fill="#064e3b" stroke="#34d399" strokeWidth="0.6" />
          <polyline points="48.5,38 50,39.5 52,37" stroke="#34d399" strokeWidth="0.8" fill="none" />
          
          <foreignObject x="39" y="47" width="22" height="18">
            <div className="w-full h-full flex flex-col items-center justify-center text-[#e6fdf1] font-bold text-center leading-tight select-none" style={{ direction: 'rtl', fontSize: '2.0px', fontFamily: 'system-ui, sans-serif' }}>
              <div>دفتر کل عمومی</div>
              <div className="text-[#34d399] font-black" style={{ fontSize: '1.6px', fontFamily: 'monospace' }}>شفافیت مطلق</div>
            </div>
          </foreignObject>
        </g>

        {/* Right Block (New Block) */}
        <g stroke="#10b981" strokeWidth="1.2" fill="none" filter="url(#neon24-glow)">
          <rect x="72" y="32" width="22" height="36" rx="4" fill="url(#ledger-grad-24)" />
          <line x1="75" y1="44" x2="91" y2="44" stroke="#047857" strokeWidth="0.8" />
          <circle cx="83" cy="38" r="1.5" fill="#34d399" className="gsap-node-pulse" />
          <foreignObject x="73" y="48" width="20" height="15">
            <div className="w-full h-full flex flex-col items-center justify-center text-[#a7f3d0] font-black text-center select-none" style={{ direction: 'rtl', fontSize: '1.8px', fontFamily: 'system-ui, sans-serif' }}>
              <div>بلوک جدید</div>
              <div style={{ fontSize: '1.2px', opacity: 0.7, fontFamily: 'monospace', marginTop: '1px' }}>H_001B9</div>
            </div>
          </foreignObject>
        </g>

        {/* Audit Scan laser line */}
        <g filter="url(#neon24-glow)">
          <line x1="5" y1="0" x2="95" y2="0" stroke="#6ee7b7" strokeWidth="1.2" className="gsap-scan-sweep" />
          <line x1="10" y1="-0.8" x2="90" y2="-0.8" stroke="#34d399" strokeWidth="0.5" className="gsap-scan-sweep" opacity="0.6" />
        </g>

        {/* Lock indicator verifying chain integrity at center bottom */}
        <g stroke="#34d399" strokeWidth="0.8" fill="none">
          <rect x="46" y="73" width="8" height="6" rx="1.5" fill="#042c1c" />
          <path d="M 48,73 C 48,70.5 52,70.5 52,73" />
          <circle cx="50" cy="76" r="0.6" fill="#34d399" />
        </g>
      </svg>
    </div>
  );
}

// Slide 25: The New Economy / Fully decentralized ecosystem
export function Slide25DecentralizedEcosystem({ id = 25 }: { id?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center bg-[#050308] p-4 rounded-3xl overflow-hidden border border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.15)]">
      <svg viewBox="0 0 100 100" className="w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] select-none z-10">
        <defs>
          <style>
            {`
              .gsap-core-pulse { animation: crystal 3s ease-in-out infinite alternate; }
              /* Offset matches dasharray beautifully for frictionless stream */
              .gsap-core-flow { animation: hub-stream 2.5s linear infinite; }
              .gsap-rev-flow { animation: hub-stream 2.5s linear infinite reverse; }
              @keyframes crystal { 0% { filter: drop-shadow(0 0 5px #d946ef); transform: scale(0.95); } 100% { filter: drop-shadow(0 0 20px #f0abfc); transform: scale(1.05); } }
              @keyframes hub-stream { from { stroke-dashoffset: 20; } to { stroke-dashoffset: 0; } }
            `}
          </style>
          <filter id="neon25">
            <feGaussianBlur stdDeviation="1.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Dark Interconnected Lines Background Framework */}
        <g stroke="#3f3f46" strokeWidth="1" fill="none" opacity="0.5">
           <circle cx="50" cy="50" r="35" strokeDasharray="4 4" />
           <polygon points="50,15 85,50 50,85 15,50 Z" />
        </g>

        {/* Thick Neon Data Paths to the 4 corners looping */}
        <g stroke="#d946ef" strokeWidth="1.5" fill="none" strokeDasharray="4 6" filter="url(#neon25)" opacity="0.8">
           {/* Top path flowing up */}
           <line x1="50" y1="40" x2="50" y2="25" className="gsap-core-flow" />
           {/* Right path flowing right */}
           <line x1="60" y1="50" x2="75" y2="50" className="gsap-core-flow" />
           {/* Bottom path flowing down */}
           <line x1="50" y1="60" x2="50" y2="75" className="gsap-core-flow" />
           {/* Left path flowing left */}
           <line x1="40" y1="50" x2="25" y2="50" className="gsap-core-flow" />
        </g>

        {/* Orbiting Hub Icons exactly mapped to compass points */}
        <g stroke="#c084fc" strokeWidth="1.2" fill="#050308" strokeLinecap="round" strokeLinejoin="round">
           {/* Top: Wallet Hub (50, 15) */}
           <rect x="44" y="10" width="12" height="10" rx="1.5" />
           <circle cx="53" cy="15" r="1" stroke="none" fill="#e879f9" />
           <line x1="44" y1="13" x2="56" y2="13" opacity="0.5" />

           {/* Right: Smart Contract Hub (85, 50) */}
           <path d="M 80 44 L 88 44 L 90 46 L 90 56 L 80 56 Z" />
           <line x1="83" y1="48" x2="87" y2="48" />
           <line x1="83" y1="52" x2="86" y2="52" />

           {/* Bottom: Growth Chart Hub (50, 85) */}
           <rect x="44" y="80" width="12" height="10" />
           <polyline points="46,88 49,84 51,86 54,82" stroke="#e879f9" />

           {/* Left: Security Shield Hub (15, 50) */}
           <path d="M 10 44 L 20 44 L 20 52 C 20 55 15 57 15 57 C 15 57 10 55 10 52 Z" />
           <circle cx="15" cy="49" r="1.5" stroke="#e879f9" />
        </g>

        {/* Central Core Crystal representing the beating heart of Web3 */}
        <g className="gsap-core-pulse" transformOrigin="50 50">
           {/* Outer Diamond Shell cleanly closed */}
           <path d="M 50 34 L 62 50 L 50 66 L 38 50 Z" fill="#050308" stroke="#f0abfc" strokeWidth="1.5" strokeLinejoin="round" />
           {/* Inner Core facet cuts mapping */}
           <path d="M 50 40 L 56 50 L 50 60 L 44 50 Z" fill="none" stroke="#e879f9" strokeWidth="1" />
           <line x1="50" y1="34" x2="50" y2="40" stroke="#f0abfc" />
           <line x1="50" y1="66" x2="50" y2="60" stroke="#f0abfc" />
           <line x1="38" y1="50" x2="44" y2="50" stroke="#f0abfc" />
           <line x1="62" y1="50" x2="56" y2="50" stroke="#f0abfc" />
           {/* Symmetrical Tiny energy dot in absolute center */}
           <circle cx="50" cy="50" r="1" fill="#fdf4ff" stroke="none" />
        </g>
      </svg>
    </div>
  );
}
