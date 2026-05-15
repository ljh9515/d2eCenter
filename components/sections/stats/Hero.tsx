"use client";

import CarBackground from "@/components/common/CarBackground";

export function Hero() {
  return (
    <section className="hero" data-screen-label="01 Hero">
      <CarBackground enabled />

      <div className="hero-inner">
        <div className="hero-header">
          <div>
            <div className="hero-live">
              <span className="dot" /> Live Network · 2026.04
            </div>
            <h1 className="hero-title home-hero-title">
              주행이 곧<br />
              <em>가치</em>가 되는 순간.
            </h1>
            <p className="hero-subtitle">
              D2E Live Data Center는 Tesla 기반 드라이브-투-언(Drive-to-Earn)
              데이터를 실시간 표시합니다. 연결된 모든 차량의 주행 데이터와 보상
              흐름을 투명하게 추적할수 있습니다.
            </p>
          </div>
          <div className="section-index">[ STATS / 2026 Q2 ]</div>
        </div>

        <div className="hero-cta-row">
          <a href="https://play.google.com/store/apps/details?id=com.amod2e20" target="_blank" rel="noopener noreferrer" className="cta cta-primary">
            <span style={{ fontFamily: "Roboto", fontWeight: "500" }}>
              시작하기
            </span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </a>
        </div>
      </div>

      <a href="#start" className="hero-scroll-hint" aria-label="아래로 스크롤">
        <span className="hero-scroll-hint__label">SCROLL</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 2v12M3 9l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
        </svg>
      </a>
    </section>
  );
}
