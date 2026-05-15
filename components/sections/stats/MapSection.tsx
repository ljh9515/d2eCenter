'use client';



export function MapSection() {
  return (
    <section id="start" className="map-section" data-screen-label="01 Promise">
      <div className="section-head centered-tight">
        <div className="section-label" style={{ justifyContent: 'center' }}>01 / KEY POINTS</div>
        <h2 className="centered-tight-title">세 가지 핵심 약속</h2>
        <p className="centered-tight-sub">실시간 데이터 연동으로 정확한 정보 제공</p>
      </div>

      <div className="promise-row">
        {/* 50% — horizontal: text 50% / image 50% */}
        <article className="promise-card promise-wide">
          <div className="promise-text promise-text-center">
            <div className="promise-num" style={{ fontFamily: "ui-sans-serif" }}>01.투명성</div>
            <h3 className="promise-title" style={{ fontSize: "24px" }}>투명한 보상 시스템</h3>
            <p className="promise-body">모든 거래는 공개되고 검증 가능합니다.</p>
          </div>
          <div className="promise-visual">
            <div className="mini-vis">
              <div className="mini-vis-chain" aria-hidden="true">
                <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
                  <defs>
                    <linearGradient id="chain-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.2" />
                      <stop offset="50%" stopColor="oklch(0.84 0.19 150)" stopOpacity="1" />
                      <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <line x1="30" y1="90" x2="230" y2="90" stroke="url(#chain-line)" strokeWidth="1.4" />
                  {[40, 90, 140, 190].map((x, i) =>
                  <g key={i}>
                      <rect x={x - 18} y={70} width="36" height="40" stroke="currentColor" strokeWidth="1.4" fill="rgba(10,16,18,0.9)" />
                      <text x={x} y={88} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="currentColor" opacity="0.6">{`#${1240 + i}`}</text>
                      <text x={x} y={102} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="6" fill="currentColor" opacity="0.4">0x9a..{i}f</text>
                    </g>
                  )}
                  {/* glowing dots flowing through */}
                  <circle cx="58" cy="90" r="2" fill="oklch(0.95 0.2 150)">
                    <animate attributeName="cx" from="30" to="230" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="110" cy="90" r="2" fill="oklch(0.95 0.2 150)" opacity="0.6">
                    <animate attributeName="cx" from="30" to="230" dur="3s" begin="1s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0" dur="3s" begin="1s" repeatCount="indefinite" />
                  </circle>
                  {/* labels */}
                  <text x="30" y="50" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.7">TX BLOCK</text>
                  <text x="30" y="144" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.5">PUBLIC LEDGER</text>
                  <text x="230" y="144" textAnchor="end" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.7">VERIFIED ✓</text>
                </svg>
              </div>
            </div>
          </div>
        </article>

        {/* 25% — vertical: text 60% / image 40% */}
        <article className="promise-card promise-narrow">
          <div className="promise-text">
            <div className="promise-num" style={{ fontFamily: "ui-sans-serif" }}>02.프라이버시</div>
            <h3 className="promise-title" style={{ fontSize: "24px" }}>프라이버시 우선</h3>
            <p className="promise-body">GPS 위치 데이터는 수집되지 않습니다.</p>
          </div>
          <div className="promise-visual narrow">
            <div className="mini-vis">
              <div className="mini-vis-shield" aria-hidden="true">
                <svg width="72" height="86" viewBox="0 0 72 86" fill="none">
                  <path d="M36 4 L66 16 V42 C66 60 52 76 36 82 C20 76 6 60 6 42 V16 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <path d="M24 42 L33 51 L50 33" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="square" />
                  <circle cx="36" cy="42" r="22" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 3" fill="none" opacity="0.4" />
                </svg>
              </div>
              <div className="mini-vis-label">ANONYMIZED · NO-GPS</div>
            </div>
          </div>
        </article>

        {/* 25% — vertical: text 60% / image 40% */}
        <article className="promise-card promise-narrow">
          <div className="promise-text">
            <div className="promise-num" style={{ fontFamily: "ui-sans-serif" }}>03.신뢰</div>
            <h3 className="promise-title" style={{ fontSize: "24px" }}>신뢰할 수 있는 기술</h3>
            <p className="promise-body">Tesla API 통합으로 검증된 데이터를 제공합니다.</p>
          </div>
          <div className="promise-visual narrow">
            <div className="mini-vis">
              <div className="mini-vis-api" aria-hidden="true">
                <svg width="96" height="68" viewBox="0 0 96 68" fill="none">
                  <rect x="4" y="22" width="30" height="24" stroke="currentColor" strokeWidth="1.4" fill="none" />
                  <rect x="62" y="22" width="30" height="24" stroke="currentColor" strokeWidth="1.4" fill="none" />
                  <text x="19" y="38" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor">TESLA</text>
                  <text x="77" y="38" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor">D2E</text>
                  <line x1="34" y1="34" x2="62" y2="34" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
                  <polygon points="58,30 62,34 58,38" fill="currentColor" />
                  <circle cx="48" cy="34" r="5" stroke="currentColor" strokeWidth="1" fill="none" />
                  <text x="48" y="37" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="currentColor">◆</text>
                </svg>
              </div>
              <div className="mini-vis-label">VERIFIED · OFFICIAL API</div>
            </div>
          </div>
        </article>
      </div>
    </section>);

}
