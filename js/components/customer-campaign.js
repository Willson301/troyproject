// 고객 캠페인 관리 JavaScript (대시보드 로더용)

function showQuickRegisterModal() {
  const m = document.getElementById("quickRegisterModal");
  if (m) m.style.display = "block";
}

function hideQuickRegisterModal() {
  const m = document.getElementById("quickRegisterModal");
  if (m) m.style.display = "none";
}

function submitQuickRegister(e) {
  e.preventDefault();
  alert("간편 등록이 접수되었습니다.");
  hideQuickRegisterModal();
}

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

// 초기화 훅 (필요 시 확장)
function initCustomerCampaign() {
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        applySearch();
      }
    });
  }

  const modal = document.getElementById("quickRegisterModal");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        hideQuickRegisterModal();
      }
    });
  }
}

// 전역 노출 (inline 핸들러/로더에서 접근 가능)
window.showQuickRegisterModal = showQuickRegisterModal;
window.hideQuickRegisterModal = hideQuickRegisterModal;
window.submitQuickRegister = submitQuickRegister;
window.applySearch = applySearch;
window.resetSearch = resetSearch;
window.initCustomerCampaign = initCustomerCampaign;
