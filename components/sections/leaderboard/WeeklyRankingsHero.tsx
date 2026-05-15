'use client';

import { useEffect, useState } from 'react';
import { fmt } from '@/components/common/common';
import { fetchLeaderboardWeekly, LeaderboardEntry } from '@/lib/api';

export function WeeklyRankingsHero() {
  const [rankings, setRankings] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboardWeekly(10)
      .then((data) => setRankings(data.rankings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="snap-section hero-section" data-screen-label="00 Hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="section-label">01 / WEEKLY RANKINGS</div>
          <h1 className="hero-title">Weekly Drive Rankings</h1>
          <p className="hero-desc">
            이번 주 가장 긴 거리를 주행한 상위 홀더들의 랭킹입니다. 데이터는
            테슬라 API를 통해 1시간마다 업데이트됩니다.
          </p>
        </div>

        <div className="top10-table">
          <div className="top10-header">
            <div className="top10-col-rank">순위</div>
            <div className="top10-col-id" style={{ color: 'rgb(86, 105, 98)' }}>ID</div>
            <div className="top10-col-km">주행 거리</div>
            <div className="top10-col-amo">AMO 획득</div>
          </div>

          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="top10-row" style={{ opacity: 0.3 }}>
                <div className="top10-col-rank">—</div>
                <div className="top10-col-id">로딩 중...</div>
                <div className="top10-col-km">—</div>
                <div className="top10-col-amo">—</div>
              </div>
            ))
          ) : rankings.length === 0 ? (
            <div className="top10-row" style={{ opacity: 0.5, justifyContent: 'center' }}>
              <div style={{ padding: '24px', color: 'rgba(255,255,255,0.4)' }}>이번 주 데이터가 없습니다</div>
            </div>
          ) : (
            rankings.map((driver) => (
              <div
                key={driver.rank}
                className={`top10-row ${driver.rank <= 3 ? 'top3' : ''}`}
              >
                <div className="top10-col-rank">
                  {driver.rank <= 3 ? ['🥇', '🥈', '🥉'][driver.rank - 1] : `#${driver.rank}`}
                </div>
                <div className="top10-col-id">{driver.vehicle_id}</div>
                <div className="top10-col-km">{fmt(driver.total_distance_km)} km</div>
                <div className="top10-col-amo">{fmt(driver.total_amo)} AMO</div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
