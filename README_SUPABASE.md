# Supabase DB 구현 기획안

## 목표/원칙

- Supabase Auth로 이메일+비밀번호 인증
- 앱 데이터는 프로젝트 Postgres에 테이블 분리
- RLS로 “본인 데이터만 접근” 기본, Admin만 전체 접근
- 필수 인덱스/제약조건으로 데이터 정합성과 성능 확보

## DB가 필요한 부분(코드/페이지 기준)

- 인증/가입: `index.html`, `register.html`, `agency-register.html`, `partner-register.html`
- 파트너 코드 발급/사용: `admin-dashboard.html`(메뉴 추가), `partner-register.html`(코드 입력)
- 공지사항: notice-board 컴포넌트(관리/조회)
- 1:1 문의: 고객지원/관리 페이지
- 캠페인: 생성/승인/참여(여러 컴포넌트/대시보드에 존재)
- 결제/정산: 결제 내역, 파트너 정산, 매출
- 스케줄: 일정/대시보드
- 알림: 상태 변경/승인 등
- 파일: 캠페인 이미지/문서, 사용자 아바타 등

## 스키마 설계(핵심)

### 사용자/역할

- `user_profiles(id uuid pk ref auth.users, user_type enum[advertiser|agency|partner], username unique, created_at, updated_at)`
- `advertisers/agencies/partners` (각 상세 필드: `business_number`, `company_name/agency_name`, `manager_name`, `phone`, `email`, url류, `created_at`, `updated_at`)

### 파트너 코드(신규)

- `partner_codes(id uuid pk, code varchar(32) unique, memo text, issued_by uuid ref auth.users, is_used boolean default false, used_by uuid ref auth.users, used_at timestamptz, created_at)`

### 공지사항

- `notices(id uuid pk, title, content, pinned boolean, visible boolean, created_by uuid, created_at, updated_at)`

### 1:1 문의

- `tickets(id uuid pk, created_by uuid, assignee uuid, category, title, content, status enum[open|pending|resolved|closed], created_at, updated_at)`
- `ticket_comments(id uuid pk, ticket_id uuid ref tickets, author_id uuid, content, created_at)`

### 캠페인(확장 가능)

- `campaigns(id uuid pk, title, description, campaign_type, budget numeric, status enum[draft|pending|approved|active|completed|cancelled], created_by uuid, approved_by uuid, approved_at, start_date, end_date, requirements jsonb, created_at, updated_at)`
- `campaign_participants(id uuid pk, campaign_id uuid, user_id uuid, role, status, assigned_at, completed_at, notes, unique(campaign_id,user_id,role))`
- `campaign_milestones(id uuid pk, campaign_id uuid, title, description, due_date, status, completed_at, created_at)`

### 결제/정산

- `payments(id uuid pk, campaign_id uuid, payer_id uuid, payee_id uuid, amount numeric, currency, payment_type, method, status, transaction_id, payment_date, created_at, updated_at)`
- `settlements(id uuid pk, user_id uuid, period_start date, period_end date, total_earnings numeric, total_deductions numeric, net_amount numeric, status, payment_id uuid, created_at, updated_at)`

### 스케줄

- `schedules(id uuid pk, title, description, schedule_type, start_datetime, end_datetime, location, attendees jsonb, created_by uuid, status, created_at, updated_at)`

### 알림

- `notifications(id uuid pk, user_id uuid, type, title, message, data jsonb, is_read boolean, read_at, created_at)`
- `notification_settings(id uuid pk, user_id uuid, email_enabled, push_enabled, sms_enabled, types jsonb, created_at, updated_at)`

### 파일

- `file_uploads(id uuid pk, user_id uuid, filename, original_filename, file_path, file_size, mime_type, upload_type, related_id uuid, created_at)`

## 파트너 코드 사용 흐름

- 관리자: `admin-dashboard` “파트너사 코드 발급” → 서버 API에서 `partner_codes.code` 생성/저장
- 파트너 가입: `partner-register`에서 `partner_code` 입력 → 서버가 `partner_codes`에서 유효성 검사/1회성 사용 처리(`used_by`, `used_at` 업데이트)

## RLS 정책 요약

- `user_profiles/advertisers/agencies/partners`: enable RLS
  - `select/update`: `auth.uid() = id`
  - `insert`: `with check (auth.uid() = id)` — SERVICE_ROLE 사용 시 불필요
- `notices`: 기본 공개 공지 select 허용, 작성/수정은 관리자만
- `tickets`: 작성자/담당자만 select/update, 코멘트는 작성자/담당자
- `campaigns`: `created_by`/참여자 select, 승인/수정은 권한자
- `payments/settlements`: 본인 관련만 select
- `schedules`: 작성자/참여자 select
- `notifications`: `user_id = auth.uid()`

### 관리자 접근

- SERVICE_ROLE 키를 서버에서 사용하거나, 관리자 그룹/claim으로 별도 policy 허용

## 인덱스(대표)

- `user_profiles(username)`, `user_profiles(user_type)`
- `advertisers(business_number)`, `agencies(business_number)`, `partners(partner_code)`
- `partner_codes(code, is_used)`
- `notices(created_at desc, pinned)`
- `tickets(status, created_at)`, `ticket_comments(ticket_id, created_at)`
- `campaigns(status, created_by, created_at)`, `campaign_participants(campaign_id, user_id)`
- `payments(status, payer_id, payee_id, created_at)`
- `settlements(user_id, period_start, period_end)`
- `schedules(created_by, start_datetime)`
- `notifications(user_id, is_read, created_at)`

## 트리거/함수

- 공통 `updated_at` 자동 갱신 트리거
- 캠페인 상태 변경 시 알림 생성 함수(optional)
- 정산 계산 배치(뷰/함수) optional

## API 매핑(서버)

### 인증

- `POST /api/auth/signup` (advertiser/agency/partner 분기)
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `POST /api/auth/logout`

### 파트너 코드(신규)

- `POST /api/partner-codes/issue {memo?}` → `{code}`
- `POST /api/partner-codes/verify {code}` → `{valid:true/false}`
- `POST /api/partner-codes/consume {code, userId}` → `{ok}`

### 공지사항

- `GET /api/notices?visible=1`
- `POST/PUT/DELETE /api/notices/:id` (관리자)

### 티켓

- `POST /api/tickets`, `GET /api/tickets(my/assigned)`, `POST /api/tickets/:id/comments`

### 기타

- 캠페인, 결제/정산, 스케줄, 알림 등은 단계적 추가

## 운영 체크리스트

- Auth Providers: Email Enabled, (개발) Email confirmations Off
- .env: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`(권장), `JWT_SECRET`, `PORT`
- 서버 재시작 후 `/api/auth/signup` → `auth.users` + 앱 테이블 insert 확인
- RLS: 서비스 롤 사용 시 삽입 문제 없음. ANON만 사용 시 insert 정책 추가 필요

## 바로 적용 권장 우선순위(MVP)

1. 현재 가입/로그인 스키마 + 파트너 코드 테이블(`partner_codes`) 추가
2. 파트너 코드 발급/검증/소비 API 3종
3. 공지사항(`notices`) CRUD + 공개 정책
4. 1:1 문의(`tickets`, `ticket_comments`) 기본 CRUD
5. 이후 캠페인/결제/정산/스케줄/알림 테이블 순차 도입

---

필요하시면 `partner_codes` 테이블/정책/간단 API까지 바로 구현해드립니다.
