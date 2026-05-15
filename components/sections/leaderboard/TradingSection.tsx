"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatedCounter, useInView } from "@/components/common/common";
import { fetchStatsSummary, StatsSummary } from "@/lib/api";

function makeDemoChartPoints(): number[] {
  const pts: number[] = [];
  let v = 0.012;
  for (let i = 0; i < 60; i++) {
    v += (Math.sin(i * 0.37) * 0.00055 + (i % 5) * 0.00004) * 0.5;
    if (v < 0.008) v = 0.008;
    pts.push(v);
  }
  return pts;
}

const DEMO_CHART_DATA = makeDemoChartPoints();

export function TradingSection() {
  const [stats, setStats] = useState<StatsSummary | null>(null);

  useEffect(() => {
    fetchStatsSummary()
      .then(setStats)
      .catch(() => {});
  }, []);

  const totalAmo = stats?.total_amo_issued ?? null;

  return (
    <section
      className="trading-section snap-section"
      data-screen-label="06 Trading"
    >
      <div className="section-head">
        <div>
          <div className="section-label">03 / MARKET · AMO TOKEN</div>
          <h2>
            데이터가
            <br />
            <em>비즈니스의 가치</em>로 연결됩니다.
          </h2>
        </div>
        <div className="desc">
          거래소에서 거래되는 AMO 토큰의 시세와 D2E 네트워크 내부의 월별 데이터
          거래량. 주행이 실제 유동성으로 전환됩니다.
        </div>
      </div>

      <div className="trading-grid">
        <div className="chart-cell">
          <div className="chart-head">
            <div>
              <div className="title">AMO / USD · 60D</div>
              <div className="value">
                $0.01284 <span className="change">+18.4%</span>
              </div>
            </div>
            <div
              style={{
                fontFamily: "var(--ff-mono)",
                fontSize: 10,
                color: "var(--fg-3)",
                textAlign: "right",
              }}
            >
              <div>24H VOL</div>
              <div style={{ color: "var(--fg)", marginTop: 4 }}>$4.82M</div>
            </div>
          </div>
          <PriceChart data={DEMO_CHART_DATA} />
        </div>

        <div className="amo-side">
          <div className="amo-kpi">
            <div className="l">누적 지급 AMO</div>
            <div className="v">
              {totalAmo === null ? (
                <span style={{ opacity: 0.4 }}>—</span>
              ) : (
                <>
                  <AnimatedCounter target={totalAmo} duration={2400} />{" "}
                  <span className="unit">AMO</span>
                </>
              )}
            </div>
          </div>
          <div className="amo-kpi">
            <div className="l">연결 차량</div>
            <div className="v">
              {stats === null ? (
                <span style={{ opacity: 0.4 }}>—</span>
              ) : (
                <>
                  <AnimatedCounter target={stats.total_vehicles} duration={2400} />{" "}
                  <span className="unit">대</span>
                </>
              )}
            </div>
          </div>
          <div className="amo-kpi">
            <div className="l">총 주행 횟수</div>
            <div className="v">
              {stats === null ? (
                <span style={{ opacity: 0.4 }}>—</span>
              ) : (
                <AnimatedCounter target={stats.total_drives} duration={2400} />
              )}
            </div>
          </div>
          <div className="amo-kpi">
            <div className="l">총 주행 거리</div>
            <div className="v">
              {stats === null ? (
                <span style={{ opacity: 0.4 }}>—</span>
              ) : (
                <>
                  <AnimatedCounter target={stats.total_distance_km} duration={2400} />{" "}
                  <span className="unit">km</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PriceChart({ data }: { data: number[] }) {
  const w = 600;
  const h = 220;
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pad = (max - min) * 0.2 || 0.001;
  const yMax = max + pad;
  const yMin = min - pad;
  const pts = data.map((v, i) => {
    const x = (i / Math.max(1, data.length - 1)) * w;
    const y = h - ((v - yMin) / Math.max(0.000001, yMax - yMin)) * h;
    return [x, y] as const;
  });
  const pathD = pts
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const areaD = `${pathD} L ${w} ${h} L 0 ${h} Z`;

  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h + 30}`} className="chart-svg">
      <defs>
        <linearGradient id="price-area-lb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="oklch(0.84 0.19 150)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={areaD}
        fill="url(#price-area-lb)"
        style={{ opacity: inView ? 1 : 0, transition: "opacity 1.2s" }}
      />
      <path
        d={pathD}
        fill="none"
        stroke="oklch(0.84 0.19 150)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeDasharray="2000"
        strokeDashoffset={inView ? 0 : 2000}
        style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1)" }}
      />
    </svg>
  );
}
