# 이메일 발송 기능 (Resend)

## 개요

[Resend](https://resend.com) SDK를 사용해 문의 이메일을 `d2e@amolabs.io`로 발송합니다.  
현재 두 곳에서 이메일이 발송됩니다.

| 위치 | 경로 | 필드 |
|---|---|---|
| 홈 06/QUESTION 섹션 문의 모달 | `/` | 이름, 이메일, 문의 내용 |
| 데이터 마켓 Custom Request 폼 | `/market` | 이메일, 회사명, 데이터 타입, 상세 내용(기타 선택 시) |

---

## 환경 변수

`.env.local` 파일에 아래 키가 필요합니다.

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
```

- [resend.com/api-keys](https://resend.com/api-keys)에서 발급
- `.env.local`은 Git에 커밋되지 않으므로 배포 환경(Vercel 등)에서는 환경 변수를 별도로 설정해야 합니다

---

## 무료 플랜 사용량 (Free tier)

> 참고: [resend.com/pricing](https://resend.com/pricing)

| 항목 | 한도 |
|---|---|
| 월 발송량 | 3,000건 |
| 일 발송량 | 100건 |
| 도메인 수 | 1개 |
| 데이터 보관 기간 | 30일 |
| 지원 | 티켓 지원만 제공 |

문의 폼 특성상 일 100건을 초과할 가능성은 낮지만, 트래픽이 늘어날 경우 유료 플랜($20/월, 50,000건) 전환을 검토하세요.

---

## 관련 파일

```
app/
  api/
    contact/
      route.ts          # POST 엔드포인트 — 이메일 발송 로직

components/
  common/
    ContactModal.tsx    # 홈 06/QUESTION 섹션 문의 모달 (이름·이메일·내용)
  sections/stats/
    MarketRequestForm.tsx  # 데이터 마켓 Custom Request 폼
```

---

## API 엔드포인트

**`POST /api/contact`**

### 일반 문의 (모달)

```json
{
  "name": "홍길동",
  "email": "user@example.com",
  "message": "문의 내용입니다."
}
```

### 데이터 마켓 요청

```json
{
  "email": "enterprise@company.com",
  "company": "회사명",
  "dataType": "ev-efficiency",
  "otherDetail": "기타 선택 시에만 포함 (선택)"
}
```

**dataType 값:**
- `ev-efficiency` — EV Efficiency Data
- `routing-patterns` — Routing Patterns
- `charging-infra` — Charging Infrastructure
- `battery-health` — Battery Health Insights
- `other` — 기타

### 응답

| 상황 | 응답 |
|---|---|
| 성공 | `200 { "ok": true }` |
| 필수 항목 누락 | `400 { "error": "필수 항목이 누락되었습니다." }` |
| 발송 실패 | `500 { "error": "전송에 실패했습니다." }` |

---

## 발신 주소

현재 `onboarding@resend.dev` (Resend 기본 제공 주소) 사용 중입니다.  
도메인 구매 후 Resend 대시보드에서 도메인 인증 시 아래 부분을 변경하세요.

`app/api/contact/route.ts`

```ts
// 변경 전
from: 'D2E <onboarding@resend.dev>',

// 변경 후 (예시)
from: 'D2E <noreply@d2e.network>',
```

---

## 배포 시 체크리스트

- [ ] Vercel(또는 호스팅) 환경 변수에 `RESEND_API_KEY` 추가
- [ ] 도메인 확정 후 Resend 대시보드에서 도메인 인증
- [ ] `from` 주소를 인증된 도메인으로 변경
