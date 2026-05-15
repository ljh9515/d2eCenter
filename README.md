# D2E · Statistics (Next.js)

D2E (Drive-to-Earn) Live Data Center를 Next.js + TypeScript로 변환한 프로젝트입니다.

## 📋 프로젝트 개요

원본은 Babel standalone으로 브라우저에서 직접 JSX를 컴파일하던 프로토타입이었습니다. 이를 다음과 같이 현대화했습니다:

- ✅ **Next.js 14 App Router**로 라우팅
- ✅ **TypeScript** (strict 완화 모드 — 원본 호환성 우선)
- ✅ **순수 CSS 보존** (디자인 100% 유지)
- ✅ **ES Module import/export** (기존 `window.X` 글로벌 패턴 제거)
- ✅ **SSR 안전** 처리 (window 접근부 가드)

## 📁 프로젝트 구조

```
d2e-nextjs/
├── app/
│   ├── layout.tsx              # 루트 레이아웃 (폰트, 메타데이터)
│   ├── page.tsx                # / (Stats 홈)
│   └── leaderboard/
│       └── page.tsx            # /leaderboard
├── components/
│   ├── common/
│   │   ├── common.tsx          # hooks (useInView, useLiveTick), RollingNumber, AnimatedCounter, fmt
│   │   ├── CarBackground.tsx   # 배경 차량 애니메이션
│   │   ├── KoreaMap.tsx        # 한반도 지도 (converge / trails / stars 모드)
│   │   ├── Nav.tsx             # 글로벌 네비게이션
│   │   └── TweaksPanel.tsx     # 디자인 토글 패널
│   ├── sections/
│   │   ├── StatsSections.tsx       # Stats 페이지 섹션들 (Hero, MapSection, CO2Section 등)
│   │   └── LeaderboardSections.tsx # 리더보드 섹션들 (WeeklyRankings, Top3, Pool 등)
│   ├── StatsApp.tsx            # Stats 메인 앱
│   └── LeaderboardApp.tsx      # 리더보드 메인 앱
├── public/
│   └── styles/
│       ├── stats.css           # 원본 styles-v5.css
│       └── leaderboard.css     # 원본 styles-leaderboard-v2.css
├── types/
│   └── global.d.ts             # window.__TWEAKS__ 타입 선언
├── next.config.js
├── tsconfig.json
└── package.json
```

## 🚀 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 으로 접속하세요.

- `/` — D2E Stats 홈
- `/leaderboard` — 리더보드 v2

## 🔧 주요 변경사항

### 원본 → Next.js 매핑

| 원본 | 변환 |
|------|------|
| `stats.html` | `app/page.tsx` |
| `leaderboard-v2.html` | `app/leaderboard/page.tsx` |
| `app.jsx` | `components/StatsApp.tsx` |
| `app.leaderboard-v2.jsx` | `components/LeaderboardApp.tsx` |
| `components/Sections.jsx` | `components/sections/StatsSections.tsx` |
| `components/Sections.leaderboard-v2.jsx` | `components/sections/LeaderboardSections.tsx` |
| `window.X = X` 글로벌 export | `export function X` ES module |
| Babel standalone (브라우저 컴파일) | Next.js (빌드 타임 컴파일) |
| `window.__TWEAKS__` 직접 접근 | SSR 가드 (`typeof window !== 'undefined'`) |

### Tweaks 시스템

원본의 `window.__TWEAKS__` 시스템은 그대로 유지됩니다. 부모 윈도우에서 `postMessage`로 에디트 모드를 활성화/비활성화할 수 있습니다:

```js
// 에디트 모드 활성화 (TweaksPanel 표시)
window.postMessage({ type: '__activate_edit_mode' }, '*');

// 비활성화
window.postMessage({ type: '__deactivate_edit_mode' }, '*');
```

`layout.tsx`에서 hydration 전에 기본값을 초기화합니다.

## ⚠️ 알려진 사항

1. **TypeScript strict 모드 완화**: 원본 코드가 JSX(JavaScript)였기 때문에 호환성을 위해 `strict: false`로 설정했습니다. 점진적으로 strict 모드로 전환하려면 각 섹션 컴포넌트에 타입을 추가하면 됩니다.

2. **CSS는 원본 그대로**: 디자인 픽셀 단위 보존을 위해 Tailwind 변환 없이 원본 CSS를 `public/styles/`에 그대로 두고 페이지별로 `<link rel="stylesheet">`로 로드합니다.

3. **`AnimatedCounter`의 `value` prop**: 원본 leaderboard-v2.jsx에 `<AnimatedCounter value={...} />` 호출이 있는데, 컴포넌트는 `target` prop만 받도록 정의되어 있었습니다. (원본의 버그로 보임) 호환성을 위해 `value`를 `target`의 alias로 받도록 추가했습니다.

## 📝 변환되지 않은 페이지

다음은 zip에 포함되지 않았지만, 동일한 패턴으로 추가할 수 있습니다:

- `leaderboard.html` (v1) — `app/leaderboard-v1/page.tsx` + `components/sections/LeaderboardV1Sections.tsx`로 변환 가능

## 🛠 추가 개선 가능 지점

- [ ] CSS Modules로 점진적 이전 (필요시)
- [ ] Sections.tsx 파일을 작은 컴포넌트별로 분리 (현재는 850-1080줄짜리 큰 파일)
- [ ] strict 모드 활성화 + 타입 보강
- [ ] 클라이언트 직접 fetch 대신 Server Components로 데이터 로딩
- [ ] 공통 Footer 컴포넌트 추출 (StatsApp/LeaderboardApp 양쪽에 중복 코드)
