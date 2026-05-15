export function TradingSection() {
  return (
    <section className="trading-section policy-section" data-screen-label="06 Policy">
      <div className="section-head centered-tight">
        <div className="section-label" style={{ justifyContent: 'center' }}>05 / STRUCTURE</div>
        <h2 className="centered-tight-title">보상 정책</h2>
        <p className="centered-tight-sub">주행 거리와 생태계 기여도에 따라 공정하게 분배됩니다.</p>
      </div>

      <div className="policy-row">
        <article className="policy-card">
          <div className="policy-card-head">
            <div className="policy-eyebrow">기본 참여</div>
            <h3 className="policy-title">km당 기본 보상</h3>
            <div className="policy-cadence">매월 갱신</div>
          </div>
          <ul className="policy-list">
            <li><span className="policy-check" aria-hidden="true">✓</span>실시간 데이터 추적</li>
            <li><span className="policy-check" aria-hidden="true">✓</span>익명화된 거래 기록</li>
            <li><span className="policy-check" aria-hidden="true">✓</span>생태계 건강 모니터링</li>
          </ul>
          <a href="https://play.google.com/store/apps/details?id=com.amod2e20" target="_blank" rel="noopener noreferrer" className="policy-cta">시작하기</a>
        </article>

        <article className="policy-card">
          <div className="policy-card-head">
            <div className="policy-eyebrow">활성 드라이버</div>
            <h3 className="policy-title">km당 보너스</h3>
            <div className="policy-cadence">분기별 갱신</div>
          </div>
          <ul className="policy-list">
            <li><span className="policy-check" aria-hidden="true">✓</span>우선 피드 접근</li>
            <li><span className="policy-check" aria-hidden="true">✓</span>리더보드 순위 추적</li>
            <li><span className="policy-check" aria-hidden="true">✓</span>주간 성과 보상</li>
            <li><span className="policy-check" aria-hidden="true">✓</span>API 통합 지원</li>
            <li><span className="policy-check" aria-hidden="true">✓</span>전용 데이터 대시보드</li>
          </ul>
          <a href="https://play.google.com/store/apps/details?id=com.amod2e20" target="_blank" rel="noopener noreferrer" className="policy-cta">시작하기</a>
        </article>
      </div>
    </section>
  );
}
