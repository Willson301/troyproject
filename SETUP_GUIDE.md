# Troy Platform 인증 시스템 설정 가이드

## 1. Supabase 프로젝트 설정

### 1.1 Supabase 계정 생성 및 프로젝트 생성
1. [Supabase](https://supabase.com) 웹사이트에 가서 계정을 생성합니다.
2. 새 프로젝트를 생성합니다.
3. 프로젝트가 생성되면 다음 정보를 확인합니다:
   - Project URL
   - API Keys (anon/public key와 service_role key)

### 1.2 데이터베이스 스키마 설정
1. Supabase 대시보드에서 "SQL Editor"로 이동합니다.
2. `database-schema.sql` 파일의 내용을 복사하여 실행합니다.
3. 모든 테이블과 뷰가 정상적으로 생성되었는지 확인합니다.

### 1.3 Auth 설정
1. Authentication > Settings로 이동합니다.
2. "Enable email confirmations"을 비활성화하거나 이메일 확인 설정을 구성합니다.
3. Site URL을 `http://localhost:8080`으로 설정합니다.

## 2. 환경 변수 설정

### 2.1 .env 파일 생성
프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 입력합니다:

```env
# Supabase Configuration
SUPABASE_URL=your-supabase-project-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# JWT Configuration
JWT_SECRET=your-jwt-secret-key-minimum-32-characters

# Server Configuration
PORT=8080
NODE_ENV=development
```

### 2.2 값 입력 방법
- `SUPABASE_URL`: Supabase 대시보드의 Settings > API에서 확인
- `SUPABASE_ANON_KEY`: Supabase 대시보드의 Settings > API에서 확인
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase 대시보드의 Settings > API에서 확인
- `JWT_SECRET`: 보안을 위해 최소 32자 이상의 랜덤 문자열 사용

## 3. 프로젝트 실행

### 3.1 의존성 설치
```bash
npm install
```

### 3.2 서버 시작
```bash
# 개발 모드 (nodemon 사용)
npm run dev

# 또는 일반 모드
npm start
```

### 3.3 접속 확인
브라우저에서 `http://localhost:8080`으로 접속하여 확인합니다.

## 4. 사용 방법

### 4.1 회원가입
- 광고주: `/html/register-select.html` → 온라인 커머스 고객사 선택
- 대행사: `/html/register-select.html` → 광고 대행사 선택
- 파트너: `/html/register-select.html` → 파트너 코드로 이용하기 선택

### 4.2 로그인
- `/html/troy-login.html`에서 아이디와 비밀번호로 로그인

### 4.3 API 엔드포인트
- `POST /api/auth/signup` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/auth/profile` - 사용자 프로필 조회 (인증 필요)
- `POST /api/auth/logout` - 로그아웃 (인증 필요)

## 5. 테스트 계정

개발/테스트를 위해 다음과 같이 계정을 생성할 수 있습니다:

### 광고주 계정
- 사업자등록번호: 123-45-67890
- 아이디: advertiser1
- 비밀번호: test1234
- 이메일: advertiser@test.com

### 대행사 계정
- 아이디: agency1
- 비밀번호: test1234
- 이메일: agency@test.com

### 파트너 계정
- 파트너 코드: PARTNER2024
- 아이디: partner1
- 비밀번호: test1234
- 이메일: partner@test.com

## 6. 보안 고려사항

- JWT_SECRET은 프로덕션에서 반드시 강력한 값으로 설정
- Supabase RLS(Row Level Security) 정책이 활성화되어 있음
- 비밀번호는 Supabase Auth를 통해 안전하게 해시화됨
- 토큰 만료 시간은 24시간으로 설정됨

## 7. 문제 해결

### 데이터베이스 연결 오류
- `.env` 파일의 Supabase 설정 확인
- Supabase 프로젝트가 활성화되어 있는지 확인

### 로그인/회원가입 실패
- 브라우저 개발자 도구에서 네트워크 탭 확인
- 서버 콘솔에서 에러 로그 확인
- Supabase 대시보드에서 Auth 로그 확인

### 토큰 관련 문제
- localStorage에서 토큰 확인
- JWT_SECRET 설정 확인
- 토큰 만료 시간 확인