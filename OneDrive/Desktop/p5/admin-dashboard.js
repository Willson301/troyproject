// 캠페인 데이터 초기화 및 통계 계산
function updateStatistics() {
  const campaigns = document.querySelectorAll(".campaign-item");
  const stats = {
    total: campaigns.length,
    scheduled: 0,
    applying: 0,
    progress: 0,
    completed: 0,
  };

  campaigns.forEach((campaign) => {
    const status = campaign.getAttribute("data-status");
    if (stats.hasOwnProperty(status)) {
      stats[status]++;
    }
  });

  // 통계 카드 업데이트
  document.getElementById("total-count").textContent = stats.total;
  document.getElementById("scheduled-count").textContent = stats.scheduled;
  document.getElementById("applying-count").textContent = stats.applying;
  document.getElementById("progress-count").textContent = stats.progress;
  document.getElementById("completed-count").textContent = stats.completed;

  // 진행률 업데이트
  updateProgressBars(stats);
}

// 진행률 바 업데이트
function updateProgressBars(stats) {
  const total = stats.total || 1; // 0으로 나누기 방지

  // 전체 캠페인 진행률
  const totalProgress = Math.round((stats.completed / total) * 100);
  updateProgressItem("전체 캠페인", totalProgress, stats.completed, total);

  // 예정 캠페인 진행률
  const scheduledProgress = Math.round((stats.scheduled / total) * 100);
  updateProgressItem("예정 캠페인", scheduledProgress, stats.scheduled, total);

  // 신청 캠페인 진행률
  const applyingProgress = Math.round((stats.applying / total) * 100);
  updateProgressItem("신청 캠페인", applyingProgress, stats.applying, total);
}

// 개별 진행률 아이템 업데이트
function updateProgressItem(label, percentage, current, total) {
  const progressItems = document.querySelectorAll(".progress-item");

  progressItems.forEach((item) => {
    const progressLabel = item.querySelector(".progress-label");
    if (progressLabel.textContent === label) {
      // 퍼센트 업데이트
      const percentageElement = item.querySelector(".progress-percentage");
      percentageElement.textContent = percentage + "%";

      // 진행률 바 업데이트
      const progressFill = item.querySelector(".progress-fill");
      progressFill.style.width = percentage + "%";

      // 상세 정보 업데이트
      const progressDetails = item.querySelector(".progress-details");
      if (label === "전체 캠페인") {
        progressDetails.innerHTML = `<span>진행 중: ${current}</span><span>종료: ${
          total - current
        }</span>`;
      } else {
        progressDetails.innerHTML = `<span>진행 중: ${current}</span><span>전체: ${total}</span>`;
      }
    }
  });
}

// 필터링 기능
function filterCampaigns(status) {
  const campaigns = document.querySelectorAll(".campaign-item");

  campaigns.forEach((campaign) => {
    if (status === "all" || campaign.getAttribute("data-status") === status) {
      campaign.classList.remove("hidden");
    } else {
      campaign.classList.add("hidden");
    }
  });

  // 활성 상태 카드 표시
  document.querySelectorAll(".stat-card").forEach((card) => {
    card.classList.remove("active");
  });
  document.querySelector(`[data-status="${status}"]`).classList.add("active");
}

// 검색 기능
function searchCampaigns(query) {
  const campaigns = document.querySelectorAll(".campaign-item");

  campaigns.forEach((campaign) => {
    const title = campaign.querySelector("h3").textContent.toLowerCase();
    const id = campaign.querySelector(".campaign-id").textContent.toLowerCase();

    if (
      title.includes(query.toLowerCase()) ||
      id.includes(query.toLowerCase())
    ) {
      campaign.classList.remove("hidden");
    } else {
      campaign.classList.add("hidden");
    }
  });
}

// TROY 로고 클릭 시 홈으로 이동 (로그인 상태 유지)
function goToHome() {
  // 이미 로그인된 상태이므로 현재 대시보드 유지
  // 아무 동작 없음
}

// 서비스 소개 모달

function switchService(serviceName) {
  // 탭 활성화 상태 변경
  document.querySelectorAll(".service-tab").forEach((tab) => {
    tab.classList.remove("active");
    tab.style.color = "#9ca3af";
    tab.style.borderBottom = "2px solid transparent";
  });
  
  // 클릭된 탭 활성화
  const clickedTab = event.target;
  clickedTab.classList.add("active");
  clickedTab.style.color = "#374151";
  clickedTab.style.borderBottom = "2px solid #3b82f6";

  // 콘텐츠 섹션 변경
  document.querySelectorAll(".service-content-section").forEach((section) => {
    section.style.display = "none";
  });
  document.getElementById(serviceName).style.display = "block";
}

// 공지사항 인라인 뷰
function showNoticeBoard() {
  // 메인 콘텐츠 숨기기
  document.querySelector(".stats-grid").style.display = "none";
  document.querySelector(".search-section").style.display = "none";
  document.querySelector(".campaign-list").style.display = "none";

  // 공지사항 섹션 표시
  document.getElementById("noticeSection").style.display = "block";

  // 페이지 제목 변경
  document.querySelector(".page-title").textContent = "공지사항";
  document.querySelector(".page-subtitle").textContent =
    "Troy 플랫폼의 최신 소식과 중요 공지사항을 확인하세요";
}

function hideNoticeBoard() {
  // 메인 콘텐츠 표시
  document.querySelector(".stats-grid").style.display = "grid";
  document.querySelector(".search-section").style.display = "block";
  document.querySelector(".campaign-list").style.display = "block";

  // 공지사항 섹션 숨기기
  document.getElementById("noticeSection").style.display = "none";

  // 페이지 제목 복원
  document.querySelector(".page-title").textContent = "관리자 대시보드";
  document.querySelector(".page-subtitle").textContent =
    "캠페인 현황을 한눈에 확인하고 관리하세요";
}

function openNoticeDetail(id) {
  // 공지사항 상세 페이지로 이동
}

// 모달 외부 클릭 시 닫기
window.onclick = function (event) {
  const serviceModal = document.getElementById("serviceModal");
  const noticeModal = document.getElementById("noticeModal");
  if (event.target == serviceModal) {
    hideServiceInfo();
  }
  if (event.target == noticeModal) {
    hideNoticeBoard();
  }
};

// 이벤트 리스너
document.addEventListener("DOMContentLoaded", function () {
  // 통계 초기화
  updateStatistics();

  // 통계 카드 클릭 이벤트
  document.querySelectorAll(".stat-card").forEach((card) => {
    card.addEventListener("click", function () {
      const status = this.getAttribute("data-status");
      filterCampaigns(status);
    });
  });

  // 검색 기능
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const resetBtn = document.getElementById("reset-btn");

  searchBtn.addEventListener("click", function () {
    searchCampaigns(searchInput.value);
  });

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      searchCampaigns(this.value);
    }
  });

  resetBtn.addEventListener("click", function () {
    searchInput.value = "";
    filterCampaigns("all");
  });

  // 로그아웃
  document.querySelector(".logout").addEventListener("click", function () {
    if (confirm("로그아웃하시겠습니까?")) {
      window.location.href = "index.html";
    }
  });

  // 액션 버튼들
  document.querySelectorAll(".action-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      // 액션 버튼 클릭
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      if (confirm("정말 삭제하시겠습니까?")) {
        // 삭제 처리
      }
    });
  });

  // 메뉴 아이템 클릭 - HTML onclick과 충돌 방지를 위해 제거

  // 새 캠페인 등록 버튼
  document
    .querySelector(".new-campaign-btn")
    .addEventListener("click", function () {
      // 새 캠페인 등록
    });

  // 기본으로 전체 보기
  filterCampaigns("all");
});

// 로그아웃 함수
function logout() {
  if (confirm("로그아웃하시겠습니까?")) {
    window.location.href = "troy-login.html";
  }
}

// 메뉴 클릭 함수
function menuClick(element, section) {
  // 모든 콘텐츠 영역 숨기기
  hideAllContent();
  
  // 메뉴 아이템 활성 상태 업데이트
  updateMenuActiveState(section);
  
  // 해당 콘텐츠 영역 보이기
  const contentId = section + "-content";
  const contentArea = document.getElementById(contentId);
  if (contentArea) {
    contentArea.style.display = "block";
  }
  
  // 페이지 제목 업데이트
  const title = document.querySelector('.page-title');
  if (title) {
    switch(section) {
      case 'approval':
        title.textContent = '회원사 가입승인';
        break;
      case 'partner':
        title.textContent = '파트너사 관리';
        break;
      case 'agency':
        title.textContent = '대행사 관리';
        break;
      case 'customer':
        title.textContent = '고객사 관리';
        break;
      case 'schedule':
        title.textContent = '스케줄 관리';
        break;
      case 'settlement':
        title.textContent = '파트너사 정산';
        break;
      case 'revenue':
        title.textContent = '매출 내역';
        break;
      case 'support':
        title.textContent = '1:1 문의 처리';
        break;
      case 'service':
        title.textContent = 'Troy 서비스 소개';
        break;
      default:
        title.textContent = '관리자 대시보드';
    }
  }
}

// 클라이언트 관리 네비게이션 함수들
function showClientManagement(agencyName, agencyId) {
  // 대행사 관리 콘텐츠 숨기기
  document.getElementById("agency-management-content").style.display = "none";
  
  // 클라이언트 관리 콘텐츠 표시
  document.getElementById("client-management-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = `${agencyName} - 클라이언트 관리`;
  document.querySelector(".page-subtitle").textContent = "등록된 클라이언트를 관리하고 각 클라이언트의 캠페인을 확인하세요";
}

function showClientCampaigns(clientName, clientId) {
  // 클라이언트 관리 콘텐츠 숨기기
  document.getElementById("client-management-content").style.display = "none";
  
  // 클라이언트 캠페인 콘텐츠 표시
  document.getElementById("client-campaigns-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = `${clientName} - 캠페인 관리`;
  document.querySelector(".page-subtitle").textContent = "클라이언트의 캠페인을 확인하고 관리하세요";
  
  // 클라이언트별 캠페인 필터링
  filterClientCampaigns(clientId);
}

function goBackToAgency() {
  // 모든 하위 콘텐츠 숨기기
  document.getElementById("client-management-content").style.display = "none";
  document.getElementById("client-campaigns-content").style.display = "none";
  
  // 대행사 관리 콘텐츠 표시
  document.getElementById("agency-management-content").style.display = "block";
  
  // 페이지 제목 복원
  document.querySelector(".page-title").textContent = "관리자 대시보드";
  document.querySelector(".page-subtitle").textContent = "캠페인 현황을 한눈에 확인하고 관리하세요";
}

function goBackToClientManagement() {
  // 클라이언트 캠페인 콘텐츠 숨기기
  document.getElementById("client-campaigns-content").style.display = "none";
  
  // 클라이언트 관리 콘텐츠 표시
  document.getElementById("client-management-content").style.display = "block";
  
  // 이전 제목으로 복원 (현재 대행사 이름 유지)
  const currentTitle = document.querySelector(".page-title").textContent;
  const agencyName = currentTitle.split(" - ")[0];
  document.querySelector(".page-title").textContent = `${agencyName} - 클라이언트 관리`;
  document.querySelector(".page-subtitle").textContent = "등록된 클라이언트를 관리하고 각 클라이언트의 캠페인을 확인하세요";
}

// 클라이언트별 캠페인 필터링 함수
function filterClientCampaigns(clientId) {
  const campaigns = document.querySelectorAll("#client-campaigns-content .campaign-item");
  
  campaigns.forEach(campaign => {
    const campaignClientId = campaign.getAttribute("data-client-id");
    if (campaignClientId === clientId) {
      campaign.style.display = "block";
    } else {
      campaign.style.display = "none";
    }
  });
}

// 결제 관련 네비게이션 함수들
function showCampaignApproval() {
  // 모든 콘텐츠 숨기기
  hideAllContent();
  
  // 캠페인 승인/반려 콘텐츠 표시
  document.getElementById("campaign-approval-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = "캠페인 승인/반려";
  document.querySelector(".page-subtitle").textContent = "제출된 캠페인을 검토하고 승인 또는 반려 처리하세요";
  
  // 메뉴 활성화 상태 업데이트
  updateMenuActiveState('campaign-approval');
}

function showPaymentHistory() {
  // 모든 콘텐츠 숨기기
  hideAllContent();
  
  // 결제내역 콘텐츠 표시
  document.getElementById("payment-history-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = "통합 결제내역";
  document.querySelector(".page-subtitle").textContent = "모든 결제 및 정산 내역을 한 곳에서 관리하세요";
  
  // 메뉴 활성화 상태 업데이트
  updateMenuActiveState('payment-history');
}

function showCompletionManagement() {
  // 모든 콘텐츠 숨기기
  hideAllContent();
  
  // 완료마감 관리 콘텐츠 표시
  document.getElementById("completion-management-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = "완료마감 관리";
  document.querySelector(".page-subtitle").textContent = "캠페인 완료 처리 및 정산 마감 관리";
  
  // 메뉴 활성화 상태 업데이트
  updateMenuActiveState('completion-management');
}

function goBackToMain() {
  // 모든 콘텐츠 숨기기
  hideAllContent();
  
  // 메인 콘텐츠들 표시
  const statsGrid = document.querySelector(".stats-grid");
  const searchSection = document.querySelector(".search-section");
  const campaignList = document.querySelector(".campaign-list");
  
  if (statsGrid) statsGrid.style.display = "grid";
  if (searchSection) searchSection.style.display = "block";
  if (campaignList) campaignList.style.display = "block";
  
  // 대행사 관리 콘텐츠 표시
  const agencyContent = document.getElementById("agency-management-content");
  if (agencyContent) agencyContent.style.display = "block";
  
  // 페이지 제목 복원
  document.querySelector(".page-title").textContent = "관리자 대시보드";
  document.querySelector(".page-subtitle").textContent = "캠페인 현황을 한눈에 확인하고 관리하세요";
  
  // 메뉴 활성화 상태 초기화
  updateMenuActiveState('main');
}

function hideAllContent() {
  // 모든 content-area 숨기기
  const contentAreas = document.querySelectorAll(".content-area");
  contentAreas.forEach(area => {
    area.style.display = "none";
  });
  
  // 메인 콘텐츠들 숨기기
  const statsGrid = document.querySelector(".stats-grid");
  const searchSection = document.querySelector(".search-section");
  const campaignList = document.querySelector(".campaign-list");
  
  if (statsGrid) statsGrid.style.display = "none";
  if (searchSection) searchSection.style.display = "none";
  if (campaignList) campaignList.style.display = "none";
}

function updateMenuActiveState(activeSection) {
  // 모든 메뉴 아이템 비활성화
  document.querySelectorAll(".menu-item").forEach(item => {
    item.classList.remove("active");
  });
  
  // 해당 섹션의 메뉴 아이템 활성화
  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach(item => {
    const onclick = item.getAttribute("onclick");
    if (onclick && onclick.includes(`'${activeSection}'`)) {
      item.classList.add("active");
    }
  });
}

// 파트너 고객 상세 네비게이션 함수들
function showPartnerClients(partnerId, partnerName) {
  // 모든 콘텐츠 숨기기
  hideAllContent();
  
  // 파트너 고객 상세 콘텐츠 표시
  document.getElementById("partner-clients-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = `${partnerName} - 고객 상세`;
  document.querySelector(".page-subtitle").textContent = "해당 파트너의 초대코드로 가입한 고객들과 완료된 캠페인을 확인하세요";
  
  // 파트너 고객 상세 제목 업데이트
  document.getElementById("partner-clients-title").textContent = `${partnerName} - 고객 상세`;
  
  // 파트너별 데이터 로드
  loadPartnerClientData(partnerId);
}

function goBackToPartnerSettlement() {
  // 파트너 고객 상세 콘텐츠 숨기기
  document.getElementById("partner-clients-content").style.display = "none";
  
  // 파트너사 정산 콘텐츠 표시
  document.getElementById("settlement-content").style.display = "block";
  
  // 페이지 제목 복원
  document.querySelector(".page-title").textContent = "관리자 대시보드";
  document.querySelector(".page-subtitle").textContent = "캠페인 현황을 한눈에 확인하고 관리하세요";
}

// 파트너별 고객 데이터 로드 함수
function loadPartnerClientData(partnerId) {
  // 파트너별로 다른 데이터를 표시
  const partnerData = {
    'creative': {
      summary: {
        total: '15명',
        active: '12명',
        campaigns: '89개',
        reviews: '241건'
      }
    },
    'media': {
      summary: {
        total: '28명',
        active: '24명',
        campaigns: '156개',
        reviews: '322건'
      }
    },
    'content': {
      summary: {
        total: '19명',
        active: '16명',
        campaigns: '121개',
        reviews: '284건'
      }
    }
  };
  
  const data = partnerData[partnerId];
  if (data) {
    // 요약 통계 업데이트
    document.getElementById("client-summary-total").textContent = data.summary.total;
    document.getElementById("client-summary-active").textContent = data.summary.active;
    document.getElementById("client-summary-campaigns").textContent = data.summary.campaigns;
    document.getElementById("client-summary-reviews").textContent = data.summary.reviews;
  }
}

// 고객 캠페인 상세 내역 네비게이션 함수들
function showClientCampaignDetails(clientId, clientName, clientEmail) {
  // 모든 콘텐츠 숨기기
  hideAllContent();
  
  // 고객 캠페인 상세 내역 콘텐츠 표시
  document.getElementById("client-campaign-details-content").style.display = "block";
  
  // 페이지 제목 업데이트
  document.querySelector(".page-title").textContent = `${clientName} - 캠페인 상세`;
  document.querySelector(".page-subtitle").textContent = "고객이 참여한 모든 캠페인과 구매평 작성 현황을 확인하세요";
  
  // 고객 상세 제목 업데이트
  document.getElementById("client-campaign-title").textContent = `${clientName} - 캠페인 상세 내역`;
  
  // 고객별 데이터 로드
  loadClientCampaignData(clientId, clientName, clientEmail);
}

function goBackToPartnerClients() {
  // 고객 캠페인 상세 내역 콘텐츠 숨기기
  document.getElementById("client-campaign-details-content").style.display = "none";
  
  // 파트너 고객 상세 콘텐츠 표시
  document.getElementById("partner-clients-content").style.display = "block";
  
  // 페이지 제목 복원 (현재 파트너 이름 유지)
  const currentTitle = document.querySelector(".page-title").textContent;
  if (currentTitle.includes(" - 캠페인 상세")) {
    const partnerName = currentTitle.split(" - 캠페인 상세")[0];
    document.querySelector(".page-title").textContent = `${partnerName} - 고객 상세`;
    document.querySelector(".page-subtitle").textContent = "해당 파트너의 초대코드로 가입한 고객들과 완료된 캠페인을 확인하세요";
  }
}

// 고객별 캠페인 데이터 로드 함수
function loadClientCampaignData(clientId, clientName, clientEmail) {
  // 고객별로 다른 데이터를 표시
  const clientData = {
    'client1': {
      joinDate: '2024.07.15',
      campaigns: '12개',
      reviews: '33건',
      rating: '4.8점',
      amount: '₩9,900'
    },
    'client2': {
      joinDate: '2024.06.28',
      campaigns: '18개',
      reviews: '42건',
      rating: '4.9점',
      amount: '₩12,600'
    },
    'client3': {
      joinDate: '2024.08.03',
      campaigns: '7개',
      reviews: '14건',
      rating: '4.6점',
      amount: '₩4,200'
    }
  };
  
  const data = clientData[clientId];
  if (data) {
    // 고객 요약 정보 업데이트
    document.getElementById("client-detail-joindate").textContent = data.joinDate;
    document.getElementById("client-detail-campaigns").textContent = data.campaigns;
    document.getElementById("client-detail-reviews").textContent = data.reviews;
    document.getElementById("client-detail-rating").textContent = data.rating;
    document.getElementById("client-detail-amount").textContent = data.amount;
  }
}

