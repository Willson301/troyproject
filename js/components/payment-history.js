// 결제 내역 데이터
const paymentData = [
  {
    id: "PAY-001",
    date: "2025-09-23 14:30",
    customer: "테크노 브랜드",
    campaign: "아이폰 15 프로 케이스 구매평 캠페인",
    amount: 1200000,
    method: "예치금",
    status: "completed",
    note: "100건 목표, 14일 예상",
    period: "today"
  },
  {
    id: "PAY-002",
    date: "2025-09-23 11:15",
    customer: "오디오 컴퍼니",
    campaign: "블루투스 이어폰 구매평 캠페인",
    amount: 850000,
    method: "예치금",
    status: "completed",
    note: "80건 목표, 10일 예상",
    period: "today"
  },
  {
    id: "PAY-003",
    date: "2025-09-23 09:45",
    customer: "비약매직",
    campaign: "신상 스킨케어 체험단",
    amount: 675000,
    method: "신용카드",
    status: "completed",
    note: "50건 목표, 7일 예상",
    period: "today"
  },
  {
    id: "PAY-004",
    date: "2025-09-22 16:20",
    customer: "홈데코 스토리",
    campaign: "가을 인테리어 리뷰 캠페인",
    amount: 1450000,
    method: "예치금",
    status: "completed",
    note: "120건 목표, 15일 예상",
    period: "this-week"
  },
  {
    id: "PAY-005",
    date: "2025-09-22 13:10",
    customer: "피트니스 라이프",
    campaign: "홈트레이닝 용품 체험단",
    amount: 920000,
    method: "신용카드",
    status: "pending",
    note: "75건 목표, 12일 예상",
    period: "this-week"
  },
  {
    id: "PAY-006",
    date: "2025-09-21 15:30",
    customer: "유기농 기업",
    campaign: "유기농 생수 체험단",
    amount: 530000,
    method: "예치금",
    status: "completed",
    note: "40건 목표, 8일 예상",
    period: "this-week"
  },
  {
    id: "PAY-007",
    date: "2025-09-21 11:45",
    customer: "브랜드 X",
    campaign: "럭셔리 패션 리뷰",
    amount: 2100000,
    method: "예치금",
    status: "completed",
    note: "200건 목표, 20일 예상",
    period: "this-week"
  },
  {
    id: "PAY-008",
    date: "2025-09-20 14:15",
    customer: "테크 이노베이션",
    campaign: "스마트폰 액세서리 체험단",
    amount: 780000,
    method: "신용카드",
    status: "rejected",
    note: "정책 위반 - 금지 카테고리",
    period: "this-week"
  },
  {
    id: "PAY-009",
    date: "2025-09-20 10:30",
    customer: "푸드테크",
    campaign: "건강식품 체험단 모집",
    amount: 640000,
    method: "예치금",
    status: "completed",
    note: "60건 목표, 10일 예상",
    period: "this-week"
  },
  {
    id: "PAY-010",
    date: "2025-09-19 16:45",
    customer: "뉴트리션 컴퍼니",
    campaign: "다이어트 보조제 체험단",
    amount: 890000,
    method: "예치금",
    status: "completed",
    note: "90건 목표, 14일 예상",
    period: "this-week"
  }
];

function goBackToMain() {
  // 관리자 대시보드 메인으로 뎻아가기
  if (typeof loadMainContent === "function") {
    loadMainContent();
  } else {
    history.back();
  }
}

function openPayment(id) {
  alert(`${id} 상세 보기`);
}

function approvePayment(id) {
  if (confirm(`${id} 결제를 승인하시겠습니까?`)) {
    alert("승인되었습니다.");
  }
}

function rejectPayment(id) {
  if (confirm(`${id} 결제를 반려하시겠습니까?`)) {
    alert("반려되었습니다.");
  }
}

// 검색 기능
function searchPayments() {
  const searchInput = document.getElementById('search-input');
  const searchTerm = searchInput.value.toLowerCase();
  filterAndDisplayPayments({ search: searchTerm });
}

// 검색 초기화
function resetSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('period-filter').value = 'all';
  document.getElementById('status-filter').value = 'all';
  filterAndDisplayPayments({});
}

// 필터링 및 표시 함수
function filterAndDisplayPayments(filters = {}) {
  const { search = '', period = 'all', status = 'all' } = filters;

  let filteredData = paymentData.filter(payment => {
    // 검색 필터
    const matchesSearch =
      payment.customer.toLowerCase().includes(search) ||
      payment.campaign.toLowerCase().includes(search) ||
      payment.id.toLowerCase().includes(search);

    // 기간 필터
    const matchesPeriod = period === 'all' || payment.period === period;

    // 상태 필터
    const matchesStatus = status === 'all' || payment.status === status;

    return matchesSearch && matchesPeriod && matchesStatus;
  });

  // 테이블 업데이트
  updatePaymentTable(filteredData);

  // 통계 업데이트
  updateStats(filteredData);
}

// 테이블 업데이트
function updatePaymentTable(data) {
  const tbody = document.getElementById('payment-tbody');
  if (!tbody) return;

  tbody.innerHTML = data.map((payment, index) => `
    <tr>
      <td>${payment.id}</td>
      <td>${payment.date}</td>
      <td>${payment.customer}</td>
      <td>${payment.campaign}</td>
      <td>₩${payment.amount.toLocaleString()}</td>
      <td>${payment.method}</td>
      <td><span class="status-badge ${getStatusClass(payment.status)}">${getStatusText(payment.status)}</span></td>
      <td>${payment.note}</td>
    </tr>
  `).join('');
}

// 상태 클래스 반환
function getStatusClass(status) {
  switch (status) {
    case 'completed': return 'green';
    case 'pending': return 'orange';
    case 'rejected': return 'red';
    default: return 'gray';
  }
}

// 상태 텍스트 반환
function getStatusText(status) {
  switch (status) {
    case 'completed': return '결제완료';
    case 'pending': return '승인대기';
    case 'rejected': return '반려';
    default: return '알 수 없음';
  }
}

// 통계 업데이트
function updateStats(data) {
  const totalCount = data.length;
  const todayCount = data.filter(p => p.period === 'today').length;
  const weekCount = data.filter(p => p.period === 'this-week').length;
  const monthCount = data.filter(p => p.period === 'this-month').length;

  document.getElementById('total-count').textContent = totalCount;
  document.getElementById('today-count').textContent = todayCount;
  document.getElementById('week-count').textContent = weekCount;
  document.getElementById('month-count').textContent = monthCount;
}

// 엑셀 다운로드
function downloadExcel() {
  const periodFilter = document.getElementById('period-filter').value;
  const statusFilter = document.getElementById('status-filter').value;
  const searchTerm = document.getElementById('search-input').value;

  // 현재 필터 조건에 맞는 데이터 가져오기
  let dataToExport = paymentData.filter(payment => {
    const matchesSearch =
      payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPeriod = periodFilter === 'all' || payment.period === periodFilter;
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;

    return matchesSearch && matchesPeriod && matchesStatus;
  });

  // CSV 형식으로 변환
  const headers = ['번호', '결제일시', '고객명', '캠페인명', '결제금액', '결제방법', '상태', '비고'];

  let csvContent = headers.join(',') + '\n';

  dataToExport.forEach(payment => {
    const row = [
      payment.id,
      payment.date,
      payment.customer,
      payment.campaign,
      payment.amount,
      payment.method,
      getStatusText(payment.status),
      payment.note
    ];
    csvContent += row.map(field => `"${field}"`).join(',') + '\n';
  });

  // 파일 다운로드
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `결제내역_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  alert(`${dataToExport.length}건의 결제 내역이 다운로드되었습니다.`);
}

// 통계 카드 필터링
function filterByStat(period) {
  document.getElementById('period-filter').value = period;
  const statusFilter = document.getElementById('status-filter').value;
  const searchTerm = document.getElementById('search-input').value;

  filterAndDisplayPayments({
    search: searchTerm,
    period: period,
    status: statusFilter
  });

  // 활성 상태 표시
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(c => c.classList.remove('active'));
  document.querySelector(`[data-status="${period}"]`).classList.add('active');
}

// 결제내역 관리 컴포넌트 초기화
function initPaymentHistoryComponent() {
  console.log("결제내역 관리 컴포넌트 초기화");

  // 검색 기능 이벤트 리스너
  const searchBtn = document.getElementById('search-btn');
  const resetBtn = document.getElementById('reset-btn');
  const excelBtn = document.getElementById('excel-btn');
  const searchInput = document.getElementById('search-input');
  const periodFilter = document.getElementById('period-filter');
  const statusFilter = document.getElementById('status-filter');

  if (searchBtn) {
    searchBtn.addEventListener('click', searchPayments);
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
        searchPayments();
      }
    });
  }

  if (periodFilter) {
    periodFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const statusValue = document.getElementById('status-filter').value;
      filterAndDisplayPayments({
        search: searchTerm,
        period: this.value,
        status: statusValue
      });
    });
  }

  if (statusFilter) {
    statusFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const periodValue = document.getElementById('period-filter').value;
      filterAndDisplayPayments({
        search: searchTerm,
        period: periodValue,
        status: this.value
      });
    });
  }

  // 통계 카드 클릭 이벤트
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function () {
      const period = card.getAttribute('data-status');
      filterByStat(period);
    });
  });

  // 초기 데이터 로드
  filterAndDisplayPayments({});
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.openPayment = openPayment;
window.approvePayment = approvePayment;
window.rejectPayment = rejectPayment;
window.searchPayments = searchPayments;
window.resetSearch = resetSearch;
window.downloadExcel = downloadExcel;
window.filterAndDisplayPayments = filterAndDisplayPayments;
window.filterByStat = filterByStat;
window.initPaymentHistoryComponent = initPaymentHistoryComponent;
