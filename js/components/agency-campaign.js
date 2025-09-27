// Agency Campaign Dashboard JavaScript

// 검색 기능
function applySearch() {
  const input = document.querySelector(".search-input");
  const keyword = (input?.value || "").trim().toLowerCase();
  const items = document.querySelectorAll(".campaign-item");
  items.forEach((item) => {
    const text = item.textContent?.toLowerCase() || "";
    item.style.display = keyword && !text.includes(keyword) ? "none" : "";
  });
}

// 검색 초기화
function resetSearch() {
  const input = document.querySelector(".search-input");
  if (input) input.value = "";
  const items = document.querySelectorAll(".campaign-item");
  items.forEach((item) => (item.style.display = ""));
}

// 간편등록 모달 표시
function showQuickRegisterModal() {
  const modal = document.getElementById("quickRegisterModal");
  if (modal) {
    modal.style.display = "block";
  }
}

// 간편등록 모달 숨김
function hideQuickRegisterModal() {
  const modal = document.getElementById("quickRegisterModal");
  if (modal) {
    modal.style.display = "none";
  }
}

// 간편등록 폼 제출
function submitQuickRegister(event) {
  event.preventDefault();
  alert("간편 캠페인이 등록되었습니다!");
  hideQuickRegisterModal();
}

// 이벤트 바인딩
function bindAgencyCampaignEvents() {
  const searchBtn = document.querySelector(".search-btn");
  const resetBtn = document.querySelector(".reset-btn");

  if (searchBtn) searchBtn.addEventListener("click", applySearch);
  if (resetBtn) resetBtn.addEventListener("click", resetSearch);
}

// 전역 함수 설정
window.applySearch = applySearch;
window.resetSearch = resetSearch;
window.showQuickRegisterModal = showQuickRegisterModal;
window.hideQuickRegisterModal = hideQuickRegisterModal;
window.submitQuickRegister = submitQuickRegister;

// DOM 로드 시 이벤트 바인딩
document.addEventListener("DOMContentLoaded", bindAgencyCampaignEvents);