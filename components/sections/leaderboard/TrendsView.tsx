'use client';

import { useEffect, useState } from 'react';
import { fetchTrends, TrendDay } from '@/lib/api';

function shortDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function TrendsView() {
  const [days, setDays] = useState<TrendDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrends()
      .then(setDays)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const maxAmo = Math.max(...days.map((d) => d.total_amo), 1);
  const maxKm = Math.max(...days.map((d) => d.total_distance_km), 1);

  const labelStep = days.length <= 10 ? 1 : Math.ceil(days.length / 7);

  return (
    <section
      className="snap-section trends-section"
      data-screen-label="06 Trends"
    >
      <div
        className="section-header"
        style={{ textAlign: "center", margin: "0 auto 80px" }}
      >
        <div
          className="section-label"
          style={{ display: "flex", justifyContent: "center" }}
        >
          08 / GROWTH TRENDS
        </div>
        <h1 className="section-title" style={{ textAlign: "center" }}>
          보상 & 참여 트렌드
        </h1>
        <p className="section-hook" style={{ textAlign: "center" }}>
          최근 30일 주행 데이터
        </p>
      </div>

      <div className="view-content trends-grid">
        {/* Daily AMO chart */}
        <div className="trend-card">
          <div className="trend-card-title">일별 AMO 지급량 (최근 30일)</div>
          <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto" }}>
            <defs>
              <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="1" />
                <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {loading ? (
              <text x="300" y="150" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="rgba(255,255,255,0.3)">
                로딩 중...
              </text>
            ) : days.length === 0 ? (
              <text x="300" y="150" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="rgba(255,255,255,0.3)">
                데이터가 없습니다
              </text>
            ) : (
              days.map((d, i) => {
                const barW = Math.max(4, 560 / days.length - 2);
                const x = 20 + i * (560 / days.length) + barW / 2;
                const barH = (d.total_amo / maxAmo) * 200;
                return (
                  <g key={i}>
                    <rect
                      x={x - barW / 2}
                      y={250 - barH}
                      width={barW}
                      height={barH}
                      fill="url(#bar-grad)"
                      rx="2"
                    />
                    {i % labelStep === 0 && (
                      <text
                        x={x}
                        y={275}
                        fontFamily="JetBrains Mono"
                        fontSize="9"
                        fill="rgba(255,255,255,0.5)"
                        textAnchor="middle"
                      >
                        {shortDate(d.date)}
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </svg>
        </div>

        {/* Daily distance chart */}
        <div className="trend-card">
          <div className="trend-card-title">일별 주행거리 (최근 30일)</div>
          <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto" }}>
            <defs>
              <linearGradient id="growth-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.75 0.12 180)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="oklch(0.75 0.12 180)" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {loading ? (
              <text x="300" y="150" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="rgba(255,255,255,0.3)">
                로딩 중...
              </text>
            ) : days.length === 0 ? (
              <text x="300" y="150" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="rgba(255,255,255,0.3)">
                데이터가 없습니다
              </text>
            ) : (
              <>
                <path
                  d={
                    days
                      .map((d, i) => {
                        const x = 30 + (i / (days.length - 1)) * 540;
                        const y = 250 - (d.total_distance_km / maxKm) * 200;
                        return `${i === 0 ? "M" : "L"}${x},${y}`;
                      })
                      .join(" ") +
                    ` L${30 + 540},270 L30,270 Z`
                  }
                  fill="url(#growth-area)"
                />
                <path
                  d={days
                    .map((d, i) => {
                      const x = 30 + (i / (days.length - 1)) * 540;
                      const y = 250 - (d.total_distance_km / maxKm) * 200;
                      return `${i === 0 ? "M" : "L"}${x},${y}`;
                    })
                    .join(" ")}
                  stroke="oklch(0.75 0.12 180)"
                  strokeWidth="2.5"
                  fill="none"
                />
                {days.map((d, i) => {
                  if (i % labelStep !== 0) return null;
                  const x = 30 + (i / (days.length - 1)) * 540;
                  return (
                    <text
                      key={i}
                      x={x}
                      y={290}
                      fontFamily="JetBrains Mono"
                      fontSize="9"
                      fill="rgba(255,255,255,0.5)"
                      textAnchor="middle"
                    >
                      {shortDate(d.date)}
                    </text>
                  );
                })}
                <text
                  x={30 + 540}
                  y={250 - (days[days.length - 1].total_distance_km / maxKm) * 200 - 10}
                  fontFamily="JetBrains Mono"
                  fontSize="13"
                  fill="oklch(0.75 0.12 180)"
                  textAnchor="end"
                  fontWeight="700"
                >
                  {days[days.length - 1].total_distance_km.toFixed(1)} km
                </text>
              </>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
