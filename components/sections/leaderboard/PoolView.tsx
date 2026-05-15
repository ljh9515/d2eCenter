"use client";

import React, { useEffect, useState } from "react";
import { AnimatedCounter } from "@/components/common/common";
import { fetchPool, PoolStats } from "@/lib/api";

export function PoolView() {
  const [pool, setPool] = useState<PoolStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPool()
      .then(setPool)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const total = pool?.total_issued_amo ?? 0;
  const paid = pool?.paid_amo ?? 0;
  const unpaid = pool?.unpaid_amo ?? 0;
  const paidPct = total > 0 ? (paid / total) * 100 : 0;

  return (
    <section className="snap-section pool-section" data-screen-label="02 Pool">
      <div
        className="section-header"
        style={{ textAlign: "center", margin: "0 auto 80px" }}
      >
        <div
          className="section-label"
          style={{ display: "flex", justifyContent: "center" }}
        >
          04 / REWARD POOL
        </div>
        <h2 className="section-title" style={{ textAlign: "center" }}>
          AMO 보상 현황
        </h2>
        <p className="section-hook" style={{ textAlign: "center" }}>
          누적 발행된 AMO 보상의 지급 현황입니다
        </p>
      </div>

      <div className="view-content">
        <div className="pool-gauge-hero">
          <div className="pool-info-row">
            <div className="pool-info-card">
              <div className="pool-info-label">미지급 AMO</div>
              <div className="pool-info-value">
                {loading ? "—" : <><AnimatedCounter value={unpaid} /> AMO</>}
              </div>
            </div>
            <div className="pool-info-card primary">
              <div className="pool-info-label">총 발행 AMO</div>
              <div className="pool-info-value">
                {loading ? "—" : <><AnimatedCounter value={total} /> AMO</>}
              </div>
            </div>
            <div className="pool-info-card">
              <div className="pool-info-label">지급 완료</div>
              <div className="pool-info-value">{loading ? "—" : `${paidPct.toFixed(1)}%`}</div>
              <div className="pool-info-sub">
                {loading ? "" : `${paid.toLocaleString()} AMO`}
              </div>
            </div>
          </div>

          <div className="pool-compact-card">
            <div className="pool-compact-header">AMO REWARD POOL</div>
            <div className="pool-compact-value">
              {loading ? (
                <span style={{ opacity: 0.4 }}>로딩 중...</span>
              ) : (
                <>
                  <AnimatedCounter value={total} />
                  <span className="pool-compact-unit">AMO</span>
                </>
              )}
            </div>
            <div className="pool-compact-bar">
              <div
                className="pool-compact-fill"
                style={{
                  width: `${paidPct}%`,
                  transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                <div className="pool-compact-glow" />
              </div>
            </div>
            <div className="pool-compact-footer">
              {paidPct.toFixed(1)}% paid · {(100 - paidPct).toFixed(1)}% pending
            </div>
          </div>

          <div className="pool-gauge-wrap-long">
            <div className="pool-gauge-bar-long">
              <div
                className="pool-gauge-fill"
                style={{
                  width: `${paidPct}%`,
                  transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                <div className="pool-gauge-glow" />
              </div>
            </div>
            <div className="pool-gauge-note">
              지급 완료 비율
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
