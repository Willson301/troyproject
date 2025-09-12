/**
 * 파일: js/notice-board.js
 * 목적: 공지사항 페이지 상호작용 제어 (검색/필터/페이지네이션/상세보기)
 */

// 공지사항 상세보기 (기존 함수)
function openNotice(id) {
  alert(`공지사항 ${id}번을 확인합니다. (상세 페이지는 준비 중입니다.)`);
}

// 페이지네이션 버튼 이벤트 처리
document.querySelectorAll(".page-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    if (!this.disabled && !this.classList.contains("active")) {
      document.querySelector(".page-btn.active").classList.remove("active");
      this.classList.add("active");
    }
  });
});

// ===== 인라인에서 분리된 스크립트 =====

// 공지사항 상세보기 (새 함수)
function openNoticeDetail(id) {
  alert(`공지사항 상세보기 (ID: ${id})`);
}

// 검색어 및 카테고리 필터 적용
function applyFilters() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const categoryFilter = document.getElementById("categoryFilter").value;
  console.log("검색어:", searchTerm, "카테고리:", categoryFilter);
}

// 검색 필터 초기화
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("categoryFilter").value = "all";
}

// 대시보드로 이동
function goToHome() {
  window.location.href = "agency-dashboard.html";
}

// 캠페인 생성 페이지로 이동
function showCampaignCreate() {
  window.location.href = "campaign-create.html";
}

// 서비스 소개 모달 표시
function showServiceInfo() {
  alert("서비스 소개 기능은 준비 중입니다.");
}

// 페이지 로드 시 이벤트 리스너 등록
document.addEventListener("DOMContentLoaded", function () {
  // 검색 입력창 엔터키 이벤트
  document
    .getElementById("searchInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        applyFilters();
      }
    });

  // 카테고리 필터 변경 이벤트
  document
    .getElementById("categoryFilter")
    .addEventListener("change", applyFilters);
});
