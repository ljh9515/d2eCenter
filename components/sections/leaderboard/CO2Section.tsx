"use client";

import { useEffect, useState } from "react";
import { AnimatedCounter } from "@/components/common/common";
import { fetchStatsSummary, fetchTrends, TrendDay } from "@/lib/api";

// EV vs 내연기관 평균 CO2 절감: 약 0.15 kg/km
const CO2_KG_PER_KM = 0.15;

function calcCO2(totalKm: number) {
  const kg = totalKm * CO2_KG_PER_KM;
  const tonnes = kg / 1000;
  return {
    tonnes: Math.round(tonnes),
    trees: Math.round(kg / 21.8),       // 나무 1그루 연간 21.8kg 흡수
    households: Math.round(tonnes / 5), // 가구당 연간 5tCO2
    flights: Math.round(tonnes / 2.3),  // 서울-뉴욕 편도 2.3t
  };
}

export function CO2Section() {
  const [co2, setCo2] = useState({ tonnes: 0, trees: 0, households: 0, flights: 0 });
  const [chartDays, setChartDays] = useState<TrendDay[]>([]);

  useEffect(() => {
    fetchStatsSummary()
      .then((s) => setCo2(calcCO2(s.total_distance_km)))
      .catch(() => {});

    fetchTrends()
      .then(setChartDays)
      .catch(() => {});
  }, []);

  return (
    <section
      className="co2-section co2-centered snap-section"
      data-screen-label="03 CO2"
    >
      <div className="centered-head">
        <div className="emoji-mark" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path
              d="M24 6 C 12 12, 8 24, 14 36 C 26 30, 34 22, 38 10 C 32 8, 28 7, 24 6 Z"
              stroke="currentColor"
              strokeWidth="1.4"
              fill="none"
            />
            <path d="M14 36 L 30 18" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="24" cy="42" r="1.5" fill="currentColor" />
            <circle cx="38" cy="38" r="1" fill="currentColor" opacity="0.6" />
            <circle cx="10" cy="40" r="1" fill="currentColor" opacity="0.6" />
          </svg>
        </div>
        <div className="section-label">07 / GREEN IMPACT</div>
        <h2 className="centered-title">
          주행 1km는
          <br />곧 <em>CO₂ 절감</em>입니다.
        </h2>
        <p className="centered-sub">
          D2E 네트워크를 통한 탄소 발자국 추적,
          <br />
          당신의 주행 데이터가 지속 가능한 자산이 되는 순간입니다.
        </p>

        <div className="centered-big-stat">
          <div className="cbs-num">
            <AnimatedCounter target={co2.tonnes} duration={2800} decimals={0} />
          </div>
          <div className="cbs-unit">tCO₂ saved</div>
        </div>

        <p
          className="centered-sub"
          style={{ marginTop: "48px", marginBottom: "24px", fontSize: "16px", opacity: 0.9 }}
        >
          EV로 주행하여 절감한{" "}
          <strong style={{ color: "var(--neon)" }}>{co2.tonnes.toLocaleString()} tCO₂</strong>는
          다음과 같은 환경 효과를 냅니다.
        </p>

        <div className="co2-eq centered">
          <div className="co2-eq-item">
            <div className="n">
              ≈ <AnimatedCounter target={co2.trees} duration={2400} /> 그루
            </div>
            <div className="l">나무를 심은 것과 같은 효과</div>
          </div>
          <div className="co2-eq-item">
            <div className="n">
              ≈ <AnimatedCounter target={co2.households} duration={2400} /> 가구
            </div>
            <div className="l">1년치 전기 배출을 막은 효과</div>
          </div>
          <div className="co2-eq-item">
            <div className="n">
              ≈ <AnimatedCounter target={co2.flights} duration={2400} /> 회
            </div>
            <div className="l">서울-뉴욕 비행을 안 한 효과</div>
          </div>
        </div>
      </div>

      <div className="co2-visual">
        <div className="co2-visual-grid">
          <CO2Chart days={chartDays} />
        </div>
        <div className="co2-visual-overlay">
          <span className="ovl-tag">Daily CO₂ Saved (kgCO₂)</span>
          <span className="ovl-meta">최근 30일</span>
        </div>
      </div>
    </section>
  );
}

export function CO2Chart({ days }: { days: TrendDay[] }) {
  if (days.length === 0) {
    // 데이터 없을 때 빈 차트
    return (
      <svg viewBox="0 0 500 300" style={{ width: "100%", height: 300, marginTop: 24 }}>
        <text x="250" y="150" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="rgba(255,255,255,0.3)">
          데이터가 없습니다
        </text>
      </svg>
    );
  }

  const co2Values = days.map((d) => d.total_distance_km * CO2_KG_PER_KM);
  const max = Math.max(...co2Values, 1);
  const barW = Math.max(6, 440 / days.length - 2);

  return (
    <svg viewBox="0 0 500 300" style={{ width: "100%", height: 300, marginTop: 24 }}>
      <defs>
        <linearGradient id="co2grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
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
      {co2Values.map((v, i) => {
        const x = 30 + (i / (co2Values.length - 1 || 1)) * 440;
        const h = (v / max) * 220;
        const showLabel = i === 0 || i === Math.floor(co2Values.length / 2) || i === co2Values.length - 1;
        const label = `${new Date(days[i].date).getMonth() + 1}/${new Date(days[i].date).getDate()}`;
        return (
          <g key={i}>
            <rect x={x - barW / 2} y={260 - h} width={barW} height={h} fill="url(#co2grad)" />
            <rect x={x - barW / 2} y={260 - h} width={barW} height="2" fill="oklch(0.84 0.19 150)" />
            {showLabel && (
              <text x={x} y={280} fontFamily="JetBrains Mono" fontSize="9" fill="rgba(170,220,190,0.5)" textAnchor="middle">
                {label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
