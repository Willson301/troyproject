function applyFilters() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const serviceFilter = document.getElementById("serviceFilter").value;
  const statusFilter = document.getElementById("statusFilter").value;

  // 실제로는 서버에 필터 요청을 보내야 함
  console.log("필터 적용:", { searchTerm, serviceFilter, statusFilter });

  // 여기서는 간단한 알림으로 대체
  alert("필터가 적용되었습니다.");
}

function resetFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("serviceFilter").value = "all";
  document.getElementById("statusFilter").value = "all";

  // 실제로는 서버에 초기화 요청을 보내야 함
  console.log("필터 초기화");
  alert("필터가 초기화되었습니다.");
}

function exportPayments() {
  // 실제로는 서버에서 엑셀 파일을 생성하고 다운로드해야 함
  console.log("결제내역 내보내기");
  alert("결제내역을 엑셀 파일로 다운로드합니다.");
}

function initCustomerPaymentHistory() {
  // 검색 입력 필드에서 Enter 키 이벤트 처리
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        applyFilters();
      }
    });
  }

  // 페이지네이션 버튼 이벤트 처리
  const pageBtns = document.querySelectorAll(".page-btn");
  pageBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      if (this.disabled) return;

      // 활성 페이지 변경
      pageBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // 실제로는 서버에서 해당 페이지 데이터를 가져와야 함
      console.log("페이지 변경:", this.textContent);
    });
  });
}

// 전역 노출
window.applyFilters = applyFilters;
window.resetFilters = resetFilters;
window.exportPayments = exportPayments;
window.initCustomerPaymentHistory = initCustomerPaymentHistory;
