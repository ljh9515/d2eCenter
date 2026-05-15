'use client';

import { useRef } from 'react';
import { AnimatedCounter, useInView } from '@/components/common/common';

export function TrendsView() {
  return (
    <section className="snap-section trends-section" data-screen-label="06 Trends">
      <div className="section-header" style={{ textAlign: "center", margin: "0 auto 80px" }}>
        <div className="section-label" style={{ display: "flex", justifyContent: "center" }}>08 / GROWTH TRENDS</div>
        <h1 className="section-title" style={{ textAlign: "center" }}>보상 & 참여 트렌드</h1>
        <p className="section-hook" style={{ textAlign: "center" }}>함께 성장하고 있습니다</p>
      </div>

      <div className="view-content trends-grid">
        <div className="trend-card">
          <div className="trend-card-title">주간 보상 분배</div>
          <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto" }}>
            <defs>
              <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="1" />
                <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            {[820, 910, 1050, 1180, 1310, 1520].map((h, i) => {
              const x = 70 + i * 88;
              const barH = (h / 1520) * 200;
              return (
                <g key={i}>
                  <rect x={x - 20} y={250 - barH} width="40" height={barH} fill="url(#bar-grad)" rx="2" />
                  <text x={x} y={275} fontFamily="JetBrains Mono" fontSize="11" fill="rgba(255,255,255,0.5)" textAnchor="middle">W{i + 1}</text>
                  <text x={x} y={240 - barH} fontFamily="JetBrains Mono" fontSize="13" fill="oklch(0.84 0.19 150)" textAnchor="middle" fontWeight="600">{h}k</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="trend-card">
          <div className="trend-card-title">참여자 수 증가</div>
          <svg viewBox="0 0 600 300" style={{ width: "100%", height: "auto" }}>
            <defs>
              <linearGradient id="growth-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.75 0.12 180)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="oklch(0.75 0.12 180)" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path d="M50,250 L130,230 L210,215 L290,185 L370,160 L450,125 L530,85 L530,270 L50,270 Z" fill="url(#growth-area)" />
            <path d="M50,250 L130,230 L210,215 L290,185 L370,160 L450,125 L530,85" stroke="oklch(0.75 0.12 180)" strokeWidth="3" fill="none" />
            {[50, 210, 370, 530].map((x, i) => (
              <text key={i} x={x} y="290" fontFamily="JetBrains Mono" fontSize="11" fill="rgba(255,255,255,0.5)" textAnchor="middle">M{i + 1}</text>
            ))}
            <text x="550" y="90" fontFamily="JetBrains Mono" fontSize="20" fill="oklch(0.75 0.12 180)" fontWeight="700">4,820</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
