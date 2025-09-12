// 고객사 상세보기 함수
function viewCustomerDetail(customerName) {
  alert(`${customerName} 고객사의 상세 정보를 확인합니다.`);
  // 여기에 실제 상세보기 로직 추가
  console.log(`${customerName} 상세보기 페이지로 이동`);
}

// 고객사 관리 함수
function manageCustomer(customerName) {
  alert(`${customerName} 고객사를 관리합니다.`);
  // 여기에 실제 관리 로직 추가
  console.log(`${customerName} 관리 페이지로 이동`);
}

// 고객사 승인 함수
function approveCustomer(customerName) {
  if (confirm(`${customerName} 고객사를 승인하시겠습니까?`)) {
    alert(`${customerName} 고객사가 승인되었습니다.`);
    // 여기에 실제 승인 로직 추가
    updateCustomerStatus(customerName, "approved");
  }
}

// 고객사 거절 함수
function rejectCustomer(customerName) {
  if (confirm(`${customerName} 고객사를 거절하시겠습니까?`)) {
    alert(`${customerName} 고객사가 거절되었습니다.`);
    // 여기에 실제 거절 로직 추가
    updateCustomerStatus(customerName, "rejected");
  }
}

// 고객사 상태 업데이트 함수
function updateCustomerStatus(customerName, status) {
  // 실제 구현에서는 서버로 상태 업데이트 요청을 보내야 함
  console.log(`${customerName} 상태가 ${status}로 변경되었습니다.`);

  // UI 업데이트
  const cards = document.querySelectorAll(".customer-card");
  cards.forEach((card) => {
    const nameElement = card.querySelector(".customer-name");
    if (nameElement && nameElement.textContent === customerName) {
      const statusBadge = card.querySelector(".status-badge");
      if (status === "approved") {
        statusBadge.textContent = "활성";
        statusBadge.className = "status-badge status-active";

        // 버튼도 변경
        const buttons = card.querySelectorAll("button");
        if (buttons.length >= 2) {
          buttons[0].textContent = "상세보기";
          buttons[0].className = "detail-btn";
          buttons[0].onclick = () => viewCustomerDetail(customerName);
          buttons[1].textContent = "관리";
          buttons[1].className = "manage-btn";
          buttons[1].onclick = () => manageCustomer(customerName);
        }
      } else if (status === "rejected") {
        statusBadge.textContent = "거절됨";
        statusBadge.className = "status-badge";
        statusBadge.style.background = "#fee2e2";
        statusBadge.style.color = "#dc2626";
      }
    }
  });
}

// 고객사 관리 컴포넌트 초기화
function initCustomerManagementComponent() {
  console.log("고객사 관리 컴포넌트 초기화");

  // 검색 기능 초기화
  initSearchFunctionality();

  // 통계 카드 이벤트 초기화
  initStatsCardEvents();

  // 초기 통계 업데이트
  updateStatistics();
}

// 검색 기능 초기화
function initSearchFunctionality() {
  const searchBtn = document.getElementById("search-btn");
  const resetBtn = document.getElementById("reset-btn");
  const searchInput = document.getElementById("search-input");

  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      const searchTerm = searchInput.value.toLowerCase();
      const cards = document.querySelectorAll(".customer-card");

      cards.forEach((card) => {
        const customerName = card
          .querySelector(".customer-name")
          .textContent.toLowerCase();
        const customerId = card
          .querySelector(".customer-id")
          .textContent.toLowerCase();

        if (
          customerName.includes(searchTerm) ||
          customerId.includes(searchTerm)
        ) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      searchInput.value = "";
      const cards = document.querySelectorAll(".customer-card");
      cards.forEach((card) => {
        card.style.display = "flex";
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        searchBtn.click();
      }
    });
  }
}

// 통계 카드 클릭 이벤트
function initStatsCardEvents() {
  const statCards = document.querySelectorAll(".stat-card");

  statCards.forEach((card) => {
    card.addEventListener("click", function () {
      const status = this.getAttribute("data-status");
      filterByStatus(status);
    });
  });
}

// 상태별 필터링
function filterByStatus(status) {
  const cards = document.querySelectorAll(".customer-card");

  cards.forEach((card) => {
    const statusBadge = card.querySelector(".status-badge");
    let shouldShow = false;

    if (status === "all") {
      shouldShow = true;
    } else if (status === "active") {
      shouldShow = statusBadge.textContent === "활성";
    } else if (status === "pending") {
      shouldShow = statusBadge.textContent === "승인대기";
    } else if (status === "campaign") {
      // 진행중 캠페인 기준은 예시로 전체에서 표시
      shouldShow = true;
    }

    card.style.display = shouldShow ? "flex" : "none";
  });
}

// 통계 업데이트
function updateStatistics() {
  const cards = document.querySelectorAll(".customer-card");
  const stats = {
    total: cards.length,
    active: 0,
    pending: 0,
    campaign: 28,
  };

  cards.forEach((card) => {
    const statusBadge = card.querySelector(".status-badge");
    if (statusBadge) {
      const status = statusBadge.textContent;
      if (status === "활성") {
        stats.active++;
      } else if (status === "승인대기") {
        stats.pending++;
      }
    }
  });

  // 통계 카드 업데이트
  const totalCount = document.getElementById("total-count");
  const activeCount = document.getElementById("active-count");
  const pendingCount = document.getElementById("pending-count");
  const campaignCount = document.getElementById("campaign-count");

  if (totalCount) totalCount.textContent = stats.total;
  if (activeCount) activeCount.textContent = stats.active;
  if (pendingCount) pendingCount.textContent = stats.pending;
  if (campaignCount) campaignCount.textContent = stats.campaign;
}

// 검색 기능
function initSearchFunctionality() {
  const searchBtn = document.getElementById("search-btn");
  const resetBtn = document.getElementById("reset-btn");
  const searchInput = document.getElementById("search-input");

  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      const searchTerm = searchInput.value.toLowerCase();
      const cards = document.querySelectorAll(".customer-card");

      cards.forEach((card) => {
        const nameElement = card.querySelector(".customer-name");
        const idElement = card.querySelector(".customer-id");

        if (nameElement && idElement) {
          const name = nameElement.textContent.toLowerCase();
          const id = idElement.textContent.toLowerCase();

          if (name.includes(searchTerm) || id.includes(searchTerm)) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        }
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      searchInput.value = "";
      const cards = document.querySelectorAll(".customer-card");
      cards.forEach((card) => {
        card.style.display = "block";
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        searchBtn.click();
      }
    });
  }
}

// 전역 함수로 등록
window.viewCustomerDetail = viewCustomerDetail;
window.manageCustomer = manageCustomer;
window.approveCustomer = approveCustomer;
window.rejectCustomer = rejectCustomer;
window.initCustomerManagementComponent = initCustomerManagementComponent;
