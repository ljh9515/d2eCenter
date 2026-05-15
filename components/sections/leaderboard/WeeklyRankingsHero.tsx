'use client';

import { fmt } from '@/components/common/common';

export function WeeklyRankingsHero() {
  const top10 = [
    { rank: 1, name: "KR-48291", vehicle: "Tesla Model Y", km: 48241, amo: 384120 },
    { rank: 2, name: "KR-38471", vehicle: "Tesla Model 3", km: 42180, amo: 337440 },
    { rank: 3, name: "KR-29384", vehicle: "Tesla Model S", km: 39520, amo: 316160 },
    { rank: 4, name: "KR-18274", vehicle: "Tesla Model 3", km: 36840, amo: 294720 },
    { rank: 5, name: "KR-92847", vehicle: "Tesla Model Y", km: 34120, amo: 272960 },
    { rank: 6, name: "KR-47281", vehicle: "Tesla Model S", km: 31560, amo: 252480 },
    { rank: 7, name: "KR-63829", vehicle: "Tesla Model 3", km: 29340, amo: 234720 },
    { rank: 8, name: "KR-51927", vehicle: "Tesla Model Y", km: 27180, amo: 217440 },
    { rank: 9, name: "KR-84625", vehicle: "Tesla Model 3", km: 24920, amo: 199360 },
    { rank: 10, name: "KR-39472", vehicle: "Tesla Model S", km: 22840, amo: 182720 },
  ];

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
            <div className="top10-col-id" style={{ color: "rgb(86, 105, 98)" }}>ID</div>
            <div className="top10-col-vehicle">차량</div>
            <div className="top10-col-km">주행 거리</div>
            <div className="top10-col-amo">AMO 획득</div>
          </div>
          {top10.map((driver) => (
            <div key={driver.rank} className={`top10-row ${driver.rank <= 3 ? "top3" : ""}`}>
              <div className="top10-col-rank">
                {driver.rank <= 3 ? ["🥇", "🥈", "🥉"][driver.rank - 1] : `#${driver.rank}`}
              </div>
              <div className="top10-col-id">{driver.name}</div>
              <div className="top10-col-vehicle">{driver.vehicle}</div>
              <div className="top10-col-km">{fmt(driver.km)} km</div>
              <div className="top10-col-amo">{fmt(driver.amo)} AMO</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
