"use client";

import React from "react";
import { AnimatedCounter } from "@/components/common/common";

export function PoolView() {
  const [poolValue, setPoolValue] = React.useState(2847310);
  const [percentage, setPercentage] = React.useState(71.18);
  const [perKm, setPerKm] = React.useState(8);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setPoolValue((prev) => {
        const change = Math.floor(Math.random() * 1000 - 300);
        const newVal = Math.max(2500000, Math.min(3200000, prev + change));
        setPercentage((newVal / 4000000) * 100);
        setPerKm(Math.floor(newVal / 350000));
        return newVal;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="snap-section pool-section" data-screen-label="02 Pool">
      <div className="section-header" style={{ textAlign: "center", margin: "0 auto 80px" }}>
        <div className="section-label" style={{ display: "flex", justifyContent: "center" }}>04 / REWARD POOL</div>
        <h2 className="section-title" style={{ textAlign: "center" }}>오늘 받을 수 있는 보상</h2>
        <p className="section-hook" style={{ textAlign: "center" }}>지금 주행하면 이만큼 받을 수 있어요</p>
      </div>

      <div className="view-content">
        <div className="pool-gauge-hero">
          <div className="pool-info-row">
            <div className="pool-info-card">
              <div className="pool-info-label">1km 주행 시</div>
              <div className="pool-info-value">≈ {perKm} AMO</div>
            </div>
            <div className="pool-info-card primary">
              <div className="pool-info-label">오늘 남은 보상</div>
              <div className="pool-info-value"><AnimatedCounter value={poolValue} /> AMO</div>
            </div>
            <div className="pool-info-card">
              <div className="pool-info-label">남은 비율</div>
              <div className="pool-info-value">{percentage.toFixed(1)}%</div>
              <div className="pool-info-sub">아직 많이 남았어요!</div>
            </div>
          </div>

          <div className="pool-compact-card">
            <div className="pool-compact-header">AMO REWARD POOL</div>
            <div className="pool-compact-value">
              <AnimatedCounter value={poolValue} />
              <span className="pool-compact-unit">AMO</span>
            </div>
            <div className="pool-compact-bar">
              <div className="pool-compact-fill" style={{ width: `${percentage}%` }}>
                <div className="pool-compact-glow" />
              </div>
            </div>
            <div className="pool-compact-footer">{percentage.toFixed(1)}% available · refill 24h</div>
          </div>

          <div className="pool-gauge-wrap-long">
            <div className="pool-gauge-bar-long">
              <div className="pool-gauge-fill" style={{ width: `${percentage}%`, transition: "width 2s cubic-bezier(0.4, 0, 0.2, 1)" }}>
                <div className="pool-gauge-glow" />
              </div>
            </div>
            <div className="pool-gauge-note">내일 오전 0시에 새로 충전됩니다</div>
          </div>
        </div>
      </div>
    </section>
  );
}
