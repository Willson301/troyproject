// 캠페인 관리 데이터
const campaignData = [
  {
    id: "CAMP-157",
    date: "2025-09-23 14:30",
    name: "휴대폰 케이스 제품형 캠페인",
    customer: "ABC마케팅 (대행사)",
    amount: 3500000,
    type: "제품형",
    status: "pending",
    note: "승인대기",
    companyType: "agency"
  },
  {
    id: "CAMP-156",
    date: "2025-09-22 16:20",
    name: "무선이어폰 유입형 캠페인",
    customer: "디지털에이전시 (대행사)",
    amount: 2800000,
    type: "유입형",
    status: "pending",
    note: "승인대기",
    companyType: "agency"
  },
  {
    id: "CAMP-155",
    date: "2025-09-21 15:30",
    name: "보조배터리 제품형 캠페인",
    customer: "패션플러스 (고객사)",
    amount: 4200000,
    type: "제품형",
    status: "approved",
    note: "승인완료",
    companyType: "customer"
  },
  {
    id: "CAMP-154",
    date: "2025-09-20 11:45",
    name: "건강식품 체험단 캠페인",
    customer: "헬스파트너 (파트너사)",
    amount: 1800000,
    type: "체험형",
    status: "approved",
    note: "승인완료",
    companyType: "partner"
  },
  {
    id: "CAMP-153",
    date: "2025-09-19 16:20",
    name: "스마트워치 리뷰 캠페인",
    customer: "테크노베이션 (고객사)",
    amount: 2500000,
    type: "리뷰형",
    status: "rejected",
    note: "반려",
    companyType: "customer"
  },
  {
    id: "CAMP-152",
    date: "2025-09-18 13:15",
    name: "뷰티 제품 인플루언서 캠페인",
    customer: "뷰티파트너스 (파트너사)",
    amount: 3200000,
    type: "인플루언서",
    status: "pending",
    note: "승인대기",
    companyType: "partner"
  }
];

function goBackToMain() {
  if (typeof loadMainContent === "function") {
    loadMainContent();
  } else {
    history.back();
  }
}

function openDetail(id) {
  alert(`${id} 상세 보기`);
}

function openSchedule(id) {
  alert(`${id} 스케줄 설정`);
}

function requestRevision(id) {
  if (confirm(`${id} 수정 요청을 보내시겠습니까?`)) {
    alert("수정 요청이 전송되었습니다.");
  }
}

function rejectCampaign(id) {
  if (confirm(`${id} 캠페인을 반려하시겠습니까?`)) {
    alert("캠페인이 반려되었습니다.");
  }
}

// 검색 기능
function searchCampaigns() {
  const searchInput = document.getElementById('search-input');
  const searchTerm = searchInput.value.toLowerCase();
  filterAndDisplayCampaigns({ search: searchTerm });
}

// 검색 초기화
function resetSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('period-filter').value = 'all';
  document.getElementById('status-filter').value = 'all';

  // 회사 타입 버튼 초기화
  const companyBtns = document.querySelectorAll('.company-btn');
  companyBtns.forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-type="all"]').classList.add('active');

  filterAndDisplayCampaigns({});
}

// 회사 타입 필터링
function filterByCompanyType(type) {
  const companyBtns = document.querySelectorAll('.company-btn');
  companyBtns.forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-type="${type}"]`).classList.add('active');

  const searchTerm = document.getElementById('search-input').value;
  const periodFilter = document.getElementById('period-filter').value;
  const statusFilter = document.getElementById('status-filter').value;

  filterAndDisplayCampaigns({
    search: searchTerm,
    period: periodFilter,
    status: statusFilter,
    companyType: type
  });
}

// 필터링 및 표시 함수
function filterAndDisplayCampaigns(filters = {}) {
  const { search = '', period = 'all', status = 'all', companyType = 'all' } = filters;

  let filteredData = campaignData.filter(campaign => {
    // 검색 필터
    const matchesSearch =
      campaign.name.toLowerCase().includes(search) ||
      campaign.customer.toLowerCase().includes(search) ||
      campaign.id.toLowerCase().includes(search);

    // 기간 필터 (임시로 status로 대체)
    const matchesPeriod = period === 'all' || campaign.status === period;

    // 상태 필터
    const matchesStatus = status === 'all' || campaign.status === status;

    // 회사 타입 필터
    const matchesCompanyType = companyType === 'all' || campaign.companyType === companyType;

    return matchesSearch && matchesPeriod && matchesStatus && matchesCompanyType;
  });

  // 테이블 업데이트
  updateCampaignTable(filteredData);

  // 통계 업데이트
  updateStats(filteredData);
}

// 테이블 업데이트
function updateCampaignTable(data) {
  const tbody = document.getElementById('campaign-tbody');
  if (!tbody) return;

  tbody.innerHTML = data.map((campaign, index) => `
    <tr data-company-type="${campaign.companyType}">
      <td>${campaign.id}</td>
      <td>${campaign.date}</td>
      <td>${campaign.name}</td>
      <td>${campaign.customer}</td>
      <td>₩${campaign.amount.toLocaleString()}</td>
      <td>${campaign.type}</td>
      <td><span class="status-badge ${getStatusClass(campaign.status)}">${getStatusText(campaign.status)}</span></td>
      <td>
        <button class="action-btn" onclick="openDetail('${campaign.id}')">상세보기</button>
        <button class="action-btn" onclick="openSchedule('${campaign.id}')">스케줄설정</button>
        <button class="action-btn" onclick="requestRevision('${campaign.id}')">수정요청</button>
        <button class="action-btn danger" onclick="rejectCampaign('${campaign.id}')">반려</button>
      </td>
    </tr>
  `).join('');
}

// 상태 클래스 반환
function getStatusClass(status) {
  switch (status) {
    case 'approved': return 'green';
    case 'pending': return 'orange';
    case 'rejected': return 'red';
    default: return 'gray';
  }
}

// 상태 텍스트 반환
function getStatusText(status) {
  switch (status) {
    case 'approved': return '승인완료';
    case 'pending': return '승인대기';
    case 'rejected': return '반려';
    default: return '알 수 없음';
  }
}

// 통계 업데이트
function updateStats(data) {
  const totalCount = data.length;
  const pendingCount = data.filter(c => c.status === 'pending').length;
  const approvedCount = data.filter(c => c.status === 'approved').length;
  const rejectedCount = data.filter(c => c.status === 'rejected').length;

  document.getElementById('total-count').textContent = totalCount || campaignData.length;
  document.getElementById('pending-count').textContent = pendingCount || campaignData.filter(c => c.status === 'pending').length;
  document.getElementById('approved-count').textContent = approvedCount || campaignData.filter(c => c.status === 'approved').length;
  document.getElementById('rejected-count').textContent = rejectedCount || campaignData.filter(c => c.status === 'rejected').length;
}

// 엑셀 다운로드
function downloadExcel() {
  const periodFilter = document.getElementById('period-filter').value;
  const statusFilter = document.getElementById('status-filter').value;
  const searchTerm = document.getElementById('search-input').value;
  const companyType = document.querySelector('.company-btn.active').getAttribute('data-type');

  // 현재 필터 조건에 맞는 데이터 가져오기
  let dataToExport = campaignData.filter(campaign => {
    const matchesSearch =
      campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPeriod = periodFilter === 'all' || campaign.status === periodFilter;
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    const matchesCompanyType = companyType === 'all' || campaign.companyType === companyType;

    return matchesSearch && matchesPeriod && matchesStatus && matchesCompanyType;
  });

  // CSV 형식으로 변환
  const headers = ['번호', '제출일시', '캠페인명', '고객사', '예산', '유형', '상태', '비고'];

  let csvContent = headers.join(',') + '\n';

  dataToExport.forEach(campaign => {
    const row = [
      campaign.id,
      campaign.date,
      campaign.name,
      campaign.customer,
      campaign.amount,
      campaign.type,
      getStatusText(campaign.status),
      campaign.note
    ];
    csvContent += row.map(field => `"${field}"`).join(',') + '\n';
  });

  // 파일 다운로드
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `캠페인관리_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  alert(`${dataToExport.length}건의 캠페인 내역이 다운로드되었습니다.`);
}

// 통계 카드 필터링
function filterByStat(status) {
  document.getElementById('status-filter').value = status;
  const periodFilter = document.getElementById('period-filter').value;
  const searchTerm = document.getElementById('search-input').value;
  const companyType = document.querySelector('.company-btn.active').getAttribute('data-type');

  filterAndDisplayCampaigns({
    search: searchTerm,
    period: periodFilter,
    status: status,
    companyType: companyType
  });

  // 활성 상태 표시
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(c => c.classList.remove('active'));
  if (status !== 'all') {
    document.querySelector(`[data-status="${status}"]`).classList.add('active');
  }
}

// 캠페인 관리 컴포넌트 초기화
function initCampaignApprovalComponent() {
  console.log("캠페인 관리 컴포넌트 초기화");

  // 검색 기능 이벤트 리스너
  const searchBtn = document.getElementById('search-btn');
  const resetBtn = document.getElementById('reset-btn');
  const excelBtn = document.getElementById('excel-btn');
  const searchInput = document.getElementById('search-input');
  const periodFilter = document.getElementById('period-filter');
  const statusFilter = document.getElementById('status-filter');

  if (searchBtn) {
    searchBtn.addEventListener('click', searchCampaigns);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetSearch);
  }

  if (excelBtn) {
    excelBtn.addEventListener('click', downloadExcel);
  }

  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchCampaigns();
      }
    });
  }

  if (periodFilter) {
    periodFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const statusValue = document.getElementById('status-filter').value;
      const companyType = document.querySelector('.company-btn.active').getAttribute('data-type');
      filterAndDisplayCampaigns({
        search: searchTerm,
        period: this.value,
        status: statusValue,
        companyType: companyType
      });
    });
  }

  if (statusFilter) {
    statusFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const periodValue = document.getElementById('period-filter').value;
      const companyType = document.querySelector('.company-btn.active').getAttribute('data-type');
      filterAndDisplayCampaigns({
        search: searchTerm,
        period: periodValue,
        status: this.value,
        companyType: companyType
      });
    });
  }

  // 회사 타입 버튼 이벤트 리스너
  const companyBtns = document.querySelectorAll('.company-btn');
  companyBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const type = this.getAttribute('data-type');
      filterByCompanyType(type);
    });
  });

  // 통계 카드 클릭 이벤트
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function () {
      const status = card.getAttribute('data-status');
      filterByStat(status);
    });
  });

  // 초기 데이터 로드
  filterAndDisplayCampaigns({});
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.openDetail = openDetail;
window.openSchedule = openSchedule;
window.requestRevision = requestRevision;
window.rejectCampaign = rejectCampaign;
window.searchCampaigns = searchCampaigns;
window.resetSearch = resetSearch;
window.downloadExcel = downloadExcel;
window.filterAndDisplayCampaigns = filterAndDisplayCampaigns;
window.filterByStat = filterByStat;
window.filterByCompanyType = filterByCompanyType;
window.initCampaignApprovalComponent = initCampaignApprovalComponent;
