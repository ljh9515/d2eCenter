"use client";

import { useEffect, useState } from "react";
import { fmt, useLiveTick, RollingNumber } from "@/components/common/common";

const FEED_TEMPLATES = [
  { city: "Seoul", brand: "Tesla Model Y", amo: 1240 },
  { city: "Busan", brand: "Hyundai Ioniq 6", amo: 980 },
  { city: "Daegu", brand: "Kia EV6", amo: 1120 },
  { city: "Incheon", brand: "BYD Seal", amo: 720 },
  { city: "Daejeon", brand: "Polestar 2", amo: 840 },
  { city: "Gwangju", brand: "Tesla Model 3", amo: 1060 },
  { city: "Ulsan", brand: "Hyundai Kona EV", amo: 640 },
  { city: "Suwon", brand: "Kia Niro EV", amo: 580 },
];

const FEED_DEMO_EPOCH_MS = 1_704_159_600_000;

export function LiveFeedSection() {
  const [items, setItems] = useState(() =>
    Array.from({ length: 8 }).map((_, i) => ({
      id: FEED_DEMO_EPOCH_MS - i * 1000,
      t: new Date(FEED_DEMO_EPOCH_MS - i * 5000),
      ...FEED_TEMPLATES[i % FEED_TEMPLATES.length],
    }))
  );
  const activeCount = useLiveTick(12487, () => Math.floor(Math.random() * 30) - 10, 1200);

  useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) => {
        const next = {
          id: Date.now() + Math.random(),
          t: new Date(),
          ...FEED_TEMPLATES[Math.floor(Math.random() * FEED_TEMPLATES.length)],
        };
        next.amo += Math.floor((Math.random() - 0.5) * 200);
        return [next, ...prev].slice(0, 9);
      });
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const formatT = (d: Date) => {
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  };

  return (
    <section className="live-section snap-section" data-screen-label="08 Live">
      <div className="section-head">
        <div>
          <div className="section-label">05 / LIVE FEED</div>
          <h2>지금 이 순간,<br /><em>모빌리티 데이터를 수집</em>하고<br /><em>보상을 지급</em>하고 있습니다.</h2>
        </div>
        <div className="desc">
          현재 D2E 네트워크에 접속되어 주행 중인 차량의 실시간 통계와 최근 블록에 기록된 데이터 트랜잭션입니다.
        </div>
      </div>

      <div className="live-grid">
        <div className="live-stats">
          <div className="live-label">◆ 실시간 주행 차량</div>
          <div className="live-number" style={{ fontSize: "120px" }}>
            <RollingNumber value={activeCount} />
          </div>
          <div style={{ fontFamily: "var(--ff-mono)", fontSize: 12, color: "var(--fg-2)" }}>
            평균 속도 <span style={{ color: "var(--neon)" }}>62 km/h</span> · 평균 배터리 <span style={{ color: "var(--neon)" }}>73%</span>
          </div>
          <div className="live-mini">
            <div className="live-mini-item"><div className="n">8</div><div className="l">Blockchain Nodes</div></div>
            <div className="live-mini-item"><div className="n">99.98%</div><div className="l">Uptime / 30D</div></div>
            <div className="live-mini-item"><div className="n">1.2s</div><div className="l">Avg Block Time</div></div>
          </div>
        </div>

        <div className="feed">
          <div className="feed-head">
            <span>◆ Latest Transactions</span>
            <span style={{ color: "var(--neon)" }}>LIVE</span>
          </div>
          <div className="feed-list">
            {items.map((it) => (
              <div key={it.id} className="feed-item">
                <span className="t">{formatT(it.t)}</span>
                <span className="msg">
                  <span className="hl">{it.city}</span> · {it.brand}{" "}
                  <span style={{ color: "var(--fg-3)" }}>shared data</span>
                </span>
                <span className="amt">+{fmt(it.amo)} AMO</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
