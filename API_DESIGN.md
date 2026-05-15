# D2E Center API 설계

## 기본 정보

```
Base URL: /api/v1
Content-Type: application/json
```

---

## 리더보드 페이지 (`/leaderboard`)

### 1. 주간 랭킹

**`GET /api/v1/leaderboard/weekly`**

사용 컴포넌트: `WeeklyRankingsHero`, `Top3SpotlightView`

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `limit` | number | 10 | 최대 100 |

**Response:**
```json
{
  "week": "2026-W20",
  "updatedAt": "2026-05-13T10:00:00Z",
  "summary": {
    "totalParticipants": 14820,
    "totalKm": 2847392,
    "totalAmo": 1847293
  },
  "rankings": [
    {
      "rank": 1,
      "driverId": "KR-48291",
      "vehicle": "Tesla Model Y",
      "km": 1284,
      "amo": 2847
    }
  ]
}
```

---

### 2. 보상 풀 현황

**`GET /api/v1/leaderboard/pool`**

사용 컴포넌트: `PoolView`

**Response:**
```json
{
  "total": 5000000,
  "distributed": 3847293,
  "remaining": 1152707,
  "percentFilled": 76.9,
  "hourlyBreakdown": [
    { "hour": "00", "amount": 18420 },
    { "hour": "01", "amount": 15300 }
  ]
}
```

---

### 3. 실시간 피드

**`GET /api/v1/leaderboard/feed`**

사용 컴포넌트: `LiveFeedSection`

폴링(5초 간격) 또는 SSE 방식으로 사용. SSE 사용 시 엔드포인트: `GET /api/v1/leaderboard/feed/stream`

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `after` | string | - | 마지막 수신 ID (폴링 시 중복 제거용) |
| `limit` | number | 20 | - |

**Response (폴링):**
```json
{
  "activeVehicles": 3847,
  "items": [
    {
      "id": "tx_abc123",
      "ts": "2026-05-13T10:23:44Z",
      "city": "Seoul",
      "brand": "Tesla Model Y",
      "amo": 12.4
    }
  ]
}
```

**Response (SSE):**
```
event: transaction
data: {"id":"tx_abc123","ts":"2026-05-13T10:23:44Z","city":"Seoul","brand":"Tesla Model Y","amo":12.4}

event: stats
data: {"activeVehicles":3847}
```

---

### 4. 트랜잭션 원장

**`GET /api/v1/leaderboard/transactions`**

사용 컴포넌트: `LedgerView`

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `page` | number | 1 | - |
| `limit` | number | 20 | - |
| `sort` | string | `ts_desc` | `ts_desc` \| `ts_asc` \| `amo_desc` |

**Response:**
```json
{
  "total": 48293,
  "page": 1,
  "limit": 20,
  "items": [
    {
      "txHash": "0xabc...def",
      "driverId": "KR-48291",
      "vehicle": "Tesla Model Y",
      "km": 42.3,
      "amo": 12.4,
      "ts": "2026-05-13T10:23:44Z",
      "city": "Seoul"
    }
  ]
}
```

---

### 5. CO₂ 환경 지표

**`GET /api/v1/leaderboard/co2`**

사용 컴포넌트: `CO2Section`

**Response:**
```json
{
  "totalCo2SavedKg": 1284739,
  "equivalents": {
    "treesPlanted": 58400,
    "flightsAvoided": 1284,
    "carsOffRoad": 284
  },
  "weeklyChange": 12.4
}
```

---

### 6. 성장 트렌드

**`GET /api/v1/leaderboard/trends`**

사용 컴포넌트: `TrendsView`

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `period` | string | `30d` | `7d` \| `30d` \| `90d` |

**Response:**
```json
{
  "period": "30d",
  "rewardDistribution": [
    { "date": "2026-04-14", "amo": 284739 }
  ],
  "participantGrowth": [
    { "date": "2026-04-14", "count": 13200 }
  ],
  "weekOverWeek": 8.4,
  "monthOverMonth": 23.1
}
```

---

### 7. AMO 토큰 요약

**`GET /api/v1/token/summary`**

사용 컴포넌트: `TradingSection` (KPI 카드)

**Response:**
```json
{
  "symbol": "AMO",
  "price": 0.0284,
  "priceChangePercent24h": 3.4,
  "marketCap": 28400000,
  "volume24h": 1284000,
  "circulatingSupply": 1000000000
}
```

---

### 8. AMO 토큰 차트

**`GET /api/v1/token/chart`**

사용 컴포넌트: `TradingSection` (60일 차트)

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `days` | number | 60 | - |
| `interval` | string | `1d` | `1d` \| `4h` \| `1h` |

**Response:**
```json
{
  "symbol": "AMO",
  "interval": "1d",
  "candles": [
    {
      "ts": "2026-03-14T00:00:00Z",
      "open": 0.0261,
      "high": 0.0298,
      "low": 0.0258,
      "close": 0.0284,
      "volume": 1284000
    }
  ]
}
```

---

## 데이터 마켓 페이지 (`/market`)

### 9. 마켓 KPI 지표

**`GET /api/v1/market/metrics`**

**Response:**
```json
{
  "totalKm": 2847392847,
  "totalTransactions": 1284739,
  "estimatedValueUsd": 28400000,
  "activeDatasetsCount": 6,
  "updatedAt": "2026-05-13T10:00:00Z"
}
```

---

### 10. 마켓 티커

**`GET /api/v1/market/ticker`**

사용 위치: 스크롤 티커

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `limit` | number | 30 | - |

**Response:**
```json
{
  "items": [
    {
      "id": "ticker_001",
      "type": "purchase",
      "dataset": "Seoul EV Efficiency",
      "buyer": "Company A",
      "ts": "2026-05-13T10:23:44Z"
    }
  ]
}
```

---

### 11. 데이터셋 목록

**`GET /api/v1/market/datasets`**

사용 위치: 마켓 그리드

| Query Param | 타입 | 기본값 | 설명 |
|-------------|------|--------|------|
| `region` | string | - | `seoul` \| `busan` \| `jeju` \| ... |
| `brand` | string | - | `tesla` \| `hyundai` \| `kia` \| ... |
| `verified` | boolean | - | `true` \| `false` |
| `sort` | string | `newest` | `newest` \| `km_desc` \| `participants_desc` |
| `page` | number | 1 | - |
| `limit` | number | 12 | - |

**Response:**
```json
{
  "total": 24,
  "page": 1,
  "limit": 12,
  "items": [
    {
      "id": "ds_001",
      "title": "Seoul EV Efficiency",
      "description": "서울 전기차 에너지 효율 데이터",
      "region": "Seoul",
      "km": "2.8M",
      "participants": 3847,
      "verified": true,
      "tags": ["efficiency", "urban"],
      "previewAvailable": true,
      "updatedAt": "2026-05-10T00:00:00Z"
    }
  ]
}
```

---

### 12. 데이터 요청 (문의 폼)

**`POST /api/v1/market/inquiry`**

**Request Body:**
```json
{
  "email": "user@company.com",
  "company": "ACME Corp",
  "dataType": "ev_efficiency",
  "message": "커스텀 요청 내용"
}
```

**Response:**
```json
{
  "inquiryId": "inq_abc123",
  "status": "received",
  "estimatedResponseDays": 3
}
```

---

## 전체 API 목록

| # | Method | Endpoint | 사용 컴포넌트 | 페이지 |
|---|--------|----------|-------------|--------|
| 1 | GET | `/api/v1/leaderboard/weekly` | WeeklyRankingsHero, Top3SpotlightView | 리더보드 |
| 2 | GET | `/api/v1/leaderboard/pool` | PoolView | 리더보드 |
| 3 | GET | `/api/v1/leaderboard/feed` | LiveFeedSection | 리더보드 |
| 4 | GET | `/api/v1/leaderboard/transactions` | LedgerView | 리더보드 |
| 5 | GET | `/api/v1/leaderboard/co2` | CO2Section | 리더보드 |
| 6 | GET | `/api/v1/leaderboard/trends` | TrendsView | 리더보드 |
| 7 | GET | `/api/v1/token/summary` | TradingSection (KPI) | 리더보드 |
| 8 | GET | `/api/v1/token/chart` | TradingSection (차트) | 리더보드 |
| 9 | GET | `/api/v1/market/metrics` | 마켓 KPI 카드 | 데이터 마켓 |
| 10 | GET | `/api/v1/market/ticker` | 스크롤 티커 | 데이터 마켓 |
| 11 | GET | `/api/v1/market/datasets` | 마켓 그리드 | 데이터 마켓 |
| 12 | POST | `/api/v1/market/inquiry` | 요청 폼 | 데이터 마켓 |

---

## 참고 사항

- **실시간 피드** (`/leaderboard/feed`)는 SSE 방식 권장. Next.js App Router에서 `Response` + `ReadableStream`으로 구현 가능하며 폴링 대비 latency 낮음
- 나머지 11개 엔드포인트는 일반 REST (단순 `fetch` 폴링으로 충분)
- 폴링 주기 권장: 피드 5초, 토큰 요약 30초, 풀 현황 60초, 나머지 페이지 로드 시 1회

---

## 백엔드 스펙

### 핵심 요구사항

| 요구사항 | 근거 |
|---------|------|
| 실시간 데이터 푸시 | 라이브 피드 SSE |
| 시계열 데이터 | 토큰 60일 차트, 트렌드 |
| 집계 쿼리 | 랭킹, CO₂, 풀 현황 |
| 읽기 부하 높음 | 메인 페이지들 전부 조회 위주 |

---

### Option A — 빠른 구축 (권장)

> 프론트와 같은 TypeScript 생태계, 팀 러닝커브 최소화

```
Next.js API Routes (or Fastify)
        ↕
   PostgreSQL          ← 랭킹, 원장, 데이터셋, 문의
   + TimescaleDB 확장  ← 토큰 차트, 트렌드 (시계열)
        ↕
      Redis            ← 캐시 + SSE pub/sub
```

| 레이어 | 선택 | 이유 |
|--------|------|------|
| **런타임** | Node.js 22 (TypeScript) | 프론트와 타입 공유 가능, `zod` 스키마 재사용 |
| **프레임워크** | Fastify | Express보다 2-3배 빠름, 스키마 검증 내장 |
| **DB** | PostgreSQL 16 | 랭킹·집계·조인 모두 커버 |
| **시계열** | TimescaleDB (PG 확장) | 별도 DB 없이 토큰 차트·트렌드 처리 |
| **캐시** | Redis 7 | 랭킹 캐시(TTL 30s) + SSE pub/sub |
| **ORM** | Prisma | TypeScript 타입 자동 생성 |

**장점:** 프론트엔드 타입 그대로 재사용, 팀 온보딩 빠름  
**단점:** 고트래픽에서 Node.js 싱글스레드 한계

---

### Option B — 고성능

> 트래픽이 커지거나 실시간 연결이 많아질 경우

```
Go (Fiber)
    ↕
PostgreSQL + TimescaleDB
    ↕
Redis
```

| 레이어 | 선택 | 이유 |
|--------|------|------|
| **언어** | Go 1.22 | 동시성 처리 압도적, SSE 연결 수천 개도 가볍게 |
| **프레임워크** | Fiber | Express-like API, 빠른 적응 |
| **DB/캐시** | 동일 | PostgreSQL + TimescaleDB + Redis |

**장점:** 낮은 메모리, SSE 동시 연결에 강함  
**단점:** 프론트와 언어 분리, 타입 공유 불가

---

### 공통 인프라 구성

```
클라이언트 (Next.js)
      ↓
  Nginx (리버스 프록시 + 정적 캐시)
      ↓
  API 서버 (Fastify or Go)
    ↙        ↘
PostgreSQL   Redis
(TimescaleDB)  (캐시 + pub/sub)
```

---

### 데이터 흐름 설계

**실시간 피드 (SSE)**

```
드라이빙 데이터 수신
      ↓
  API 서버 → Redis PUBLISH "feed"
                ↓
  SSE 핸들러 → Redis SUBSCRIBE → 클라이언트에 스트리밍
```

**랭킹 캐시 전략**

```
GET /leaderboard/weekly
      ↓
Redis에 캐시 있음? → 즉시 반환 (TTL: 60초)
      ↓ 없음
PostgreSQL 집계 쿼리 → Redis에 저장 → 반환
```

---

### DB 테이블 구조 (핵심)

```sql
-- 운행 기록
trips (id, driver_id, vehicle, city, km, amo, created_at)

-- 토큰 가격 (TimescaleDB hypertable)
token_prices (ts, open, high, low, close, volume)

-- 데이터셋
datasets (id, title, region, brand, km_total, participants, verified, created_at)

-- 문의
inquiries (id, email, company, data_type, message, created_at)
```

---

### 최종 추천

| 상황 | 추천 |
|------|------|
| 팀이 JS/TS 위주 | Option A (Fastify + PostgreSQL + Redis) |
| 실시간 연결 수천 개 이상 예상 | Option B (Go + 동일 DB) |
| 혼자 빠르게 MVP | Next.js API Routes + Supabase (PostgreSQL as a service) |

**Option A로 시작하고 트래픽 보고 Go 전환 여부를 결정하는 게 현실적. PostgreSQL + TimescaleDB + Redis 조합은 어느 쪽이든 그대로 유지됨.**
