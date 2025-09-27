// 파트너사 상세보기 함수
function viewPartnerDetail(partnerName) {
  alert(`${partnerName} 파트너사의 상세 정보를 확인합니다.`);
  // 여기에 실제 상세보기 로직 추가
  console.log(`${partnerName} 상세보기 페이지로 이동`);
}

// 파트너사 정산 처리 함수
function processSettlement(partnerName) {
  if (confirm(`${partnerName} 파트너사의 정산을 처리하시겠습니까?`)) {
    alert(`${partnerName} 파트너사의 정산이 처리되었습니다.`);
    // 여기에 실제 정산 로직 추가
    console.log(`${partnerName} 정산 처리 완료`);
  }
}

// 파트너사 승인 함수
function approvePartner(partnerName) {
  if (confirm(`${partnerName} 파트너사를 승인하시겠습니까?`)) {
    alert(`${partnerName} 파트너사가 승인되었습니다.`);
    // 여기에 실제 승인 로직 추가
    updatePartnerStatus(partnerName, "approved");
  }
}

// 파트너사 거절 함수
function rejectPartner(partnerName) {
  if (confirm(`${partnerName} 파트너사를 거절하시겠습니까?`)) {
    alert(`${partnerName} 파트너사가 거절되었습니다.`);
    // 여기에 실제 거절 로직 추가
    updatePartnerStatus(partnerName, "rejected");
  }
}

// 파트너사 상태 업데이트 함수
function updatePartnerStatus(partnerName, status) {
  // 실제 구현에서는 서버로 상태 업데이트 요청을 보내야 함
  console.log(`${partnerName} 상태가 ${status}로 변경되었습니다.`);

  // UI 업데이트
  const cards = document.querySelectorAll(".partner-card");
  cards.forEach((card) => {
    const nameElement = card.querySelector(".partner-name");
    if (nameElement && nameElement.textContent === partnerName) {
      const statusBadge = card.querySelector(".status-badge");
      if (status === "approved") {
        statusBadge.textContent = "활성";
        statusBadge.className = "status-badge status-active";

        // 버튼도 변경
        const buttons = card.querySelectorAll("button");
        if (buttons.length >= 2) {
          buttons[0].textContent = "상세보기";
          buttons[0].className = "detail-btn";
          buttons[0].onclick = () => viewPartnerDetail(partnerName);
          buttons[1].textContent = "정산";
          buttons[1].className = "settlement-btn";
          buttons[1].onclick = () => processSettlement(partnerName);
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

// 파트너사 관리 컴포넌트 초기화
function initPartnerManagementComponent() {
  console.log("파트너사 관리 컴포넌트 초기화");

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
      const cards = document.querySelectorAll(".partner-card");

      cards.forEach((card) => {
        const partnerName = card
          .querySelector(".partner-name")
          .textContent.toLowerCase();
        const partnerId = card
          .querySelector(".partner-id")
          .textContent.toLowerCase();

        if (
          partnerName.includes(searchTerm) ||
          partnerId.includes(searchTerm)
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
      const cards = document.querySelectorAll(".partner-card");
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
  const cards = document.querySelectorAll(".partner-card");

  cards.forEach((card) => {
    const statusBadge = card.querySelector(".status-badge");
    let shouldShow = false;

    if (status === "all") {
      shouldShow = true;
    } else if (status === "active") {
      shouldShow = statusBadge.textContent === "활성";
    } else if (status === "pending") {
      shouldShow = statusBadge.textContent === "검토중";
    } else if (status === "inactive") {
      shouldShow =
        statusBadge.textContent === "비활성" ||
        statusBadge.textContent === "거절됨";
    }

    card.style.display = shouldShow ? "flex" : "none";
  });
}

// 통계 업데이트
function updateStatistics() {
  const cards = document.querySelectorAll(".partner-card");
  const stats = {
    total: cards.length,
    active: 0,
    pending: 0,
    inactive: 0,
  };

  cards.forEach((card) => {
    const statusBadge = card.querySelector(".status-badge");
    if (statusBadge) {
      const status = statusBadge.textContent;
      if (status === "활성") {
        stats.active++;
      } else if (status === "검토중") {
        stats.pending++;
      } else if (status === "비활성" || status === "거절됨") {
        stats.inactive++;
      }
    }
  });

  // 통계 카드 업데이트
  const totalCount = document.getElementById("total-count");
  const activeCount = document.getElementById("active-count");
  const pendingCount = document.getElementById("pending-count");
  const inactiveCount = document.getElementById("inactive-count");

  if (totalCount) totalCount.textContent = stats.total;
  if (activeCount) activeCount.textContent = stats.active;
  if (pendingCount) pendingCount.textContent = stats.pending;
  if (inactiveCount) inactiveCount.textContent = stats.inactive;
}

// 검색 기능
function initSearchFunctionality() {
  const searchBtn = document.getElementById("search-btn");
  const resetBtn = document.getElementById("reset-btn");
  const searchInput = document.getElementById("search-input");

  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      const searchTerm = searchInput.value.toLowerCase();
      const cards = document.querySelectorAll(".partner-card");

      cards.forEach((card) => {
        const nameElement = card.querySelector(".partner-name");
        const idElement = card.querySelector(".partner-id");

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
      const cards = document.querySelectorAll(".partner-card");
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
window.viewPartnerDetail = viewPartnerDetail;
window.processSettlement = processSettlement;
window.approvePartner = approvePartner;
window.rejectPartner = rejectPartner;
window.initPartnerManagementComponent = initPartnerManagementComponent;
