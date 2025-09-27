// 대행사 상세보기 함수
function viewAgencyDetail(agencyName) {
  alert(`${agencyName} 대행사의 상세 정보를 확인합니다.`);
  // 여기에 실제 상세보기 로직 추가
  console.log(`${agencyName} 상세보기 페이지로 이동`);
}

// 클라이언트 관리 함수
function showClientManagement(agencyName, agencyId) {
  alert(`${agencyName} 대행사의 클라이언트 관리 페이지로 이동합니다.`);
  // 여기에 실제 클라이언트 관리 로직 추가
  console.log(`${agencyName} (${agencyId}) 클라이언트 관리 페이지로 이동`);
}

// 대행사 관리 함수
function manageAgency(agencyName) {
  alert(`${agencyName} 대행사를 관리합니다.`);
  // 여기에 실제 관리 로직 추가
  console.log(`${agencyName} 관리 페이지로 이동`);
}

// 대행사 승인 함수
function approveAgency(agencyName) {
  if (confirm(`${agencyName} 대행사를 승인하시겠습니까?`)) {
    alert(`${agencyName} 대행사가 승인되었습니다.`);
    // 여기에 실제 승인 로직 추가
    updateAgencyStatus(agencyName, "approved");
  }
}

// 대행사 거절 함수
function rejectAgency(agencyName) {
  if (confirm(`${agencyName} 대행사를 거절하시겠습니까?`)) {
    alert(`${agencyName} 대행사가 거절되었습니다.`);
    // 여기에 실제 거절 로직 추가
    updateAgencyStatus(agencyName, "rejected");
  }
}

// 대행사 상태 업데이트 함수
function updateAgencyStatus(agencyName, status) {
  // 실제 구현에서는 서버로 상태 업데이트 요청을 보내야 함
  console.log(`${agencyName} 상태가 ${status}로 변경되었습니다.`);

  // UI 업데이트
  const cards = document.querySelectorAll(".agency-card");
  cards.forEach((card) => {
    const nameElement = card.querySelector(".agency-name");
    if (nameElement && nameElement.textContent === agencyName) {
      const statusBadge = card.querySelector(".status-badge");
      if (status === "approved") {
        statusBadge.textContent = "스탠다드";
        statusBadge.className = "status-badge status-standard";

        // 버튼도 변경
        const buttons = card.querySelectorAll("button");
        if (buttons.length >= 2) {
          buttons[0].textContent = "상세보기";
          buttons[0].className = "detail-btn";
          buttons[0].onclick = () => viewAgencyDetail(agencyName);
          buttons[1].textContent = "관리";
          buttons[1].className = "manage-btn";
          buttons[1].onclick = () => manageAgency(agencyName);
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

// 대행사 관리 컴포넌트 초기화
function initAgencyManagementComponent() {
  console.log("대행사 관리 컴포넌트 초기화");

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
      const cards = document.querySelectorAll(".agency-card");

      cards.forEach((card) => {
        const agencyName = card
          .querySelector(".agency-name")
          .textContent.toLowerCase();
        const agencyId = card
          .querySelector(".agency-id")
          .textContent.toLowerCase();

        if (agencyName.includes(searchTerm) || agencyId.includes(searchTerm)) {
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
      const cards = document.querySelectorAll(".agency-card");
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
  const cards = document.querySelectorAll(".agency-card");

  cards.forEach((card) => {
    const statusBadge = card.querySelector(".status-badge");
    let shouldShow = false;

    if (status === "all") {
      shouldShow = true;
    } else if (status === "active") {
      shouldShow =
        statusBadge.textContent === "프리미엄" ||
        statusBadge.textContent === "스탠다드";
    } else if (status === "pending") {
      shouldShow = statusBadge.textContent === "신청중";
    } else if (status === "premium") {
      shouldShow = statusBadge.textContent === "프리미엄";
    }

    card.style.display = shouldShow ? "flex" : "none";
  });
}

// 통계 업데이트
function updateStatistics() {
  const cards = document.querySelectorAll(".agency-card");
  const stats = {
    total: cards.length,
    active: 0,
    pending: 0,
    premium: 0,
  };

  cards.forEach((card) => {
    const statusBadge = card.querySelector(".status-badge");
    if (statusBadge) {
      const status = statusBadge.textContent;
      if (status === "프리미엄" || status === "스탠다드") {
        stats.active++;
      }
      if (status === "신청중") {
        stats.pending++;
      }
      if (status === "프리미엄") {
        stats.premium++;
      }
    }
  });

  // 통계 카드 업데이트
  const totalCount = document.getElementById("total-count");
  const activeCount = document.getElementById("active-count");
  const pendingCount = document.getElementById("pending-count");
  const premiumCount = document.getElementById("premium-count");

  if (totalCount) totalCount.textContent = stats.total;
  if (activeCount) activeCount.textContent = stats.active;
  if (pendingCount) pendingCount.textContent = stats.pending;
  if (premiumCount) premiumCount.textContent = stats.premium;
}

// 검색 기능
function initSearchFunctionality() {
  const searchBtn = document.getElementById("search-btn");
  const resetBtn = document.getElementById("reset-btn");
  const searchInput = document.getElementById("search-input");

  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      const searchTerm = searchInput.value.toLowerCase();
      const cards = document.querySelectorAll(".agency-card");

      cards.forEach((card) => {
        const nameElement = card.querySelector(".agency-name");
        const idElement = card.querySelector(".agency-id");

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
      const cards = document.querySelectorAll(".agency-card");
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
window.viewAgencyDetail = viewAgencyDetail;
window.showClientManagement = showClientManagement;
window.manageAgency = manageAgency;
window.approveAgency = approveAgency;
window.rejectAgency = rejectAgency;
window.initAgencyManagementComponent = initAgencyManagementComponent;
