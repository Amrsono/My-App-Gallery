const TribalPatternSvg = ({ side }: { side: 'left' | 'right' }) => (
  <svg
    className={`tribal-ribbon-svg tribal-ribbon-svg-${side}`}
    viewBox="0 0 120 800"
    preserveAspectRatio="xMidYMin slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`tribalFade-${side}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#05070a" stopOpacity="0.15" />
        <stop offset="18%" stopColor="#cfd6df" stopOpacity="0.55" />
        <stop offset="40%" stopColor="#4b5563" stopOpacity="0.45" />
        <stop offset="65%" stopColor="#9aa4b2" stopOpacity="0.5" />
        <stop offset="85%" stopColor="#1f242c" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#05070a" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id={`tribalMetal-${side}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#0a0d12" stopOpacity="0.9" />
        <stop offset="45%" stopColor="#6b7280" stopOpacity="0.55" />
        <stop offset="80%" stopColor="#d1d5db" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#05070a" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Full-height repeating tribal tattoo column */}
    <g fill={`url(#tribalFade-${side})`}>
      {/* Top Spine Motif */}
      <path d="M12,0 C28,45 52,55 46,105 C42,140 16,158 8,200 C24,182 54,164 62,126 C72,78 44,44 26,0 Z" />
      <path d="M36,20 C68,38 96,74 88,128 C82,168 50,192 24,218 C62,196 102,166 108,118 C114,68 78,30 36,20 Z" opacity="0.72" />
      <path d="M6,96 C26,112 40,136 34,166 C28,188 14,202 4,216 C26,206 46,186 50,158 C56,126 34,104 6,96 Z" opacity="0.88" />
      <path d="M62,142 C82,160 88,188 76,222 C66,246 42,260 18,274 C52,264 82,248 94,214 C106,180 92,150 62,142 Z" opacity="0.6" />

      {/* Center Interlocking Tribal Diamond */}
      <path d="M14,240 L54,288 L14,336 L34,288 Z" opacity="0.9" />
      <path d="M22,226 C64,254 96,282 106,330 C94,368 62,394 22,422 C54,386 80,360 86,326 C92,292 64,264 22,226 Z" opacity="0.65" />
      <path d="M8,310 C38,324 58,348 56,386 C54,422 28,448 6,472 C42,452 72,424 74,380 C76,342 46,316 8,310 Z" opacity="0.82" />
      <path d="M46,374 C76,396 92,430 82,472 C74,504 48,526 16,544 C56,528 92,502 102,462 C110,420 88,386 46,374 Z" opacity="0.58" />

      {/* Lower Sweeping Blades */}
      <path d="M10,468 C34,496 48,530 42,576 C36,612 16,634 4,656 C28,638 56,610 62,566 C68,522 46,488 10,468 Z" opacity="0.85" />
      <path d="M36,528 C70,546 98,582 90,636 C84,676 54,704 20,730 C64,708 104,676 110,628 C116,576 82,538 36,528 Z" opacity="0.62" />
      <path d="M14,624 L48,668 L14,712 L30,668 Z" opacity="0.88" />
      <path d="M8,690 C34,716 52,746 46,796 C44,800 44,800 44,800 L64,800 C70,750 48,710 8,690 Z" opacity="0.72" />
    </g>

    {/* Subtle Silver Edge Highlights */}
    <g fill="none" stroke={`url(#tribalMetal-${side})`} strokeWidth="1.2">
      <path d="M2,0 L2,800" strokeOpacity="0.65" />
      <path d="M20,40 C58,72 80,116 70,170 C62,212 32,238 14,264" />
      <path d="M18,288 C58,314 82,350 76,396 C70,438 42,468 14,498" />
      <path d="M22,520 C62,550 86,590 78,642 C70,686 42,720 14,756" />
    </g>
  </svg>
);

const TribalRibbons = () => {
  return (
    <div className="tribal-ribbons" aria-hidden="true">
      <div className="tribal-ribbon tribal-ribbon-left">
        <TribalPatternSvg side="left" />
      </div>
      <div className="tribal-ribbon tribal-ribbon-right">
        <TribalPatternSvg side="right" />
      </div>
    </div>
  );
};

export default TribalRibbons;
