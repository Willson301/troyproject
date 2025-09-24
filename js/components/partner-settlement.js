// 파트너 정산 데이터 (고객별 구매평 건수 기준)
const settlementData = [
  {
    id: "SETTLE-001",
    partner: "크리에이티브 파트너",
    partnerCode: "creative",
    customer: "테크노 브랜드",
    inviteCode: "CREAT2024",
    joinDate: "2025-08-15",
    reviewCount: 45,
    amount: 13500,
    settlementMonth: "2025-09",
    status: "completed"
  },
  {
    id: "SETTLE-002",
    partner: "크리에이티브 파트너",
    partnerCode: "creative",
    customer: "오디오 컴퍼니",
    inviteCode: "CREAT2024",
    joinDate: "2025-08-20",
    reviewCount: 38,
    amount: 11400,
    settlementMonth: "2025-09",
    status: "completed"
  },
  {
    id: "SETTLE-003",
    partner: "미디어 플러스",
    partnerCode: "media",
    customer: "홈데코 스토리",
    inviteCode: "MEDIA2024",
    joinDate: "2025-08-10",
    reviewCount: 52,
    amount: 15600,
    settlementMonth: "2025-09",
    status: "pending"
  },
  {
    id: "SETTLE-004",
    partner: "미디어 플러스",
    partnerCode: "media",
    customer: "피트니스 라이프",
    inviteCode: "MEDIA2024",
    joinDate: "2025-08-25",
    reviewCount: 67,
    amount: 20100,
    settlementMonth: "2025-09",
    status: "pending"
  },
  {
    id: "SETTLE-005",
    partner: "콘텐츠 메이커",
    partnerCode: "content",
    customer: "브랜드 X",
    inviteCode: "CONTE2024",
    joinDate: "2025-07-30",
    reviewCount: 73,
    amount: 21900,
    settlementMonth: "2025-09",
    status: "completed"
  },
  {
    id: "SETTLE-006",
    partner: "콘텐츠 메이커",
    partnerCode: "content",
    customer: "테크 이노베이션",
    inviteCode: "CONTE2024",
    joinDate: "2025-08-05",
    reviewCount: 41,
    amount: 12300,
    settlementMonth: "2025-09",
    status: "completed"
  },
  {
    id: "SETTLE-007",
    partner: "인플루언서 네트워크",
    partnerCode: "influencer",
    customer: "뉴트리션 컴퍼니",
    inviteCode: "INFLU2024",
    joinDate: "2025-08-12",
    reviewCount: 89,
    amount: 26700,
    settlementMonth: "2025-09",
    status: "processing"
  },
  {
    id: "SETTLE-008",
    partner: "인플루언서 네트워크",
    partnerCode: "influencer",
    customer: "푸드테크",
    inviteCode: "INFLU2024",
    joinDate: "2025-08-18",
    reviewCount: 35,
    amount: 10500,
    settlementMonth: "2025-09",
    status: "pending"
  }
];

// 정산 단가 (건당 300원)
const PRICE_PER_REVIEW = 300;

function goBackToMain() {
  if (typeof loadMainContent === "function") {
    loadMainContent();
  } else {
    history.back();
  }
}

// 고객 상세 정보 보기
function viewCustomerDetail(inviteCode, customerName) {
  const settlement = settlementData.find(s => s.inviteCode === inviteCode && s.customer === customerName);
  if (!settlement) return;

  const modalBody = document.getElementById('modal-body');
  const actionBtn = document.getElementById('modal-action-btn');

  modalBody.innerHTML = `
    <div style="margin-bottom: 20px;">
      <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #1f2937;">정산 상세 정보</h3>
      <div style="display: grid; grid-template-columns: 120px 1fr; gap: 12px; font-size: 14px;">
        <div style="color: #6b7280; font-weight: 500;">정산번호:</div>
        <div style="color: #1f2937; font-family: monospace;">${settlement.id}</div>
        <div style="color: #6b7280; font-weight: 500;">파트너사:</div>
        <div style="color: #1f2937; font-weight: 600;">${settlement.partner}</div>
        <div style="color: #6b7280; font-weight: 500;">고객명:</div>
        <div style="color: #1f2937; font-weight: 600;">${settlement.customer}</div>
        <div style="color: #6b7280; font-weight: 500;">초대코드:</div>
        <div style="color: #1f2937; font-family: monospace;">${settlement.inviteCode}</div>
        <div style="color: #6b7280; font-weight: 500;">가입일:</div>
        <div style="color: #1f2937;">${settlement.joinDate}</div>
        <div style="color: #6b7280; font-weight: 500;">정산월:</div>
        <div style="color: #1f2937;">${settlement.settlementMonth}</div>
        <div style="color: #6b7280; font-weight: 500;">상태:</div>
        <div><span class="status-badge ${getStatusClass(settlement.status)}">${getStatusText(settlement.status)}</span></div>
      </div>
    </div>
    <div style="margin-bottom: 20px;">
      <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #1f2937;">정산 계산</h3>
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="display: grid; grid-template-columns: 1fr auto; gap: 12px; margin-bottom: 8px;">
          <div style="color: #374151;">구매평 완료 건수</div>
          <div style="font-weight: 600; color: #3b82f6;">${settlement.reviewCount}건</div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr auto; gap: 12px; margin-bottom: 8px;">
          <div style="color: #374151;">건당 정산 단가</div>
          <div style="font-weight: 600; color: #374151;">₩${PRICE_PER_REVIEW.toLocaleString()}</div>
        </div>
        <hr style="margin: 12px 0; border: none; border-top: 1px solid #e5e7eb;">
        <div style="display: grid; grid-template-columns: 1fr auto; gap: 12px;">
          <div style="color: #1f2937; font-weight: 600; font-size: 16px;">총 정산 금액</div>
          <div style="font-weight: 700; color: #059669; font-size: 18px;">₩${settlement.amount.toLocaleString()}</div>
        </div>
      </div>
    </div>
    <div>
      <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #1f2937;">정산 기준</h3>
      <div style="color: #6b7280; font-size: 13px; line-height: 1.6;">
        • 매월 1일 기준으로 전월 완료된 구매평 건수 집계<br>
        • 캠페인 완료 기준으로 정산되므로 진행중 캠페인은 다음달 이월<br>
        • 건당 ₩${PRICE_PER_REVIEW.toLocaleString()}씩 지급 (${settlement.reviewCount}건 × ₩${PRICE_PER_REVIEW.toLocaleString()})
      </div>
    </div>
  `;

  // 상태에 따른 액션 버튼 설정
  if (settlement.status === 'pending') {
    actionBtn.textContent = '승인하기';
    actionBtn.onclick = () => {
      closeModal();
      approveSettlement(settlement.inviteCode, settlement.customer);
    };
  } else if (settlement.status === 'processing') {
    actionBtn.textContent = '처리하기';
    actionBtn.onclick = () => {
      closeModal();
      processSettlement(settlement.inviteCode, settlement.customer);
    };
  } else {
    actionBtn.textContent = '완료됨';
    actionBtn.disabled = true;
    actionBtn.style.background = '#d1d5db';
  }

  document.getElementById('customer-modal').style.display = 'block';
}

// 정산 승인
function approveSettlement(inviteCode, customerName) {
  const settlement = settlementData.find(s => s.inviteCode === inviteCode && s.customer === customerName);
  if (!settlement) return;

  if (confirm(`${customerName} 고객의 정산을 승인하시겠습니까?\n\n정산금액: ₩${settlement.amount.toLocaleString()}\n구매평 건수: ${settlement.reviewCount}건`)) {
    settlement.status = 'completed';

    updateSettlementTable();
    updateStats();

    alert(`${customerName} 고객의 정산이 승인되고 지급되었습니다.`);
  }
}

// 정산 처리
function processSettlement(inviteCode, customerName) {
  const settlement = settlementData.find(s => s.inviteCode === inviteCode && s.customer === customerName);
  if (!settlement) return;

  if (confirm(`${customerName} 고객의 정산을 처리하시겠습니까?\n\n정산금액: ₩${settlement.amount.toLocaleString()}`)) {
    settlement.status = 'completed';

    updateSettlementTable();
    updateStats();

    alert(`${customerName} 고객의 정산 처리가 완료되었습니다.`);
  }
}

// 모달 닫기
function closeModal() {
  document.getElementById('customer-modal').style.display = 'none';
}

// 검색 기능
function searchSettlements() {
  const searchInput = document.getElementById('search-input');
  const searchTerm = searchInput.value.toLowerCase();
  filterAndDisplaySettlements({ search: searchTerm });
}

// 검색 초기화
function resetSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('month-filter').value = '2025-09';
  document.getElementById('partner-filter').value = 'all';
  document.getElementById('status-filter').value = 'all';
  filterAndDisplaySettlements({});
}

// 필터링 및 표시 함수
function filterAndDisplaySettlements(filters = {}) {
  const { search = '', month = '2025-09', partner = 'all', status = 'all' } = filters;

  let filteredData = settlementData.filter(settlement => {
    // 검색 필터
    const matchesSearch =
      settlement.partner.toLowerCase().includes(search) ||
      settlement.customer.toLowerCase().includes(search) ||
      settlement.inviteCode.toLowerCase().includes(search) ||
      settlement.id.toLowerCase().includes(search);

    // 월별 필터
    const matchesMonth = settlement.settlementMonth === month;

    // 파트너 필터
    const matchesPartner = partner === 'all' || settlement.partnerCode === partner;

    // 상태 필터
    const matchesStatus = status === 'all' || settlement.status === status;

    return matchesSearch && matchesMonth && matchesPartner && matchesStatus;
  });

  // 정산금액 기준 내림차순 정렬
  filteredData.sort((a, b) => b.amount - a.amount);

  // 테이블 업데이트
  updateSettlementTable(filteredData);

  // 통계 업데이트
  updateStats(filteredData);
}

// 테이블 업데이트
function updateSettlementTable(data = settlementData) {
  const tbody = document.getElementById('settlement-tbody');
  if (!tbody) return;

  tbody.innerHTML = data.map(settlement => `
    <tr>
      <td>${settlement.partner}</td>
      <td>${settlement.customer}</td>
      <td>${settlement.inviteCode}</td>
      <td>${settlement.joinDate}</td>
      <td class="review-count">${settlement.reviewCount}</td>
      <td class="amount">₩${settlement.amount.toLocaleString()}</td>
      <td>${settlement.settlementMonth}</td>
      <td><span class="status-badge ${getStatusClass(settlement.status)}">${getStatusText(settlement.status)}</span></td>
      <td>
        <div class="action-buttons">
          <button class="action-btn view" onclick="viewCustomerDetail('${settlement.inviteCode}', '${settlement.customer}')">보기</button>
          ${getActionButton(settlement)}
        </div>
      </td>
    </tr>
  `).join('');
}

// 상태별 액션 버튼 반환
function getActionButton(settlement) {
  switch (settlement.status) {
    case 'pending':
      return `<button class="action-btn approve" onclick="approveSettlement('${settlement.inviteCode}', '${settlement.customer}')">승인</button>`;
    case 'processing':
      return `<button class="action-btn process" onclick="processSettlement('${settlement.inviteCode}', '${settlement.customer}')">처리</button>`;
    case 'completed':
      return `<button class="action-btn completed" disabled>완료</button>`;
    default:
      return '';
  }
}

// 상태 클래스 반환
function getStatusClass(status) {
  switch (status) {
    case 'completed': return 'green';
    case 'pending': return 'orange';
    case 'processing': return 'blue';
    default: return 'gray';
  }
}

// 상태 텍스트 반환
function getStatusText(status) {
  switch (status) {
    case 'completed': return '지급완료';
    case 'pending': return '지급대기';
    case 'processing': return '처리중';
    default: return '알 수 없음';
  }
}

// 통계 업데이트
function updateStats(data = settlementData) {
  // 파트너사 수 계산
  const uniquePartners = [...new Set(data.map(s => s.partnerCode))].length;

  // 상태별 금액 계산
  const pendingAmount = data.filter(s => s.status === 'pending').reduce((sum, s) => sum + s.amount, 0);
  const completedAmount = data.filter(s => s.status === 'completed').reduce((sum, s) => sum + s.amount, 0);

  // 총 구매평 건수
  const totalReviews = data.reduce((sum, s) => sum + s.reviewCount, 0);

  document.getElementById('total-partners').textContent = uniquePartners;
  document.getElementById('pending-amount').textContent = `₩${pendingAmount.toLocaleString()}`;
  document.getElementById('completed-amount').textContent = `₩${completedAmount.toLocaleString()}`;
  document.getElementById('total-reviews').textContent = totalReviews.toLocaleString();
}

// 엑셀 다운로드
function downloadExcel() {
  const monthFilter = document.getElementById('month-filter').value;
  const partnerFilter = document.getElementById('partner-filter').value;
  const statusFilter = document.getElementById('status-filter').value;
  const searchTerm = document.getElementById('search-input').value;

  // 현재 필터 조건에 맞는 데이터 가져오기
  let dataToExport = settlementData.filter(settlement => {
    const matchesSearch =
      settlement.partner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      settlement.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      settlement.inviteCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      settlement.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMonth = settlement.settlementMonth === monthFilter;
    const matchesPartner = partnerFilter === 'all' || settlement.partnerCode === partnerFilter;
    const matchesStatus = statusFilter === 'all' || settlement.status === statusFilter;

    return matchesSearch && matchesMonth && matchesPartner && matchesStatus;
  });

  // 정산금액 기준 내림차순 정렬
  dataToExport.sort((a, b) => b.amount - a.amount);

  // CSV 형식으로 변환
  const headers = ['정산번호', '파트너사', '고객명', '초대코드', '가입일', '구매평건수', '정산금액', '정산월', '상태'];

  let csvContent = headers.join(',') + '\n';

  dataToExport.forEach(settlement => {
    const row = [
      settlement.id,
      settlement.partner,
      settlement.customer,
      settlement.inviteCode,
      settlement.joinDate,
      settlement.reviewCount,
      settlement.amount,
      settlement.settlementMonth,
      getStatusText(settlement.status)
    ];
    csvContent += row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',') + '\n';
  });

  // 파일 다운로드
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `파트너정산_${monthFilter}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  alert(`${dataToExport.length}건의 정산 데이터가 다운로드되었습니다.`);
}

// 통계 카드 필터링
function filterByStat(category) {
  let filters = {};

  if (category === 'pending') {
    filters.status = 'pending';
  } else if (category === 'completed') {
    filters.status = 'completed';
  }

  document.getElementById('status-filter').value = filters.status || 'all';

  const searchTerm = document.getElementById('search-input').value;
  const monthFilter = document.getElementById('month-filter').value;
  const partnerFilter = document.getElementById('partner-filter').value;

  filterAndDisplaySettlements({
    search: searchTerm,
    month: monthFilter,
    partner: partnerFilter,
    status: filters.status || 'all'
  });

  // 활성 상태 표시
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(c => c.classList.remove('active'));
  document.querySelector(`[data-status="${category}"]`).classList.add('active');
}

// 파트너 정산 컴포넌트 초기화
function initPartnerSettlementComponent() {
  console.log("파트너 정산 관리 컴포넌트 초기화");

  // 검색 기능 이벤트 리스너
  const searchBtn = document.getElementById('search-btn');
  const resetBtn = document.getElementById('reset-btn');
  const excelBtn = document.getElementById('excel-btn');
  const searchInput = document.getElementById('search-input');
  const monthFilter = document.getElementById('month-filter');
  const partnerFilter = document.getElementById('partner-filter');
  const statusFilter = document.getElementById('status-filter');

  if (searchBtn) {
    searchBtn.addEventListener('click', searchSettlements);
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
        searchSettlements();
      }
    });
  }

  if (monthFilter) {
    monthFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const partnerValue = document.getElementById('partner-filter').value;
      const statusValue = document.getElementById('status-filter').value;
      filterAndDisplaySettlements({
        search: searchTerm,
        month: this.value,
        partner: partnerValue,
        status: statusValue
      });
    });
  }

  if (partnerFilter) {
    partnerFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const monthValue = document.getElementById('month-filter').value;
      const statusValue = document.getElementById('status-filter').value;
      filterAndDisplaySettlements({
        search: searchTerm,
        month: monthValue,
        partner: this.value,
        status: statusValue
      });
    });
  }

  if (statusFilter) {
    statusFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const monthValue = document.getElementById('month-filter').value;
      const partnerValue = document.getElementById('partner-filter').value;
      filterAndDisplaySettlements({
        search: searchTerm,
        month: monthValue,
        partner: partnerValue,
        status: this.value
      });
    });
  }

  // 통계 카드 클릭 이벤트
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function () {
      const category = card.getAttribute('data-status');
      if (['pending', 'completed'].includes(category)) {
        filterByStat(category);
      }
    });
  });

  // 모달 외부 클릭 시 닫기
  const modal = document.getElementById('customer-modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // 초기 데이터 로드
  filterAndDisplaySettlements({});
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.viewCustomerDetail = viewCustomerDetail;
window.approveSettlement = approveSettlement;
window.processSettlement = processSettlement;
window.closeModal = closeModal;
window.searchSettlements = searchSettlements;
window.resetSearch = resetSearch;
window.downloadExcel = downloadExcel;
window.filterAndDisplaySettlements = filterAndDisplaySettlements;
window.filterByStat = filterByStat;
window.initPartnerSettlementComponent = initPartnerSettlementComponent;