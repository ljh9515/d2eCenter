'use client';



export function LiveFeedSection() {
  return (
    <section className="cta-section" data-screen-label="08 CTA">
      <div className="section-head centered-tight">
        <div className="section-label" style={{ justifyContent: 'center' }}>08 / START</div>
        <h2 className="centered-tight-title">지금 시작하고 <em>보상</em>받기</h2>
        <p className="centered-tight-sub">Tesla를 연동하고 매 주행마다 보상을 획득하세요. 간단한 설정으로 생태계에 참여할 수 있습니다.</p>
        <div className="cta-btn-row">
          <a href="https://play.google.com/store/apps/details?id=com.amod2e20" target="_blank" rel="noopener noreferrer" className="ld-btn ld-btn-primary">
            <span>연동하기</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
          </a>
          <a href="/leaderboard" className="ld-btn ld-btn-ghost">
            <span>자세히</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
          </a>
        </div>
      </div>

      <div className="cta-visual">
        <svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
          <defs>
            <linearGradient id="cta-glow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
              <stop offset="50%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.7" />
              <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cta-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
            </linearGradient>
            <pattern id="cta-grid" width="48" height="40" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="1200" height="480" fill="url(#cta-grid)" />

          {/* Horizon line */}
          <line x1="0" y1="320" x2="1200" y2="320" stroke="url(#cta-glow)" strokeWidth="1" />

          {/* Tesla silhouette — left */}
          <g transform="translate(140, 220)">
            <path d="M0,80 L20,40 L60,30 L120,20 L180,20 L240,30 L280,40 L300,80 L300,100 L0,100 Z"
            fill="rgba(10,16,18,0.95)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M70,38 L100,28 L200,28 L230,38 L220,75 L80,75 Z" fill="rgba(170,220,190,0.06)" stroke="rgba(170,220,190,0.4)" strokeWidth="1" />
            <circle cx="80" cy="100" r="14" fill="rgba(10,16,18,1)" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
            <circle cx="80" cy="100" r="6" fill="rgba(170,220,190,0.3)" />
            <circle cx="220" cy="100" r="14" fill="rgba(10,16,18,1)" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
            <circle cx="220" cy="100" r="6" fill="rgba(170,220,190,0.3)" />
            <text x="150" y="130" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="rgba(170,220,190,0.7)" letterSpacing="2">TESLA · CONNECTED</text>
          </g>

          {/* Connection arc */}
          <path d="M450,260 Q600,140 750,260" fill="none" stroke="oklch(0.84 0.19 150)" strokeWidth="1.4" strokeDasharray="3 4" opacity="0.7" />
          <circle r="3.5" fill="oklch(0.95 0.2 150)">
            <animateMotion dur="2.4s" repeatCount="indefinite" path="M450,260 Q600,140 750,260" />
          </circle>
          <circle r="3.5" fill="oklch(0.95 0.2 150)" opacity="0.6">
            <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M450,260 Q600,140 750,260" />
          </circle>
          <circle r="3.5" fill="oklch(0.95 0.2 150)" opacity="0.4">
            <animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path="M450,260 Q600,140 750,260" />
          </circle>

          {/* Reward / network node — right */}
          <g transform="translate(820, 200)">
            <rect x="0" y="0" width="240" height="120" fill="rgba(10,16,18,0.95)" stroke="rgba(170,220,190,0.55)" strokeWidth="1.4" />
            <text x="20" y="28" fontFamily="JetBrains Mono" fontSize="10" fill="rgba(255,255,255,0.5)" letterSpacing="2">REWARD STREAM</text>
            <text x="20" y="64" fontFamily="Space Grotesk" fontSize="32" fill="oklch(0.95 0.2 150)" fontWeight="500">+0.214</text>
            <text x="120" y="64" fontFamily="JetBrains Mono" fontSize="13" fill="rgba(255,255,255,0.5)">AMO</text>
            <line x1="20" y1="80" x2="220" y2="80" stroke="rgba(255,255,255,0.1)" />
            <text x="20" y="100" fontFamily="JetBrains Mono" fontSize="10" fill="rgba(170,220,190,0.7)">▲ +18.4% · 24H</text>
            <circle cx="220" cy="20" r="4" fill="oklch(0.95 0.2 150)">
              <animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Live earnings sparkline below */}
          <g transform="translate(60, 360)">
            <text x="0" y="0" fontFamily="JetBrains Mono" fontSize="10" fill="rgba(255,255,255,0.4)" letterSpacing="2">EARNINGS · LAST 60M</text>
            <path d="M0,80 L40,75 L80,82 L120,68 L160,72 L200,55 L240,62 L280,40 L320,52 L360,32 L400,42 L440,22 L480,32 L520,18 L560,28 L600,12 L640,20 L680,8 L720,16 L760,4 L800,12 L840,2 L880,8 L920,0 L960,6 L1000,2 L1040,8 L1080,2 L1080,90 L0,90 Z"
            fill="url(#cta-area)" />
            <path d="M0,80 L40,75 L80,82 L120,68 L160,72 L200,55 L240,62 L280,40 L320,52 L360,32 L400,42 L440,22 L480,32 L520,18 L560,28 L600,12 L640,20 L680,8 L720,16 L760,4 L800,12 L840,2 L880,8 L920,0 L960,6 L1000,2 L1040,8 L1080,2"
            stroke="oklch(0.84 0.19 150)" strokeWidth="1.6" fill="none" />
            <circle cx="1080" cy="2" r="4" fill="oklch(0.95 0.2 150)">
              <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>
      </div>
    </section>);

}
