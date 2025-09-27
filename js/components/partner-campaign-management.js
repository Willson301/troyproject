function applySearch() {
  const input = document.querySelector(".search-input");
  const keyword = (input?.value || "").trim().toLowerCase();
  const items = document.querySelectorAll(".campaign-item");
  items.forEach((item) => {
    const text = item.textContent?.toLowerCase() || "";
    item.style.display = keyword && !text.includes(keyword) ? "none" : "";
  });
}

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

function bindPartnerCampaignManagementEvents() {
  const searchBtn = document.querySelector(".search-btn");
  const resetBtn = document.querySelector(".reset-btn");
  searchBtn?.addEventListener("click", applySearch);
  resetBtn?.addEventListener("click", resetSearch);
}

// 전역 함수 설정
window.applySearch = applySearch;
window.resetSearch = resetSearch;
window.showQuickRegisterModal = showQuickRegisterModal;
window.hideQuickRegisterModal = hideQuickRegisterModal;
window.submitQuickRegister = submitQuickRegister;

document.addEventListener("DOMContentLoaded", function () {
  // 이벤트 바인딩만 수행 (자동 로드는 dashboard-common.js에서 처리)
  bindPartnerCampaignManagementEvents();
});
