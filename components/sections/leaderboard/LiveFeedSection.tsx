"use client";

import { useEffect, useState, useCallback } from "react";
import { fmt } from "@/components/common/common";
import { fetchTransactionsRecent, fetchStatsSummary, Transaction } from "@/lib/api";

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function LiveFeedSection() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [totalVehicles, setTotalVehicles] = useState<number | null>(null);

  const refresh = useCallback(() => {
    fetchTransactionsRecent(9)
      .then(setItems)
      .catch(() => {});
  }, []);

  useEffect(() => {
    refresh();
    fetchStatsSummary()
      .then((s) => setTotalVehicles(s.total_vehicles))
      .catch(() => {});

    const id = setInterval(refresh, 30_000);
    return () => clearInterval(id);
  }, [refresh]);

  return (
    <section className="live-section snap-section" data-screen-label="08 Live">
      <div className="section-head">
        <div>
          <div className="section-label">05 / LIVE FEED</div>
          <h2>
            지금 이 순간,
            <br />
            <em>모빌리티 데이터를 수집</em>하고
            <br />
            <em>보상을 지급</em>하고 있습니다.
          </h2>
        </div>
        <div className="desc">
          현재 D2E 네트워크에 접속되어 주행 중인 차량의 실시간 통계와 최근
          블록에 기록된 데이터 트랜잭션입니다.
        </div>
      </div>

      <div className="live-grid">
        <div className="live-stats">
          <div className="live-label">◆ 연결된 차량</div>
          <div className="live-number" style={{ fontSize: "120px" }}>
            {totalVehicles === null ? "—" : totalVehicles.toLocaleString()}
          </div>
          <div
            style={{
              fontFamily: "var(--ff-mono)",
              fontSize: 12,
              color: "var(--fg-2)",
            }}
          >
            Tesla API 연동 기준
          </div>

          <div className="live-mini">
            <div className="live-mini-item">
              <div className="n">8</div>
              <div className="l">Blockchain Nodes</div>
            </div>
            <div className="live-mini-item">
              <div className="n">99.98%</div>
              <div className="l">Uptime / 30D</div>
            </div>
            <div className="live-mini-item">
              <div className="n">1.2s</div>
              <div className="l">Avg Block Time</div>
            </div>
          </div>
        </div>

        <div className="feed">
          <div className="feed-head">
            <span>◆ Latest Transactions</span>
            <span style={{ color: "var(--neon)" }}>LIVE</span>
          </div>
          <div className="feed-list">
            {items.length === 0 ? (
              <div className="feed-item" style={{ opacity: 0.4 }}>
                <span className="msg">트랜잭션 데이터가 없습니다</span>
              </div>
            ) : (
              items.map((it, i) => (
                <div key={i} className="feed-item">
                  <span className="t">{formatTime(it.timestamp)}</span>
                  <span className="msg">
                    <span className="hl">{it.vehicle_id}</span>{" "}
                    <span style={{ color: "var(--fg-3)" }}>
                      drove {it.distance_km.toFixed(1)} km
                    </span>
                  </span>
                  <span className="amt">+{fmt(it.amo_reward)} AMO</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
