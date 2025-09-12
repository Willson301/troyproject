# Troy - 인플루언서 마케팅 플랫폼

Troy는 브랜드와 인플루언서를 효과적으로 연결하여 진정성 있는 마케팅 캠페인을 구현하는 플랫폼입니다.

## 📋 프로젝트 개요

- **프로젝트명**: Troy
- **타입**: 웹 기반 인플루언서 마케팅 플랫폼
- **주요 기능**: 관리자 대시보드, 동적 컴포넌트 로딩, 멀티 사용자 지원
- **기술 스택**: HTML5, CSS3, JavaScript (ES6+), Node.js, Express

## 🚀 프로젝트 설정 및 실행

### 1. 저장소 클론

```bash
# GitHub에서 프로젝트 클론
git clone https://github.com/Mukjin/Troy.git

# 프로젝트 디렉토리로 이동
cd Troy

# 0913 브랜치로 전환 (최신 작업 내용)
git checkout 0913
```

### 2. 의존성 설치

```bash
# Node.js 의존성 설치
npm install

# 설치되는 주요 패키지들:
# - express: 웹 서버 프레임워크
# - nodemon: 개발 시 자동 재시작
# - cors: Cross-Origin Resource Sharing 지원
```

### 3. 서버 실행

```bash
# 개발 모드로 서버 실행 (자동 재시작)
npm run dev

# 또는 직접 실행
node server.js
```

서버가 성공적으로 실행되면 다음 메시지가 표시됩니다:

```
Server is running on port 3000
```

### 4. 웹 브라우저에서 접속

```
http://localhost:3000
```

## 📁 프로젝트 구조

```
Troy/
├── html/                          # HTML 페이지들
│   ├── index.html                 # 메인 로그인 페이지
│   ├── admin-dashboard.html       # 관리자 대시보드
│   ├── agency-dashboard.html      # 대행사 대시보드
│   ├── customer-dashboard.html    # 고객사 대시보드
│   ├── partner-dashboard.html     # 파트너사 대시보드
│   └── components/                # 재사용 가능한 컴포넌트들
│       ├── member-approval.html   # 회원사 가입승인
│       ├── campaign-approval.html # 캠페인 승인/반려
│       ├── payment-history.html   # 결제 내역
│       ├── service-intro.html     # 서비스 소개
│       └── ... (기타 컴포넌트들)
├── css/                           # 스타일시트
│   ├── admin-dashboard.css        # 관리자 대시보드 스타일
│   ├── dashboard.css              # 공통 대시보드 스타일
│   └── components/                # 컴포넌트별 스타일
├── js/                            # JavaScript 파일들
│   ├── index.js                   # 메인 로그인 로직
│   ├── admin-dashboard.js         # 관리자 대시보드 로직
│   ├── dashboard-common.js        # 공통 대시보드 기능
│   └── components/                # 컴포넌트별 JavaScript
├── image/                         # 이미지 리소스
├── server.js                      # Express 서버 설정
├── package.json                   # 프로젝트 의존성 및 스크립트
└── README.md                      # 프로젝트 문서
```

## 👥 사용자 역할 및 접근

### 로그인 정보

| 역할     | 아이디   | 비밀번호    | 접근 권한          |
| -------- | -------- | ----------- | ------------------ |
| 관리자   | admin    | admin123    | 전체 시스템 관리   |
| 대행사   | agency   | agency123   | 대행사 전용 기능   |
| 고객사   | customer | customer123 | 고객사 전용 기능   |
| 파트너사 | partner  | partner123  | 파트너사 전용 기능 |

### 주요 기능별 접근

#### 관리자 대시보드

- 회원사 가입승인
- 파트너사 관리
- 대행사 관리
- 고객사 관리
- 캠페인 승인/반려
- 결제 내역 관리
- 스케줄 관리
- 서비스 소개
- 1:1 문의 처리
- 완료마감 관리
- 파트너사 정산
- 매출 내역

#### 대행사 대시보드

- 캠페인 생성 및 관리
- 인플루언서 매칭
- 성과 분석

#### 고객사 대시보드

- 캠페인 신청
- 진행 현황 확인
- 결과 리포트

#### 파트너사 대시보드

- 캠페인 참여
- 수익 관리
- 프로필 관리

## 🔧 개발 환경 설정

### 필수 요구사항

- **Node.js**: v14.0.0 이상
- **npm**: v6.0.0 이상
- **웹 브라우저**: Chrome, Firefox, Safari, Edge (최신 버전)

### 권장 개발 도구

- **코드 에디터**: Visual Studio Code
- **Git 클라이언트**: Git Bash, GitHub Desktop
- **브라우저 개발자 도구**: F12 키로 접근

## 🛠️ 주요 기능 설명

### 동적 컴포넌트 로딩 시스템

Troy는 모듈화된 컴포넌트 시스템을 사용합니다:

```javascript
// 컴포넌트 로딩 예시
function loadMemberApproval() {
  // HTML, CSS, JS를 동적으로 로드
  // 메인 콘텐츠 영역에 컴포넌트 삽입
}
```

### 반응형 디자인

- 모바일, 태블릿, 데스크톱 지원
- CSS Grid 및 Flexbox 활용
- 최소 해상도: 320px

### 실시간 업데이트

- 캠페인 상태 실시간 반영
- 알림 시스템
- 자동 새로고침 기능

## 🐛 문제 해결

### 자주 발생하는 문제들

#### 1. 서버 실행 오류

```bash
# 포트 3000이 이미 사용 중인 경우
Error: listen EADDRINUSE :::3000

# 해결 방법: 다른 포트 사용
PORT=3001 node server.js
```

#### 2. 의존성 설치 오류

```bash
# npm 캐시 정리
npm cache clean --force

# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

#### 3. Git 브랜치 문제

```bash
# 0913 브랜치가 보이지 않는 경우
git fetch origin
git checkout -b 0913 origin/0913
```

#### 4. 컴포넌트 로딩 실패

- 브라우저 개발자 도구에서 네트워크 탭 확인
- 파일 경로가 올바른지 확인
- 서버가 정상 실행 중인지 확인

## 📝 개발 가이드라인

### 코드 스타일

- **HTML**: 시맨틱 태그 사용, 접근성 고려
- **CSS**: BEM 방법론 적용, 모바일 퍼스트
- **JavaScript**: ES6+ 문법 사용, 함수형 프로그래밍 선호

### 파일 명명 규칙

- **HTML**: kebab-case (예: `member-approval.html`)
- **CSS**: kebab-case (예: `member-approval.css`)
- **JavaScript**: kebab-case (예: `member-approval.js`)

### 컴포넌트 개발

새로운 컴포넌트를 추가할 때:

1. `html/components/` 디렉토리에 HTML 파일 생성
2. `css/` 디렉토리에 CSS 파일 생성
3. `js/components/` 디렉토리에 JavaScript 파일 생성
4. `dashboard-common.js`에 로딩 함수 추가
5. 대시보드 HTML에 메뉴 항목 추가

## 🔄 업데이트 및 배포

### 코드 업데이트

```bash
# 최신 변경사항 가져오기
git pull origin 0913

# 의존성 업데이트 확인
npm update
```

### 새로운 기능 추가

```bash
# 새 브랜치 생성
git checkout -b feature/new-feature

# 작업 완료 후 커밋
git add .
git commit -m "Add new feature"

# 브랜치 푸시
git push origin feature/new-feature
```

## 📞 지원 및 문의

- **GitHub Issues**: 버그 리포트 및 기능 요청
- **이메일**: 프로젝트 관련 문의
- **문서**: 이 README 파일 참조

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

---

**마지막 업데이트**: 2024년 9월 13일  
**버전**: 1.0.0  
**개발자**: Mukjin
