// 1:1 문의 처리 데이터
const inquiryData = [
  {
    id: "INQ-001",
    date: "2025-09-24 09:30",
    customer: "테크노 브랜드",
    type: "캠페인 문의",
    priority: "urgent",
    content: "캠페인 진행 상황 확인 요청",
    detail: "현재 진행 중인 아이폰 15 프로 케이스 구매평 캠페인의 진행률이 예상보다 느립니다. 목표 달성 가능성과 추가 조치가 필요한지 확인해 주세요.",
    status: "pending",
    assignee: "",
    category: "urgent"
  },
  {
    id: "INQ-002",
    date: "2025-09-24 08:45",
    customer: "오디오 컴퍼니",
    type: "결제 문의",
    priority: "urgent",
    content: "결제 승인 지연 관련",
    detail: "3일 전에 결제한 캠페인이 아직 승인되지 않았습니다. 결제 금액은 850,000원이며, 빠른 승인 처리 부탁드립니다.",
    status: "in-progress",
    assignee: "김관리",
    category: "urgent"
  },
  {
    id: "INQ-003",
    date: "2025-09-24 07:20",
    customer: "비약매직",
    type: "계정 문의",
    priority: "high",
    content: "로그인 오류 해결 요청",
    detail: "계정 로그인 시 '잘못된 자격 증명' 오류가 계속 발생합니다. 비밀번호 재설정도 시도했으나 동일한 문제가 지속됩니다.",
    status: "pending",
    assignee: "",
    category: "pending"
  },
  {
    id: "INQ-004",
    date: "2025-09-23 16:15",
    customer: "홈데코 스토리",
    type: "일반 문의",
    priority: "normal",
    content: "서비스 이용 방법 안내",
    detail: "처음 서비스를 이용하는데 캠페인 등록 절차가 복잡합니다. 단계별 가이드를 제공해 주시면 감사하겠습니다.",
    status: "completed",
    assignee: "박상담",
    category: "completed"
  },
  {
    id: "INQ-005",
    date: "2025-09-23 14:30",
    customer: "피트니스 라이프",
    type: "취소 요청",
    priority: "urgent",
    content: "캠페인 취소 및 환불 요청",
    detail: "홈트레이닝 용품 체험단 캠페인을 취소하고 전액 환불을 요청합니다. 내부 사정으로 캠페인 진행이 어려워졌습니다.",
    status: "in-progress",
    assignee: "이매니저",
    category: "urgent"
  },
  {
    id: "INQ-006",
    date: "2025-09-23 12:45",
    customer: "유기농 기업",
    type: "기술 지원",
    priority: "high",
    content: "API 연동 관련 문의",
    detail: "자체 시스템과 API 연동을 진행 중인데 인증 오류가 발생합니다. 기술 문서와 샘플 코드를 제공받을 수 있나요?",
    status: "completed",
    assignee: "최개발",
    category: "completed"
  },
  {
    id: "INQ-007",
    date: "2025-09-23 11:20",
    customer: "브랜드 X",
    type: "정산 문의",
    priority: "normal",
    content: "정산 내역 확인 요청",
    detail: "지난달 캠페인 정산 내역을 확인하고 싶습니다. 상세 리포트를 이메일로 발송해 주세요.",
    status: "completed",
    assignee: "정회계",
    category: "completed"
  },
  {
    id: "INQ-008",
    date: "2025-09-23 10:15",
    customer: "테크 이노베이션",
    type: "계정 문의",
    priority: "urgent",
    content: "계정 해킹 의심 신고",
    detail: "계정에 이상한 활동이 감지되어 해킹 의심됩니다. 즉시 계정을 보호하고 보안 점검을 요청합니다.",
    status: "closed",
    assignee: "보보안",
    category: "completed"
  }
];

// 담당자 목록
const assignees = [
  "김관리", "박상담", "이매니저", "최개발", "정회계", "보보안", "한서포트", "조운영"
];

function goBackToMain() {
  if (typeof loadMainContent === "function") {
    loadMainContent();
  } else {
    history.back();
  }
}

// 문의 상세 보기
function viewInquiry(id) {
  const inquiry = inquiryData.find(item => item.id === id);
  if (!inquiry) return;

  const modalBody = document.getElementById('modal-body');
  const actionBtn = document.getElementById('modal-action-btn');

  modalBody.innerHTML = `
    <div style="margin-bottom: 20px;">
      <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #1f2937;">문의 정보</h3>
      <div style="display: grid; grid-template-columns: 120px 1fr; gap: 12px; font-size: 14px;">
        <div style="color: #6b7280; font-weight: 500;">문의번호:</div>
        <div style="color: #1f2937; font-family: monospace;">${inquiry.id}</div>
        <div style="color: #6b7280; font-weight: 500;">접수일시:</div>
        <div style="color: #1f2937;">${inquiry.date}</div>
        <div style="color: #6b7280; font-weight: 500;">고객명:</div>
        <div style="color: #1f2937; font-weight: 600;">${inquiry.customer}</div>
        <div style="color: #6b7280; font-weight: 500;">문의유형:</div>
        <div style="color: #1f2937;">${inquiry.type}</div>
        <div style="color: #6b7280; font-weight: 500;">우선순위:</div>
        <div><span class="priority-badge ${inquiry.priority}">${getPriorityText(inquiry.priority)}</span></div>
        <div style="color: #6b7280; font-weight: 500;">상태:</div>
        <div><span class="status-badge ${getStatusClass(inquiry.status)}">${getStatusText(inquiry.status)}</span></div>
        <div style="color: #6b7280; font-weight: 500;">담당자:</div>
        <div style="color: #1f2937; font-weight: 500;">${inquiry.assignee || '미배정'}</div>
      </div>
    </div>
    <div style="margin-bottom: 20px;">
      <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; color: #1f2937;">문의 내용</h3>
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <div style="font-weight: 600; margin-bottom: 8px; color: #1f2937;">${inquiry.content}</div>
        <div style="color: #374151; line-height: 1.6;">${inquiry.detail}</div>
      </div>
    </div>
  `;

  // 상태에 따른 액션 버튼 설정
  if (inquiry.status === 'pending') {
    actionBtn.textContent = '배정하기';
    actionBtn.onclick = () => {
      closeModal();
      assignInquiry(id);
    };
  } else if (inquiry.status === 'in-progress') {
    actionBtn.textContent = '완료하기';
    actionBtn.onclick = () => {
      closeModal();
      completeInquiry(id);
    };
  } else if (inquiry.status === 'completed') {
    actionBtn.textContent = '종료하기';
    actionBtn.onclick = () => {
      closeModal();
      closeInquiry(id);
    };
  } else {
    actionBtn.textContent = '재개하기';
    actionBtn.onclick = () => {
      closeModal();
      reopenInquiry(id);
    };
  }

  document.getElementById('inquiry-modal').style.display = 'block';
}

// 문의 배정
function assignInquiry(id) {
  const inquiry = inquiryData.find(item => item.id === id);
  if (!inquiry) return;

  const assignee = prompt(
    `문의를 배정할 담당자를 선택하세요:\n\n` +
    assignees.map((name, index) => `${index + 1}. ${name}`).join('\n') +
    `\n\n번호를 입력하세요 (1-${assignees.length}):`
  );

  const assigneeIndex = parseInt(assignee) - 1;
  if (assigneeIndex >= 0 && assigneeIndex < assignees.length) {
    inquiry.assignee = assignees[assigneeIndex];
    inquiry.status = 'in-progress';

    updateInquiryTable();
    updateStats();

    alert(`${inquiry.id} 문의가 ${inquiry.assignee}에게 배정되었습니다.`);
  }
}

// 문의 완료
function completeInquiry(id) {
  const response = prompt(`${id} 문의 처리 완료 사유를 입력하세요:`);
  if (response) {
    const inquiry = inquiryData.find(item => item.id === id);
    if (inquiry) {
      inquiry.status = 'completed';
      inquiry.response = response;

      updateInquiryTable();
      updateStats();

      alert(`${id} 문의가 완료 처리되었습니다.`);
    }
  }
}

// 문의 종료
function closeInquiry(id) {
  if (confirm(`${id} 문의를 종료하시겠습니까?\n종료된 문의는 더 이상 활성 상태가 아닙니다.`)) {
    const inquiry = inquiryData.find(item => item.id === id);
    if (inquiry) {
      inquiry.status = 'closed';

      updateInquiryTable();
      updateStats();

      alert(`${id} 문의가 종료되었습니다.`);
    }
  }
}

// 문의 재개
function reopenInquiry(id) {
  if (confirm(`${id} 문의를 재개하시겠습니까?`)) {
    const inquiry = inquiryData.find(item => item.id === id);
    if (inquiry) {
      inquiry.status = inquiry.assignee ? 'in-progress' : 'pending';

      updateInquiryTable();
      updateStats();

      alert(`${id} 문의가 재개되었습니다.`);
    }
  }
}

// 모달 닫기
function closeModal() {
  document.getElementById('inquiry-modal').style.display = 'none';
}

// 검색 기능
function searchInquiries() {
  const searchInput = document.getElementById('search-input');
  const searchTerm = searchInput.value.toLowerCase();
  filterAndDisplayInquiries({ search: searchTerm });
}

// 검색 초기화
function resetSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('priority-filter').value = 'all';
  document.getElementById('status-filter').value = 'all';
  filterAndDisplayInquiries({});
}

// 필터링 및 표시 함수
function filterAndDisplayInquiries(filters = {}) {
  const { search = '', priority = 'all', status = 'all' } = filters;

  let filteredData = inquiryData.filter(inquiry => {
    // 검색 필터
    const matchesSearch =
      inquiry.customer.toLowerCase().includes(search) ||
      inquiry.content.toLowerCase().includes(search) ||
      inquiry.detail.toLowerCase().includes(search) ||
      inquiry.id.toLowerCase().includes(search) ||
      inquiry.type.toLowerCase().includes(search);

    // 우선순위 필터
    const matchesPriority = priority === 'all' || inquiry.priority === priority;

    // 상태 필터
    const matchesStatus = status === 'all' || inquiry.status === status;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  // 테이블 업데이트
  updateInquiryTable(filteredData);

  // 통계 업데이트
  updateStats(filteredData);
}

// 테이블 업데이트
function updateInquiryTable(data = inquiryData) {
  const tbody = document.getElementById('inquiry-tbody');
  if (!tbody) return;

  tbody.innerHTML = data.map(inquiry => `
    <tr>
      <td>${inquiry.id}</td>
      <td>${inquiry.date}</td>
      <td>${inquiry.customer}</td>
      <td>${inquiry.type}</td>
      <td><span class="priority-badge ${inquiry.priority}">${getPriorityText(inquiry.priority)}</span></td>
      <td>${inquiry.content}</td>
      <td><span class="status-badge ${getStatusClass(inquiry.status)}">${getStatusText(inquiry.status)}</span></td>
      <td>${inquiry.assignee || '-'}</td>
      <td>
        <div class="action-buttons">
          <button class="action-btn view" onclick="viewInquiry('${inquiry.id}')">보기</button>
          ${getActionButton(inquiry)}
        </div>
      </td>
    </tr>
  `).join('');
}

// 상태별 액션 버튼 반환
function getActionButton(inquiry) {
  switch (inquiry.status) {
    case 'pending':
      return `<button class="action-btn assign" onclick="assignInquiry('${inquiry.id}')">배정</button>`;
    case 'in-progress':
      return `<button class="action-btn complete" onclick="completeInquiry('${inquiry.id}')">완료</button>`;
    case 'completed':
      return `<button class="action-btn close" onclick="closeInquiry('${inquiry.id}')">종료</button>`;
    case 'closed':
      return `<button class="action-btn reopen" onclick="reopenInquiry('${inquiry.id}')">재개</button>`;
    default:
      return '';
  }
}

// 우선순위 텍스트 반환
function getPriorityText(priority) {
  switch (priority) {
    case 'urgent': return '긴급';
    case 'high': return '높음';
    case 'normal': return '보통';
    case 'low': return '낮음';
    default: return '알 수 없음';
  }
}

// 상태 클래스 반환
function getStatusClass(status) {
  switch (status) {
    case 'pending': return 'orange';
    case 'in-progress': return 'blue';
    case 'completed': return 'green';
    case 'closed': return 'gray';
    default: return 'gray';
  }
}

// 상태 텍스트 반환
function getStatusText(status) {
  switch (status) {
    case 'pending': return '처리대기';
    case 'in-progress': return '처리중';
    case 'completed': return '처리완료';
    case 'closed': return '종료';
    default: return '알 수 없음';
  }
}

// 통계 업데이트
function updateStats(data = inquiryData) {
  const totalCount = data.length;
  const urgentCount = data.filter(i => i.priority === 'urgent').length;
  const pendingCount = data.filter(i => i.status === 'pending').length;
  const completedCount = data.filter(i => i.status === 'completed').length;

  document.getElementById('total-count').textContent = totalCount;
  document.getElementById('urgent-count').textContent = urgentCount;
  document.getElementById('pending-count').textContent = pendingCount;
  document.getElementById('completed-count').textContent = completedCount;
}

// 엑셀 다운로드
function downloadExcel() {
  const priorityFilter = document.getElementById('priority-filter').value;
  const statusFilter = document.getElementById('status-filter').value;
  const searchTerm = document.getElementById('search-input').value;

  // 현재 필터 조건에 맞는 데이터 가져오기
  let dataToExport = inquiryData.filter(inquiry => {
    const matchesSearch =
      inquiry.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.detail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPriority = priorityFilter === 'all' || inquiry.priority === priorityFilter;
    const matchesStatus = statusFilter === 'all' || inquiry.status === statusFilter;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  // CSV 형식으로 변환
  const headers = ['문의번호', '접수일시', '고객명', '문의유형', '우선순위', '문의내용', '상세내용', '상태', '담당자'];

  let csvContent = headers.join(',') + '\n';

  dataToExport.forEach(inquiry => {
    const row = [
      inquiry.id,
      inquiry.date,
      inquiry.customer,
      inquiry.type,
      getPriorityText(inquiry.priority),
      inquiry.content,
      inquiry.detail,
      getStatusText(inquiry.status),
      inquiry.assignee || '미배정'
    ];
    csvContent += row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',') + '\n';
  });

  // 파일 다운로드
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `문의처리내역_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  alert(`${dataToExport.length}건의 문의 내역이 다운로드되었습니다.`);
}

// 통계 카드 필터링
function filterByStat(category) {
  let filters = {};

  if (category === 'urgent') {
    filters.priority = 'urgent';
  } else if (category === 'pending') {
    filters.status = 'pending';
  } else if (category === 'completed') {
    filters.status = 'completed';
  }

  document.getElementById('priority-filter').value = filters.priority || 'all';
  document.getElementById('status-filter').value = filters.status || 'all';

  const searchTerm = document.getElementById('search-input').value;
  filterAndDisplayInquiries({
    search: searchTerm,
    priority: filters.priority || 'all',
    status: filters.status || 'all'
  });

  // 활성 상태 표시
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(c => c.classList.remove('active'));
  document.querySelector(`[data-status="${category}"]`).classList.add('active');
}

// 1:1 문의 처리 컴포넌트 초기화
function initInquiryProcessingComponent() {
  console.log("1:1 문의 처리 컴포넌트 초기화");

  // 검색 기능 이벤트 리스너
  const searchBtn = document.getElementById('search-btn');
  const resetBtn = document.getElementById('reset-btn');
  const excelBtn = document.getElementById('excel-btn');
  const searchInput = document.getElementById('search-input');
  const priorityFilter = document.getElementById('priority-filter');
  const statusFilter = document.getElementById('status-filter');

  if (searchBtn) {
    searchBtn.addEventListener('click', searchInquiries);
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
        searchInquiries();
      }
    });
  }

  if (priorityFilter) {
    priorityFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const statusValue = document.getElementById('status-filter').value;
      filterAndDisplayInquiries({
        search: searchTerm,
        priority: this.value,
        status: statusValue
      });
    });
  }

  if (statusFilter) {
    statusFilter.addEventListener('change', function() {
      const searchTerm = document.getElementById('search-input').value;
      const priorityValue = document.getElementById('priority-filter').value;
      filterAndDisplayInquiries({
        search: searchTerm,
        priority: priorityValue,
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
      filterByStat(category);
    });
  });

  // 모달 외부 클릭 시 닫기
  const modal = document.getElementById('inquiry-modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // 초기 데이터 로드
  filterAndDisplayInquiries({});
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.viewInquiry = viewInquiry;
window.assignInquiry = assignInquiry;
window.completeInquiry = completeInquiry;
window.closeInquiry = closeInquiry;
window.reopenInquiry = reopenInquiry;
window.closeModal = closeModal;
window.searchInquiries = searchInquiries;
window.resetSearch = resetSearch;
window.downloadExcel = downloadExcel;
window.filterAndDisplayInquiries = filterAndDisplayInquiries;
window.filterByStat = filterByStat;
window.initInquiryProcessingComponent = initInquiryProcessingComponent;