// 회원사 승인 함수
function approveCompany(companyName) {
  if (confirm(`${companyName} 회원사를 승인하시겠습니까?`)) {
    alert(`${companyName} 회원사가 승인되었습니다.`);
    // 여기에 실제 승인 로직 추가
    updateCompanyStatus(companyName, "approved");
  }
}

// 회원사 거절 함수
function rejectCompany(companyName) {
  if (confirm(`${companyName} 회원사를 거절하시겠습니까?`)) {
    alert(`${companyName} 회원사가 거절되었습니다.`);
    // 여기에 실제 거절 로직 추가
    updateCompanyStatus(companyName, "rejected");
  }
}

// 회원사 상태 업데이트 함수
function updateCompanyStatus(companyName, status) {
  // 실제 구현에서는 서버로 상태 업데이트 요청을 보내야 함
  console.log(`${companyName} 상태가 ${status}로 변경되었습니다.`);

  // UI 업데이트
  const cards = document.querySelectorAll(
    '[style*="display: flex; flex-direction: column"]'
  );
  cards.forEach((card) => {
    const nameElement = card.querySelector("h3");
    if (nameElement && nameElement.textContent === companyName) {
      const statusBadge = card.querySelector("span");
      if (status === "approved") {
        statusBadge.textContent = "승인완료";
        statusBadge.style.background = "#dcfce7";
        statusBadge.style.color = "#166534";
      } else if (status === "rejected") {
        statusBadge.textContent = "거절됨";
        statusBadge.style.background = "#fee2e2";
        statusBadge.style.color = "#dc2626";
      }
    }
  });
}

// 검색 기능
document.getElementById("search-btn").addEventListener("click", function () {
  const searchTerm = document
    .getElementById("search-input")
    .value.toLowerCase();
  const cards = document.querySelectorAll(
    '[style*="display: flex; flex-direction: column"]'
  );

  cards.forEach((card) => {
    const companyName = card.querySelector("h3").textContent.toLowerCase();
    const businessNumber = card
      .querySelector("div[style*='font-size: 12px; color: #64748b']")
      .textContent.toLowerCase();

    if (
      companyName.includes(searchTerm) ||
      businessNumber.includes(searchTerm)
    ) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
});

// 초기화 기능
document.getElementById("reset-btn").addEventListener("click", function () {
  document.getElementById("search-input").value = "";
  const cards = document.querySelectorAll(
    '[style*="display: flex; flex-direction: column"]'
  );
  cards.forEach((card) => {
    card.style.display = "flex";
  });
});

// 엔터키로 검색
document
  .getElementById("search-input")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      document.getElementById("search-btn").click();
    }
  });

// 회원사 가입승인 컴포넌트 초기화
function initMemberApprovalComponent() {
  console.log("회원사 가입승인 컴포넌트 초기화");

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
      const cards = document.querySelectorAll(
        '[style*="display: flex; flex-direction: column"]'
      );

      cards.forEach((card) => {
        const companyName = card.querySelector("h3").textContent.toLowerCase();
        const businessNumber = card
          .querySelector("div[style*='font-size: 12px; color: #64748b']")
          .textContent.toLowerCase();

        if (
          companyName.includes(searchTerm) ||
          businessNumber.includes(searchTerm)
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
      const cards = document.querySelectorAll(
        '[style*="display: flex; flex-direction: column"]'
      );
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
  const cards = document.querySelectorAll(
    '[style*="display: flex; flex-direction: column"]'
  );

  cards.forEach((card) => {
    const statusBadge = card.querySelector("span");
    let shouldShow = false;

    if (status === "all") {
      shouldShow = true;
    } else if (status === "active") {
      shouldShow =
        statusBadge.textContent === "활성" ||
        statusBadge.textContent === "승인완료";
    } else if (status === "pending") {
      shouldShow = statusBadge.textContent === "승인대기";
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
  const cards = document.querySelectorAll(
    '[style*="display: flex; flex-direction: column"]'
  );
  const stats = {
    total: cards.length,
    active: 0,
    pending: 0,
    inactive: 0,
  };

  cards.forEach((card) => {
    const statusBadge = card.querySelector("span");
    if (statusBadge) {
      const status = statusBadge.textContent;
      if (status === "활성" || status === "승인완료") {
        stats.active++;
      } else if (status === "승인대기") {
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

// 전역 함수로 등록
window.approveCompany = approveCompany;
window.rejectCompany = rejectCompany;
window.initMemberApprovalComponent = initMemberApprovalComponent;
