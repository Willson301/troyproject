/**
 * 파일: js/notice-board-component.js
 * 목적: 공지사항 컴포넌트의 상호작용 제어 (검색/필터/페이지네이션/상세보기)
 *       모든 대시보드에서 공통으로 사용
 */

// 현재 사용자 역할 확인
function getCurrentUserRole() {
  // URL 파라미터나 localStorage에서 역할 정보 가져오기
  const urlParams = new URLSearchParams(window.location.search);
  const role =
    urlParams.get("role") || localStorage.getItem("userRole") || "agency";
  return role;
}

// 관리자 컨트롤 표시/숨김
function toggleAdminControls() {
  const adminControls = document.getElementById("adminControls");
  const userRole = getCurrentUserRole();

  if (adminControls) {
    if (userRole === "admin") {
      adminControls.style.display = "block";
    } else {
      adminControls.style.display = "none";
    }
  }
}

// 공지사항 상세보기
function openNoticeDetail(id) {
  alert(`공지사항 ${id}번을 확인합니다. (상세 페이지는 준비 중입니다.)`);
}

// 검색어 및 카테고리 필터 적용
function applyFilters() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const categoryFilter = document.getElementById("categoryFilter").value;

  console.log("검색어:", searchTerm, "카테고리:", categoryFilter);

  // 실제 구현에서는 서버에 필터 요청을 보내거나 클라이언트에서 필터링
  // 여기서는 간단한 로그만 출력
}

// 검색 필터 초기화
function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("categoryFilter").value = "all";
}

// 페이지네이션 버튼 이벤트 처리
function initPagination() {
  document.querySelectorAll(".page-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      if (!this.disabled && !this.classList.contains("active")) {
        document.querySelector(".page-btn.active").classList.remove("active");
        this.classList.add("active");
      }
    });
  });
}

// 관리자 전용 기능들
function showAddNoticeModal() {
  alert("공지사항 등록 모달을 표시합니다. (구현 예정)");
}

function showNoticeManagement() {
  alert("공지사항 관리 페이지를 표시합니다. (구현 예정)");
}

// 컴포넌트 초기화
function initNoticeBoardComponent() {
  // 관리자 컨트롤 표시/숨김
  toggleAdminControls();

  // 페이지네이션 초기화
  initPagination();

  // 검색 입력창 엔터키 이벤트
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        applyFilters();
      }
    });
  }

  // 카테고리 필터 변경 이벤트
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", applyFilters);
  }
}

// DOM 로드 완료 시 초기화
document.addEventListener("DOMContentLoaded", function () {
  initNoticeBoardComponent();
});

// 동적으로 로드된 경우를 위한 초기화 함수
window.initNoticeBoardComponent = initNoticeBoardComponent;
