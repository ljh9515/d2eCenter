import Nav from "@/components/common/Nav";
import SiteFooter from "@/components/common/SiteFooter";
import { MarketRequestForm } from "@/components/sections/stats/MarketRequestForm";

export const metadata = {
  title: "D2E · 데이터 마켓",
};

const MARKET_METRICS = [
  {
    id: "distance",
    label: "누적 주행 거리",
    value: "1,245,670",
    unit: "KM",
    subtitle: "5분마다 업데이트",
  },
  {
    id: "tx",
    label: "누적 데이터 트랜잭션",
    value: "84,200",
    unit: "TX",
    subtitle: "1분 = 1,420 이벤트",
  },
  {
    id: "value",
    label: "데이터 자산 가치(추정)",
    value: "$ 2,450,000",
    unit: "",
    subtitle: "외부 밸류에이션 기준",
  },
] as const;

const MARKET_ITEMS = [
  {
    id: "seoul-ev-efficiency",
    title: "서울 EV 효율 리포트 v1.0",
    km: "29,100",
    participants: "4,200",
    verified: true,
  },
  {
    id: "busan-highway",
    title: "부산 고속도로 패턴 분석",
    km: "18,340",
    participants: "3,100",
    verified: true,
  },
  {
    id: "model3-battery",
    title: "Tesla Model 3 배터리 인사이트",
    km: "71,800",
    participants: "2,780",
    verified: true,
  },
  {
    id: "winter-driving",
    title: "동절기 주행 데이터 콜렉션",
    km: "12,460",
    participants: "1,920",
    verified: false,
  },
  {
    id: "urban-charging",
    title: "도심 충전 스테이션 맵",
    km: "8,430",
    participants: "1,280",
    verified: true,
  },
  {
    id: "autonomous-nav",
    title: "자율주행 내비게이션 데이터셋",
    km: "42,900",
    participants: "3,540",
    verified: true,
  },
] as const;

export default function MarketPage() {
  return (
    <>
      <div className="page-bg" />
      <Nav active="market" />
      <main>
        {/* Hero */}
        <section
          className="hero"
          style={{ paddingTop: 120, paddingBottom: 40, minHeight: "auto" }}
        >
          <div className="hero-inner">
            <div className="hero-header">
              <div>
                <div className="hero-live">
                  <span className="dot" /> Data · Market
                </div>
                <h1 className="hero-title market-hero-title">
                  데이터로 완성되는
                  <br />
                  차세대<em> 모빌리티 데이터</em>
                  <br />
                  마켓 플레이스
                </h1>
                <p className="hero-subtitle">
                  D2E 네트워크에서 수집된 주행 데이터를 기반으로, 다양한
                  인사이트 패키지와 데이터셋을 거래할 수 있는 데이터 마켓입니다.
                </p>
              </div>
              <div className="section-index">[ MARKET / 2026 Q2 ]</div>
            </div>
          </div>
        </section>

        {/* Top metrics */}
        <section className="market-metrics">
          <div className="market-metrics-row">
            {MARKET_METRICS.map((m) => (
              <article key={m.id} className="market-metric-card">
                <div className="metric-label">{m.label}</div>
                <div className="metric-value">
                  <span className="metric-number">{m.value}</span>
                  {m.unit && <span className="metric-unit">{m.unit}</span>}
                </div>
                <div className="metric-subtitle">{m.subtitle}</div>
              </article>
            ))}
          </div>
        </section>

        {/* Scrolling ticker */}
        <section className="market-ticker" aria-label="최근 데이터 마켓 활동">
          <div className="market-ticker-inner">
            <div className="market-ticker-track">
              <span>
                사용자 #0x4A21 · 서울 EV 효율 리포트 v1.0 데이터 판매 · +124.2
                AMO
              </span>
              <span>
                사용자 #0x9C77 · 부산 고속도로 패턴 분석 구매 · -82.0 AMO
              </span>
              <span>
                사용자 #0x11FF · 겨울 주행 데이터 콜렉션에 새 주행 32km 추가
              </span>
              <span>
                사용자 #0x7B02 · 자율주행 내비게이션 데이터셋 일부 라이선스 만료
                예정
              </span>
              <span>
                사용자 #0x3E19 · Urban Charging Map 업데이트 · 신규 스테이션
                12곳 반영
              </span>
            </div>
          </div>
        </section>

        {/* Market items */}
        <section className="market-grid-section">
          <header className="market-grid-header">
            <h2 className="market-grid-title">Available Mobility Insights</h2>
            <p className="market-grid-subtitle">
              EV 효율, 경로 패턴, 충전 인프라 등 실제 주행 데이터 기반
              인사이트를 선택해서 활용해 보세요.
            </p>
          </header>

          <div className="market-grid">
            {MARKET_ITEMS.map((item) => (
              <article key={item.id} className="market-card">
                <div className="market-card-thumb" aria-hidden="true" />
                <div className="market-card-body">
                  <h3 className="market-card-title">{item.title}</h3>
                  <div className="market-card-meta">
                    <span>{item.km} km 커버리지</span>
                    <span>·</span>
                    <span>{item.participants} 차량 참여</span>
                    {item.verified && (
                      <span className="market-badge">Verified</span>
                    )}
                  </div>
                </div>
                <div className="market-card-footer">
                  <button type="button" className="market-card-cta">
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Custom request form */}
        <section className="market-request">
          <div className="market-request-card">
            <h2 className="market-request-title">
              Request Custom Mobility Data
            </h2>
            <p className="market-request-subtitle">
              데이터가 필요한 기업은 AMO 결제를 통해 맞춤형 리포트를 요청할 수
              있습니다.
            </p>

            <MarketRequestForm />
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
