// TROY 로고 클릭 시 홈으로 이동 (로그인 상태 유지)
function goToHome() {
    // 서비스 콘텐츠가 열려있으면 메인으로 돌아가기
    if (document.getElementById('service-content').style.display === 'block') {
        showMainContent();
    }
}

// 공지사항 페이지로 이동
function showNoticeBoard() {
    window.location.href = 'notice-board.html';
}

// 서비스 소개 콘텐츠 표시
function showServiceContent() {
    // 메인 콘텐츠 숨기기
    document.querySelector('.stats-grid').style.display = 'none';
    document.querySelector('.search-section').style.display = 'none';
    document.getElementById('main-content').style.display = 'none';
    
    // 서비스 콘텐츠 표시
    document.getElementById('service-content').style.display = 'block';
}

// 메인 대시보드로 돌아가기
function showMainContent() {
    // 서비스 콘텐츠 숨기기
    document.getElementById('service-content').style.display = 'none';
    
    // 메인 콘텐츠 표시
    document.querySelector('.stats-grid').style.display = 'grid';
    document.querySelector('.search-section').style.display = 'block';
    document.getElementById('main-content').style.display = 'flex';
}

// 서비스 탭 전환
function switchService(serviceName, event) {
    // 탭 활성화 상태 변경
    document.querySelectorAll(".service-tab").forEach((tab) => {
        tab.classList.remove("active");
        tab.style.color = "#9ca3af";
        tab.style.borderBottom = "2px solid transparent";
    });
    
    // 클릭된 탭 활성화
    const clickedTab = event.target;
    clickedTab.classList.add("active");
    clickedTab.style.color = "#374151";
    clickedTab.style.borderBottom = "2px solid #3b82f6";

    // 콘텐츠 섹션 변경
    document.querySelectorAll(".service-content-section").forEach((section) => {
        section.style.display = "none";
    });
    document.getElementById(serviceName).style.display = "block";
}

// 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
    // 로그아웃 기능
    document.querySelector('.logout').addEventListener('click', function() {
        if (confirm('로그아웃하시겠습니까?')) {
            window.location.href = 'index.html';
        }
    });

    // 새 파트너십 등록 버튼
    document.querySelector('.new-campaign-btn').addEventListener('click', function() {
        showServiceContent();
    });

    // 메뉴 아이템 클릭 이벤트
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function() {
            // 서비스 소개는 onclick으로 처리되므로 이벤트 리스너 제외
            if (this.textContent.trim() === '서비스 소개') {
                return;
            }
            document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 액션 버튼 클릭 이벤트
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showServiceContent();
        });
    });

    // 채팅 상담 버튼
    document.querySelector('.chat-button').addEventListener('click', function() {
        showServiceContent();
    });
});
