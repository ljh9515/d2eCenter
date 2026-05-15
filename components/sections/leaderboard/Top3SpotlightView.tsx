"use client";

import { useEffect, useState } from "react";
import { AnimatedCounter } from "@/components/common/common";
import { fetchLeaderboardTop3, LeaderboardEntry } from "@/lib/api";

export function Top3SpotlightView() {
  const [winners, setWinners] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboardTop3()
      .then(setWinners)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const medals = ["🥇", "🥈", "🥉"];
  const rankLabels = ["Champion", "2nd Place", "3rd Place"];

  return (
    <section
      className="snap-section spotlight-section"
      data-screen-label="01 Spotlight"
    >
      <div
        className="section-header"
        style={{ textAlign: "center", margin: "0 auto 80px" }}
      >
        <div
          className="section-label"
          style={{ display: "flex", justifyContent: "center", textAlign: "center" }}
        >
          02 / TOP 3 SPOTLIGHT
        </div>
        <h2 className="section-title" style={{ textAlign: "center" }}>
          Top 3 Spotlight
        </h2>
        <p className="section-hook" style={{ textAlign: "center" }}>
          주행 거리가 곧 보상입니다
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", opacity: 0.4, padding: "80px 0" }}>
          로딩 중...
        </div>
      ) : winners.length === 0 ? (
        <div style={{ textAlign: "center", opacity: 0.4, padding: "80px 0" }}>
          이번 주 데이터가 없습니다
        </div>
      ) : (
        <div className="podium-hero">
          {/* Winner #1 - Center, Large */}
          <div className="winner-card rank-1">
            <div className="winner-rank-badge">{medals[0]}</div>
            <div className="winner-rank-num">{rankLabels[0]}</div>
            <div className="winner-id">{winners[0].vehicle_id}</div>
            <div className="winner-stats">
              <div className="winner-stat">
                <div className="winner-stat-val">
                  <AnimatedCounter value={winners[0].total_distance_km} />
                  <span className="winner-stat-unit">km</span>
                </div>
                <div className="winner-stat-label">주행 거리</div>
              </div>
              <div className="winner-divider" />
              <div className="winner-stat">
                <div className="winner-stat-val">
                  <AnimatedCounter value={winners[0].total_amo} />
                  <span className="winner-stat-unit">AMO</span>
                </div>
                <div className="winner-stat-label">획득 보상</div>
              </div>
            </div>
          </div>

          {/* Runner-ups */}
          <div className="runners-grid">
            {winners.slice(1).map((w, i) => (
              <div key={w.rank} className={`runner-card rank-${w.rank}`}>
                <div className="runner-rank">
                  {medals[i + 1]} #{w.rank}
                </div>
                <div className="runner-id">{w.vehicle_id}</div>
                <div className="runner-stats">
                  <div>
                    <span className="runner-stat-val">
                      <AnimatedCounter value={w.total_distance_km} />
                    </span>{" "}
                    km
                  </div>
                  <div>
                    <span className="runner-stat-val">
                      <AnimatedCounter value={w.total_amo} />
                    </span>{" "}
                    AMO
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
