"use client";

import { useRef } from "react";
import { AnimatedCounter, useInView } from "@/components/common/common";

export function CO2Section() {
  return (
    <section className="co2-section co2-centered snap-section" data-screen-label="03 CO2">
      <div className="centered-head">
        <div className="emoji-mark" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 6 C 12 12, 8 24, 14 36 C 26 30, 34 22, 38 10 C 32 8, 28 7, 24 6 Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
            <path d="M14 36 L 30 18" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="24" cy="42" r="1.5" fill="currentColor" />
            <circle cx="38" cy="38" r="1" fill="currentColor" opacity="0.6" />
            <circle cx="10" cy="40" r="1" fill="currentColor" opacity="0.6" />
          </svg>
        </div>
        <div className="section-label">07 / GREEN IMPACT</div>
        <h2 className="centered-title">주행 1km는<br />곧 <em>CO₂ 절감</em>입니다.</h2>
        <p className="centered-sub">
          D2E 네트워크를 통한 탄소 발자국 추적,<br />
          당신의 주행 데이터가 지속 가능한 자산이 되는 순간입니다.
        </p>

        <div className="centered-big-stat">
          <div className="cbs-num"><AnimatedCounter target={31482} duration={2800} decimals={0} /></div>
          <div className="cbs-unit">tCO₂ saved</div>
        </div>

        <p className="centered-sub" style={{ marginTop: "48px", marginBottom: "24px", fontSize: "16px", opacity: 0.9 }}>
          EV로 주행하여 절감한 <strong style={{ color: "var(--neon)" }}>31,482 tCO₂</strong>는 다음과 같은 환경 효과를 냅니다.
        </p>

        <div className="co2-eq centered">
          <div className="co2-eq-item">
            <div className="n">≈ <AnimatedCounter target={5_214_000} duration={2400} /> 그루</div>
            <div className="l">나무를 심은 것과 같은 효과</div>
          </div>
          <div className="co2-eq-item">
            <div className="n">≈ <AnimatedCounter target={12_900} duration={2400} /> 가구</div>
            <div className="l">1년치 전기 배출을 막은 효과</div>
          </div>
          <div className="co2-eq-item">
            <div className="n">≈ <AnimatedCounter target={1_574} duration={2400} /> 회</div>
            <div className="l">서울-뉴욕 비행을 안 한 효과</div>
          </div>
        </div>
      </div>

      <div className="co2-visual">
        <div className="co2-visual-grid"><CO2Chart /></div>
        <div className="co2-visual-overlay">
          <span className="ovl-tag">Monthly CO₂ Saved (tCO₂)</span>
          <span className="ovl-meta">May 2025 → Apr 2026</span>
        </div>
      </div>
    </section>
  );
}

export function CO2Chart() {
  const data = [820, 910, 1150, 1280, 1410, 1620, 1840, 2010, 2280, 2540, 2810, 3120];
  const max = Math.max(...data);
  const labels = ["05", "06", "07", "08", "09", "10", "11", "12", "01", "02", "03", "04"];
  return (
    <svg viewBox="0 0 500 300" style={{ width: "100%", height: 300, marginTop: 24 }}>
      <defs>
        <linearGradient id="co2grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((p, i) => (
        <line key={i} x1="30" y1={40 + p * 220} x2="490" y2={40 + p * 220} stroke="rgba(170,220,190,0.08)" strokeWidth="1" />
      ))}
      {data.map((v, i) => {
        const x = 40 + (i / (data.length - 1)) * 440;
        const h = (v / max) * 220;
        return (
          <g key={i}>
            <rect x={x - 12} y={260 - h} width="18" height={h} fill="url(#co2grad)" />
            <rect x={x - 12} y={260 - h} width="18" height="2" fill="oklch(0.84 0.19 150)" />
            <text x={x - 3} y={280} fontFamily="JetBrains Mono" fontSize="9" fill="rgba(170,220,190,0.5)">{labels[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}
