"use client";

import { AnimatedCounter } from "@/components/common/common";

export function Top3SpotlightView() {
  const winners = [
    { rank: 1, name: "KR-48291", vehicle: "Tesla Model Y", km: 48241, amo: 384120, avatar: "🥇" },
    { rank: 2, name: "KR-38471", vehicle: "Tesla Model 3", km: 42180, amo: 337440, avatar: "🥈" },
    { rank: 3, name: "KR-29384", vehicle: "Tesla Model S", km: 39520, amo: 316160, avatar: "🥉" },
  ];

  return (
    <section className="snap-section spotlight-section" data-screen-label="01 Spotlight">
      <div className="section-header" style={{ textAlign: "center", margin: "0 auto 80px" }}>
        <div className="section-label" style={{ display: "flex", justifyContent: "center", textAlign: "center" }}>
          02 / TOP 3 SPOTLIGHT
        </div>
        <h2 className="section-title" style={{ textAlign: "center" }}>Top 3 Spotlight</h2>
        <p className="section-hook" style={{ textAlign: "center" }}>주행 거리가 곧 보상입니다</p>
      </div>

      <div className="podium-hero">
        <div className="winner-card rank-1">
          <div className="winner-rank-badge">{winners[0].avatar}</div>
          <div className="winner-rank-num">Champion</div>
          <div className="winner-id">{winners[0].name}</div>
          <div className="winner-vehicle">{winners[0].vehicle}</div>
          <div className="winner-stats">
            <div className="winner-stat">
              <div className="winner-stat-val">
                <AnimatedCounter value={winners[0].km} />
                <span className="winner-stat-unit">km</span>
              </div>
              <div className="winner-stat-label">주행 거리</div>
            </div>
            <div className="winner-divider" />
            <div className="winner-stat">
              <div className="winner-stat-val">
                <AnimatedCounter value={winners[0].amo} />
                <span className="winner-stat-unit">AMO</span>
              </div>
              <div className="winner-stat-label">획득 보상</div>
            </div>
          </div>
        </div>

        <div className="runners-grid">
          {winners.slice(1).map((w) => (
            <div key={w.rank} className={`runner-card rank-${w.rank}`}>
              <div className="runner-rank">{w.avatar} #{w.rank}</div>
              <div className="runner-id">{w.name}</div>
              <div className="runner-vehicle">{w.vehicle}</div>
              <div className="runner-stats">
                <div><span className="runner-stat-val"><AnimatedCounter value={w.km} /></span> km</div>
                <div><span className="runner-stat-val"><AnimatedCounter value={w.amo} /></span> AMO</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
