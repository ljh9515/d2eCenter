'use client';

import { useRef } from 'react';
import { useInView } from '@/components/common/common';

export function AnimatedBar({ pct }: { pct: number }) {
  return (
    <div className="animated-bar">
      <div className="animated-bar-fill" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </div>
  );
}

export function BatterySection() {
  return (
    <section className="benefit-section" data-screen-label="04 Benefit">
      <div className="section-head centered-tight">
    <div className="section-label" style={{ justifyContent: 'center' }}>04 / REWARD</div>
        <h2 className="centered-tight-title">
          드라이브로 얻는 이득
        </h2>
        <p className="centered-tight-sub">Tesla API 연동으로 검증된 주행 데이터를 기반으로 공정한 보상을 제공합니다.</p>
      </div>

      <div className="benefit-row">
        {/* 30% — vertical: text 40 / image 60 */}
        <article className="benefit-card benefit-narrow">
          <div className="benefit-text">
            <div className="promise-num" style={{ fontFamily: 'ui-sans-serif' }}>효율</div>
            <h3 className="promise-title" style={{ fontSize: '24px' }}>실시간 보상 분배</h3>
            <p className="promise-body">주행 완료 후 즉시 보상이 계산되고 기록됩니다.
1km 당 1AMO 를 보상으로 제공하고 있습니다.</p>
          </div>
          <div className="benefit-visual benefit-visual-tall">
            <svg viewBox="0 0 360 320" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
              <defs>
                <linearGradient id="bf-pulse" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Center node */}
              <circle cx="180" cy="160" r="42" fill="rgba(10,16,18,0.9)" stroke="oklch(0.84 0.19 150)" strokeWidth="1.6" />
              <text x="180" y="158" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="oklch(0.84 0.19 150)" letterSpacing="2">AMO</text>
              <text x="180" y="172" textAnchor="middle" fontFamily="Space Grotesk" fontSize="13" fill="rgba(255,255,255,0.85)" fontWeight="500">+0.214</text>
              <circle cx="180" cy="160" r="58" stroke="oklch(0.84 0.19 150)" strokeWidth="0.8" fill="none" opacity="0.3" />
              <circle cx="180" cy="160" r="78" stroke="oklch(0.84 0.19 150)" strokeWidth="0.6" fill="none" opacity="0.18" strokeDasharray="2 4" />

              {/* Outer driver nodes */}
              {[
              { x: 70, y: 60, l: 'DRIVER #4112' },
              { x: 290, y: 60, l: 'DRIVER #2841' },
              { x: 50, y: 230, l: 'DRIVER #9023' },
              { x: 310, y: 240, l: 'DRIVER #6577' }].
              map((n, i) =>
              <g key={i}>
                  <line x1={n.x} y1={n.y} x2="180" y2="160" stroke="oklch(0.84 0.19 150)" strokeWidth="0.8" opacity="0.4" />
                  <rect x={n.x - 26} y={n.y - 12} width="52" height="22" stroke="rgba(255,255,255,0.5)" strokeWidth="1" fill="rgba(10,16,18,0.85)" />
                  <text x={n.x} y={n.y + 2} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill="rgba(255,255,255,0.75)">{n.l}</text>
                  <circle cx={n.x} cy={n.y} r="2.5" fill="oklch(0.95 0.2 150)">
                    <animate attributeName="opacity" values="1;0.2;1" dur={`${1.4 + i * 0.3}s`} repeatCount="indefinite" />
                  </circle>
                  {/* flow particle */}
                  <circle r="2" fill="oklch(0.95 0.2 150)">
                    <animate attributeName="cx" values={`${n.x};180`} dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
                    <animate attributeName="cy" values={`${n.y};160`} dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
                  </circle>
                </g>
              )}

              <text x="180" y="300" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(255,255,255,0.4)" letterSpacing="2">REAL-TIME · AUTO-SETTLE</text>
            </svg>
          </div>
        </article>

        {/* 70% — horizontal: text 50 / image 50 */}
        <article className="benefit-card benefit-wide">
          <div className="benefit-text">
            <div className="promise-num" style={{ fontFamily: 'ui-sans-serif' }}>명확성</div>
            <h3 className="promise-title" style={{ fontSize: '24px' }}>투명한 거래 기록</h3>
            <p className="promise-body">모든 주행 보상과 분배 내역은 블록체인에 기록되어 누구나 검증할 수 있습니다. 비정상 거래는 자동 플래그됩니다.</p>
            <div className="benefit-cta">
              <a href="/leaderboard#ledger" className="ld-btn ld-btn-primary">
                <span>보기</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                </svg>
              </a>
            </div>
          </div>
          <div className="benefit-visual benefit-visual-side">
            <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
              <defs>
                <pattern id="bf-grid" width="48" height="36" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="480" height="360" fill="url(#bf-grid)" />

              <text x="24" y="32" fontFamily="JetBrains Mono" fontSize="10" fill="rgba(255,255,255,0.4)" letterSpacing="2">PUBLIC LEDGER · LAST 8 TX</text>
              <text x="456" y="32" textAnchor="end" fontFamily="JetBrains Mono" fontSize="10" fill="oklch(0.84 0.19 150)">● VERIFIED</text>

              {[
              { h: '0x9a4c..21', amt: '+0.214', km: '23.4', ts: '14:02:11', ok: true },
              { h: '0x2bf8..7d', amt: '+0.118', km: '12.9', ts: '14:01:58', ok: true },
              { h: '0xc017..ee', amt: '+0.342', km: '37.6', ts: '14:01:30', ok: true },
              { h: '0x55a2..03', amt: '+0.087', km: '9.6', ts: '14:01:11', ok: true },
              { h: '0xfe93..b2', amt: '+0.265', km: '29.1', ts: '14:00:42', ok: true },
              { h: '0x18d1..a4', amt: '+0.156', km: '17.0', ts: '14:00:19', ok: true },
              { h: '0x77be..cf', amt: '+0.401', km: '44.0', ts: '13:59:51', ok: true },
              { h: '0xa3c5..40', amt: '+0.092', km: '10.1', ts: '13:59:23', ok: true }].
              map((tx, i) => {
                const y = 56 + i * 34;
                return (
                  <g key={i}>
                    <line x1="24" y1={y + 22} x2="456" y2={y + 22} stroke="rgba(255,255,255,0.06)" />
                    <text x="24" y={y + 14} fontFamily="JetBrains Mono" fontSize="11" fill="rgba(255,255,255,0.7)">{tx.h}</text>
                    <text x="170" y={y + 14} fontFamily="JetBrains Mono" fontSize="11" fill="rgba(255,255,255,0.45)">{tx.km} km</text>
                    <text x="280" y={y + 14} fontFamily="Space Grotesk" fontSize="12" fill="oklch(0.84 0.19 150)" fontWeight="500">{tx.amt} AMO</text>
                    <text x="380" y={y + 14} fontFamily="JetBrains Mono" fontSize="10" fill="rgba(255,255,255,0.4)">{tx.ts}</text>
                    <circle cx="448" cy={y + 10} r="3" fill="oklch(0.84 0.19 150)" />
                  </g>);

              })}

              <text x="24" y="348" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(255,255,255,0.35)">BLOCK #4,128,902</text>
              <text x="456" y="348" textAnchor="end" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(255,255,255,0.35)">CHAIN · D2E-MAINNET</text>
            </svg>
          </div>
        </article>
      </div>
    </section>);

}

export function BatteryRing({ pct }: { pct: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = inView ? c * (1 - pct / 100) : c;

  return (
    <svg ref={ref} viewBox="0 0 80 80" className="battery-ring">
      <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(170,220,190,0.12)" strokeWidth="2" />
      <circle
        cx="40"
        cy="40"
        r={r}
        fill="none"
        stroke="oklch(0.84 0.19 150)"
        strokeWidth="2.5"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 40 40)"
        style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      <text x="40" y="45" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="14" fill="oklch(0.84 0.19 150)">
        {pct.toFixed(1)}
      </text>
    </svg>
  );
}
