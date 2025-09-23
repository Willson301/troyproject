// 캠페인 데이터 (마감 하루 전 기준)
const campaigns = [
  {
    id: "CAM-2024-0901",
    title: "아이폰 15 프로 케이스 구매평 캠페인",
    deadline: "2025-09-24",
    progress: 92.5,
    participants: { total: 120, completed: 111 },
    status: "urgent",
    tags: ["내일 마감", "긴급"]
  },
  {
    id: "CAM-2024-0905",
    title: "블루투스 이어폰 구매평 캠페인",
    deadline: "2025-09-24",
    progress: 96.7,
    participants: { total: 85, completed: 82 },
    status: "ready",
    tags: ["내일 마감", "완료가능"]
  },
  {
    id: "CAM-2024-0908",
    title: "스마트워치 밴드 구매평 캠페인",
    deadline: "2025-09-24",
    progress: 73.2,
    participants: { total: 95, completed: 87 },
    status: "risk",
    tags: ["내일 마감", "지연위험"]
  }
];

function goBackToMain() {
  // 관리자 대시보드 메인으로 돌아가기
  if (typeof loadMainContent === "function") {
    loadMainContent();
  } else {
    history.back();
  }
}

function openCompletion(id) {
  alert(`${id} 진행 현황 열기`);
}

function sendReminder(id) {
  alert(`${id} 미완료자에게 알림 발송`);
}

function completeCampaign(id) {
  if (confirm(`${id} 캠페인을 완료 처리하시겠습니까?`)) {
    alert("완료 처리되었습니다.");
  }
}

// 검색 기능
function searchCampaigns() {
  const searchInput = document.getElementById('search-input');
  const searchTerm = searchInput.value.toLowerCase();
  const campaignItems = document.querySelectorAll('.campaign-item');

  campaignItems.forEach(item => {
    const title = item.querySelector('h3').textContent.toLowerCase();
    const campaignId = item.querySelector('.campaign-id').textContent.toLowerCase();

    if (title.includes(searchTerm) || campaignId.includes(searchTerm)) {
      item.style.display = 'grid';
    } else {
      item.style.display = 'none';
    }
  });
}

// 검색 초기화
function resetSearch() {
  document.getElementById('search-input').value = '';
  const campaignItems = document.querySelectorAll('.campaign-item');
  campaignItems.forEach(item => {
    item.style.display = 'grid';
  });
}

// 일괄 완료 처리
function bulkComplete() {
  const readyCampaigns = campaigns.filter(c => c.status === 'ready');
  if (readyCampaigns.length > 0) {
    if (confirm(`완료 가능한 ${readyCampaigns.length}개 캠페인을 일괄 처리하시겠습니까?`)) {
      alert(`${readyCampaigns.length}개 캠페인이 완료 처리되었습니다.`);
    }
  } else {
    alert('완료 가능한 캠페인이 없습니다.');
  }
}

// 통계 카드 필터링
function filterByStat(status) {
  const campaignItems = document.querySelectorAll('.campaign-item');

  campaignItems.forEach(item => {
    const itemStatus = item.getAttribute('data-status');
    if (status === 'all' || itemStatus === status) {
      item.style.display = 'grid';
    } else {
      item.style.display = 'none';
    }
  });
}

// 내일이 마감일인 캠페인만 표시하는 함수
function showTomorrowDeadlines() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  // 내일 마감인 캠페인들만 필터링
  const tomorrowCampaigns = campaigns.filter(campaign =>
    campaign.deadline === '2025-09-24' // 예시로 내일 날짜
  );

  console.log(`내일 마감 캠페인: ${tomorrowCampaigns.length}개`);
  return tomorrowCampaigns;
}

// 완료 마감 관리 컴포넌트 초기화
function initCompletionManagementComponent() {
  console.log("완료 마감 관리 컴포넌트 초기화");

  // 검색 기능 이벤트 리스너
  const searchBtn = document.getElementById('search-btn');
  const resetBtn = document.getElementById('reset-btn');
  const bulkBtn = document.getElementById('bulk-btn');
  const searchInput = document.getElementById('search-input');

  if (searchBtn) {
    searchBtn.addEventListener('click', searchCampaigns);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetSearch);
  }

  if (bulkBtn) {
    bulkBtn.addEventListener('click', bulkComplete);
  }

  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchCampaigns();
      }
    });
  }

  // 통계 카드 클릭 이벤트
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function () {
      const status = card.getAttribute('data-status');
      filterByStat(status);

      // 활성 상태 표시
      statCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // 페이지 로드 시 내일 마감 캠페인 표시
  showTomorrowDeadlines();
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.openCompletion = openCompletion;
window.sendReminder = sendReminder;
window.completeCampaign = completeCampaign;
window.searchCampaigns = searchCampaigns;
window.resetSearch = resetSearch;
window.bulkComplete = bulkComplete;
window.filterByStat = filterByStat;
window.showTomorrowDeadlines = showTomorrowDeadlines;
window.initCompletionManagementComponent = initCompletionManagementComponent;
