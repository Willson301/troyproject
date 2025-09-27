# Troy 프로젝트 CSS → Figma 변환 가이드

## 1. Figma 플러그인 사용 방법 (추천)

### 단계 1: html.to.design 플러그인 설치
1. Figma 실행 → Plugins → Browse all plugins
2. "html.to.design" 검색 후 설치
3. 또는 "Figma to HTML" 플러그인 사용

### 단계 2: 컴포넌트별로 변환
각 HTML 파일과 CSS를 조합해서 변환:

#### 주요 컴포넌트들:
- `admin-dashboard.css` + `admin-dashboard.html` → Admin Dashboard
- `customer-dashboard.css` + `customer-dashboard.html` → Customer Dashboard
- `campaign-management.css` + `campaign-management.html` → Campaign Management
- `member-approval.css` + `member-approval.html` → Member Approval

## 2. 현재 디자인 시스템 요소 정리

### 색상 팔레트:
```css
/* Primary Blue */
#255ffe (메인 브랜드 컬러)

/* Grays */
#1e293b (다크 텍스트)
#64748b (서브 텍스트)
#f8fafc (배경)
#e2e8f0 (보더)

/* Gradients */
linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) /* 배경 */
linear-gradient(135deg, #667eea 0%, #764ba2 100%) /* 버튼 */
```

### 타이포그래피:
```css
/* 폰트 패밀리 */
"Montserrat", "Pretendard", "Inter" (섞여서 사용 중)

/* 폰트 크기 */
32px - 메인 타이틀 (font-weight: 800)
28px - 섹션 타이틀 (font-weight: 700)
16px - 서브타이틀 (font-weight: 500)
14px - 레이블 (font-weight: 600)
```

### 간격 시스템:
```css
/* 패딩/마진 */
8px, 16px, 24px, 32px, 40px (8px 배수)

/* 보더 레디우스 */
12px, 16px (카드/모달)
6px (버튼)
```

## 3. 실행 방법

### Option A: 자동 변환 (빠름)
1. 각 HTML 파일을 브라우저에서 열기
2. html.to.design 플러그인으로 전체 페이지 스크린샷
3. Figma에서 자동으로 레이어 분리

### Option B: 수동 디자인 시스템 구축 (정확함)
1. Figma에서 새 파일 생성
2. 색상 팔레트 먼저 정의
3. 타이포그래피 스타일 정의
4. 컴포넌트별로 수동 재생성

## 4. 개선 포인트 (밋밋한 디자인 해결)

### 색상 개선:
- 단조로운 파란색 → 그라디언트나 보조 색상 추가
- 카드에 다양한 컬러 accent 적용

### 여백/레이아웃 개선:
- 현재: 고정적인 그리드 → 비대칭 레이아웃 시도
- 카드 간격 늘리고 그림자 강화

### 시각적 요소 추가:
- 아이콘 시스템 통일 (Lucide, Heroicons 등)
- 일러스트레이션/이미지 추가
- 마이크로 인터랙션 효과

## 5. 파일 별 우선순위

1. **고우선순위**: admin-dashboard, customer-dashboard (메인 화면)
2. **중우선순위**: campaign-management, member-approval
3. **저우선순위**: 기타 서브 페이지들