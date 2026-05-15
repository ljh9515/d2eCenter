"use client";

export function LiveDataSection() {
  return (
    <section
      className="live-data-section live-data-section--centered"
      data-screen-label="02 LIVE DATA"
    >
      <div className="centered-head">
        <div className="emoji-mark" aria-hidden="true">
          {/* live broadcast / pulse icon */}
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            {/* concentric broadcast arcs */}
            <path
              d="M14 30 C 12 27, 12 21, 14 18"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M9 34 C 6 30, 6 18, 9 14"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M34 30 C 36 27, 36 21, 34 18"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M39 34 C 42 30, 42 18, 39 14"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.6"
            />
            {/* center pulse dot */}
            <circle cx="24" cy="24" r="4" fill="currentColor">
              <animate
                attributeName="r"
                values="3;5;3"
                dur="1.4s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="1;0.5;1"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </circle>
            {/* baseline EKG hint */}
            <path
              d="M6 40 H 18 L 21 36 L 24 44 L 27 32 L 30 40 H 42"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </svg>
        </div>
        <div className="section-label" style={{ justifyContent: "center" }}>
          02 / LIVE DATA
        </div>
        <h2 className="centered-title">
          실시간 활동
          <br />
          <em>Live DATA</em>
        </h2>
        <p className="centered-sub">
          익명화된 차량 ID별로 주행 완료와 리워드 획득이 실시간으로 기록됩니다.
          <br />각 거래는 투명하게 공개되며 AMO 생태계의 활동을 모두 모니터링 할
          수 있습니다.
        </p>

        <div className="live-data-cta">
          <a className="ld-btn ld-btn-primary" href="stats.html#live">
            <span>피드</span>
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

        {/* Live data wide visual — full 1280 width */}
        <div className="live-data-visual">
          <svg
            viewBox="0 0 1280 420"
            preserveAspectRatio="none"
            width="100%"
            height="420"
          >
            <defs>
              <linearGradient id="ldv-fade" x1="0" y1="0" x2="1" y2="0">
                <stop
                  offset="0%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0"
                />
                <stop
                  offset="50%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0.9"
                />
                <stop
                  offset="100%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0"
                />
              </linearGradient>
              <linearGradient id="ldv-area" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0.18"
                />
                <stop
                  offset="100%"
                  stopColor="oklch(0.84 0.19 150)"
                  stopOpacity="0"
                />
              </linearGradient>
              <pattern
                id="ldv-grid"
                width="64"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 64 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="1280" height="420" fill="url(#ldv-grid)" />
            <line
              x1="0"
              y1="340"
              x2="1280"
              y2="340"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <path
              d="M0,280 L40,260 L80,265 L120,225 L160,245 L200,195 L240,215 L280,165 L320,180 L360,135 L400,150 L440,115 L480,140 L520,90 L560,115 L600,65 L640,90 L680,50 L720,85 L760,40 L800,75 L840,30 L880,68 L920,22 L960,58 L1000,12 L1040,52 L1080,8 L1120,45 L1160,12 L1200,38 L1240,18 L1280,42 L1280,420 L0,420 Z"
              fill="url(#ldv-area)"
            />
            <path
              d="M0,280 L40,260 L80,265 L120,225 L160,245 L200,195 L240,215 L280,165 L320,180 L360,135 L400,150 L440,115 L480,140 L520,90 L560,115 L600,65 L640,90 L680,50 L720,85 L760,40 L800,75 L840,30 L880,68 L920,22 L960,58 L1000,12 L1040,52 L1080,8 L1120,45 L1160,12 L1200,38 L1240,18 L1280,42"
              fill="none"
              stroke="oklch(0.84 0.19 150)"
              strokeWidth="1.6"
            />
            {[80, 240, 380, 540, 700, 860, 1020, 1180].map((x, i) => (
              <g key={i}>
                <rect
                  x={x - 40}
                  y="356"
                  width="80"
                  height="44"
                  rx="2"
                  fill="rgba(10,16,18,0.9)"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y="376"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono"
                  fontSize="11"
                  fill="oklch(0.84 0.19 150)"
                >{`#${4821 + i * 17}`}</text>
                <text
                  x={x}
                  y="392"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                  fill="rgba(255,255,255,0.5)"
                >{`+${(2.4 + i * 0.7).toFixed(1)} AMO`}</text>
              </g>
            ))}
            {[
              { y: 80, id: "EV-7A2F", km: "128.4 km", ago: "2s" },
              { y: 140, id: "EV-3D8C", km: "64.1 km", ago: "5s" },
              { y: 200, id: "EV-9B14", km: "212.7 km", ago: "11s" },
            ].map((r, i) => (
              <g key={i} opacity={0.85 - i * 0.18}>
                <circle cx="40" cy={r.y} r="4" fill="oklch(0.95 0.2 150)">
                  <animate
                    attributeName="opacity"
                    values="1;0.3;1"
                    dur="1.8s"
                    begin={`${i * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                <text
                  x="64"
                  y={r.y + 5}
                  fontFamily="JetBrains Mono"
                  fontSize="14"
                  fill="rgba(255,255,255,0.85)"
                >
                  {r.id}
                </text>
                <text
                  x="180"
                  y={r.y + 5}
                  fontFamily="JetBrains Mono"
                  fontSize="14"
                  fill="rgba(255,255,255,0.55)"
                >
                  drove {r.km}
                </text>
                <text
                  x="340"
                  y={r.y + 5}
                  fontFamily="JetBrains Mono"
                  fontSize="13"
                  fill="oklch(0.84 0.19 150)"
                >
                  ▸ logged · {r.ago} ago
                </text>
              </g>
            ))}
            <line
              x1="1240"
              y1="0"
              x2="1240"
              y2="340"
              stroke="url(#ldv-fade)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle cx="1240" cy="14" r="5" fill="oklch(0.95 0.2 150)">
              <animate
                attributeName="opacity"
                values="1;0.3;1"
                dur="1.2s"
                repeatCount="indefinite"
              />
            </circle>
            <text
              x="1230"
              y="18"
              textAnchor="end"
              fontFamily="JetBrains Mono"
              fontSize="12"
              fill="oklch(0.84 0.19 150)"
            >
              ● LIVE
            </text>
            <text
              x="24"
              y="28"
              fontFamily="JetBrains Mono"
              fontSize="12"
              fill="rgba(255,255,255,0.5)"
            >
              ANONYMIZED VEHICLE STREAM
            </text>
            <text
              x="1260"
              y="336"
              textAnchor="end"
              fontFamily="JetBrains Mono"
              fontSize="11"
              fill="rgba(255,255,255,0.35)"
            >
              tx/min
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

export function CO2Chart() {
  const data = [
    820, 910, 1150, 1280, 1410, 1620, 1840, 2010, 2280, 2540, 2810, 3120,
  ];
  const max = Math.max(...data);
  const labels = [
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "12",
    "01",
    "02",
    "03",
    "04",
  ];
  return (
    <svg
      viewBox="0 0 500 300"
      style={{ width: "100%", height: 300, marginTop: 24 }}
    >
      <defs>
        <linearGradient id="co2grad" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="oklch(0.84 0.19 150)"
            stopOpacity="0.6"
          />
          <stop
            offset="100%"
            stopColor="oklch(0.84 0.19 150)"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((p, i) => (
        <line
          key={i}
          x1="30"
          y1={40 + p * 220}
          x2="490"
          y2={40 + p * 220}
          stroke="rgba(170,220,190,0.08)"
          strokeWidth="1"
        />
      ))}
      {data.map((v, i) => {
        const x = 40 + (i / (data.length - 1)) * 440;
        const h = (v / max) * 220;
        return (
          <g key={i}>
            <rect
              x={x - 12}
              y={260 - h}
              width="18"
              height={h}
              fill="url(#co2grad)"
            />
            <rect
              x={x - 12}
              y={260 - h}
              width="18"
              height="2"
              fill="oklch(0.84 0.19 150)"
            />
            <text
              x={x - 3}
              y={280}
              fontFamily="JetBrains Mono"
              fontSize="9"
              fill="rgba(170,220,190,0.5)"
            >
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
