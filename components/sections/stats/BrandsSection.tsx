"use client";

export function BrandsSection() {
  return (
    <section
      className="brands-section health-split"
      data-screen-label="03 Health"
    >
      <div className="health-grid">
        {/* Left 50% — text box */}
        <div className="health-left">
          <div className="section-label" style={{ justifyContent: "start" }}>
            03 / HEALTH
          </div>
          <h2 className="health-title">AMO 보상풀</h2>
          <p className="health-desc">
            24시간 주행 거리 변화와 보상 풀 상태를 시각적 차트로 제공합니다.
          </p>

          <div className="health-feature-row">
            <div className="health-feature">
              <div className="hf-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M10 5 H22 V11 C22 14.5 19.3 17 16 17 C12.7 17 10 14.5 10 11 Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 7 H6 C6 10 7 12 10 13"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22 7 H26 C26 10 25 12 22 13"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 17 V21 H18 V17"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                  />
                  <rect
                    x="10"
                    y="21"
                    width="12"
                    height="3"
                    rx="0.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                  />
                  <circle cx="16" cy="10" r="2.4" fill="currentColor" />
                </svg>
              </div>
              <div className="hf-label">보상 풀</div>
              <div className="hf-desc">
                분배 가능한 보상의 규모와 흐름을 명확히 시각화해 제공합니다.
              </div>
            </div>
            <div className="health-feature">
              <div className="hf-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  {/* Fitness tracker / smartwatch */}
                  <path
                    d="M12 4 H20 L21 8 H11 Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 28 H20 L21 24 H11 Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="9"
                    y="8"
                    width="14"
                    height="16"
                    rx="2.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                  />
                  <circle cx="22" cy="13" r="0.9" fill="currentColor" />
                </svg>
              </div>
              <div className="hf-label">주행 거리</div>
              <div className="hf-desc">
                지난 24시간 동안의 누적 주행 거리 추이를 실시간으로 추적 할수
                있습니다.
              </div>
            </div>
          </div>

          <div className="health-cta-row">
            <a href="#chart" className="ld-btn ld-btn-primary">
              <span>차트</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Right 50% — image / chart visual */}
        <div className="health-right">
          <svg
            viewBox="0 0 600 480"
            preserveAspectRatio="none"
            width="100%"
            height="100%"
          >
            <defs>
              <linearGradient id="hp-area" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0.35"
                />
                <stop
                  offset="100%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0"
                />
              </linearGradient>
              <pattern
                id="hp-grid"
                width="60"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 48"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="600" height="480" fill="url(#hp-grid)" />

            {/* AMO POOL GAUGE — top */}
            <g transform="translate(40, 40)">
              <text
                x="0"
                y="0"
                fontFamily="JetBrains Mono"
                fontSize="11"
                fill="rgba(255,255,255,0.5)"
                letterSpacing="2"
              >
                AMO REWARD POOL
              </text>
              <text
                x="0"
                y="34"
                fontFamily="Space Grotesk"
                fontSize="36"
                fill="oklch(0.95 0.2 150)"
                fontWeight="500"
              >
                2,847,310
              </text>
              <text
                x="220"
                y="34"
                fontFamily="JetBrains Mono"
                fontSize="13"
                fill="rgba(255,255,255,0.5)"
              >
                AMO
              </text>
              <rect
                x="0"
                y="50"
                width="520"
                height="6"
                rx="3"
                fill="rgba(255,255,255,0.08)"
              />
              <rect
                x="0"
                y="50"
                width="372"
                height="6"
                rx="3"
                fill="oklch(0.84 0.19 150)"
              />
              <text
                x="0"
                y="78"
                fontFamily="JetBrains Mono"
                fontSize="11"
                fill="rgba(255,255,255,0.45)"
              >
                71.5% available · refill 24h
              </text>
            </g>

            {/* 24H DRIVING DISTANCE CHART */}
            <g transform="translate(40, 170)">
              <text
                x="0"
                y="0"
                fontFamily="JetBrains Mono"
                fontSize="11"
                fill="rgba(255,255,255,0.5)"
                letterSpacing="2"
              >
                24H DRIVING DISTANCE
              </text>
              <text
                x="520"
                y="0"
                textAnchor="end"
                fontFamily="JetBrains Mono"
                fontSize="11"
                fill="oklch(0.84 0.19 150)"
              >
                ▲ +12.4%
              </text>
              <line
                x1="0"
                y1="240"
                x2="520"
                y2="240"
                stroke="rgba(255,255,255,0.12)"
              />
              <line
                x1="0"
                y1="180"
                x2="520"
                y2="180"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="2 4"
              />
              <line
                x1="0"
                y1="120"
                x2="520"
                y2="120"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="2 4"
              />
              <line
                x1="0"
                y1="60"
                x2="520"
                y2="60"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="2 4"
              />
              <path
                d="M0,200 L40,180 L80,190 L120,150 L160,170 L200,120 L240,140 L280,90 L320,110 L360,70 L400,90 L440,50 L480,80 L520,40 L520,240 L0,240 Z"
                fill="url(#hp-area)"
              />
              <path
                d="M0,200 L40,180 L80,190 L120,150 L160,170 L200,120 L240,140 L280,90 L320,110 L360,70 L400,90 L440,50 L480,80 L520,40"
                stroke="oklch(0.84 0.19 150)"
                strokeWidth="1.8"
                fill="none"
              />
              {[0, 80, 160, 240, 320, 400, 480].map((x, i) => (
                <text
                  key={i}
                  x={x}
                  y="262"
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                  fill="rgba(255,255,255,0.35)"
                  textAnchor="middle"
                >{`${i * 4}h`}</text>
              ))}
              <circle cx="520" cy="40" r="5" fill="oklch(0.95 0.2 150)">
                <animate
                  attributeName="opacity"
                  values="1;0.3;1"
                  dur="1.4s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
