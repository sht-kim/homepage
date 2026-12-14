# 신호테크놀로지 홈페이지

Next.js 16(App Router) + Tailwind CSS 4로 만든 회사 홈페이지입니다.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## 내용을 고칠 때

| 바꿀 내용 | 파일 |
|---|---|
| 전화번호, 이메일, 주소, 메뉴 | `lib/site.ts` |
| EG-Icon 모델·사양표, 센서 | `lib/products.ts` |
| 맞춤 개발 범위, 진행 절차 | `lib/custom.ts` |
| 홈 화면 문구 | `components/` 아래 각 섹션 파일 |
| 교육 페이지 | `app/education/page.tsx` |

## 상담 신청 메일 설정

상담 폼은 [Resend](https://resend.com)로 메일을 보냅니다. 아래 값이 없으면 폼은 접수에 실패했다고 알리고, 방문자에게 직접 메일을 쓰도록 안내합니다.

| 환경 변수 | 필수 | 설명 |
|---|---|---|
| `RESEND_API_KEY` | 예 | Resend API 키 |
| `INQUIRY_FROM` | 예 | 보내는 주소. Resend에서 인증한 도메인이어야 합니다. 예: `신호테크놀로지 <web@shinho-tech.co.kr>` |
| `INQUIRY_TO` | 아니요 | 받는 주소. 기본값은 `lib/site.ts`의 이메일 |
