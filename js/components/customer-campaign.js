// 고객 캠페인 관리 JavaScript (대시보드 로더용)


function applySearch() {
  const input = document.querySelector(".search-input");
  const keyword = (input?.value || "").trim().toLowerCase();
  const items = document.querySelectorAll(".campaign-item");
  items.forEach((item) => {
    const text = item.textContent?.toLowerCase() || "";
    item.style.display = keyword && !text.includes(keyword) ? "none" : "";
  });
}

function resetSearch() {
  const input = document.querySelector(".search-input");
  if (input) input.value = "";
  const items = document.querySelectorAll(".campaign-item");
  items.forEach((item) => (item.style.display = ""));
}

// 초기화 훅 (필요 시 확장)
function initCustomerCampaign() {
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        applySearch();
      }
    });
  }

  // 읽음 상태 초기화
  initializeReadStatus();
}

// 캠페인 상세보기 관련 함수들
function showCampaignDetail(campaignId) {
  const modal = document.getElementById("campaignDetailModal");
  if (modal) modal.style.display = "block";
}

function hideCampaignDetail() {
  const modal = document.getElementById("campaignDetailModal");
  if (modal) modal.style.display = "none";
}

function downloadManuscriptGuide() {
  // 원고가이드 엑셀 파일 다운로드
  const link = document.createElement('a');
  link.href = '/files/manuscript-guide.xlsx';
  link.download = '원고가이드.xlsx';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  alert('원고가이드가 다운로드됩니다.');
}

function showManuscriptUpload() {
  const uploadArea = document.getElementById("manuscriptUploadArea");
  if (uploadArea) {
    uploadArea.style.display = uploadArea.style.display === "none" ? "block" : "none";
  }
}

function handleManuscriptUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const fileName = file.name;
    const uploadText = document.querySelector('#manuscriptUploadArea .upload-text');
    if (uploadText) {
      uploadText.textContent = fileName;
    }
    alert(`원고 파일 "${fileName}"이 선택되었습니다.`);
  }
}

function searchPostcode() {
  // 다음 우편번호 API 연동 (실제 구현시 사용)
  alert('우편번호 검색 기능입니다.\n실제로는 다음(카카오) 우편번호 API와 연동됩니다.');

  // 임시 데모 데이터
  document.getElementById('returnPostcode').value = '06292';
  document.getElementById('returnAddress').value = '서울특별시 강남구 역삼동 테헤란로 123';
}

function saveReturnAddress() {
  const name = document.getElementById('returnName').value;
  const phone = document.getElementById('returnPhone').value;
  const address = document.getElementById('returnAddress').value;

  if (!name || !phone || !address) {
    alert('모든 필수 정보를 입력해주세요.');
    return;
  }

  alert('반송 주소가 저장되었습니다.');
}


// 문의 아이템 펼치기/접기 기능
function toggleInquiry(element) {
  const content = element.querySelector('.inquiry-content');
  const answer = element.querySelector('.answer-content');
  const isExpanded = element.classList.contains('expanded');

  if (isExpanded) {
    // 접기
    element.classList.remove('expanded');
    if (content) content.style.display = 'none';
    if (answer) answer.style.display = 'none';
  } else {
    // 펼치기
    element.classList.add('expanded');
    if (content) content.style.display = 'block';
    if (answer) answer.style.display = 'block';
  }
}

// NEW 알림 관리 기능
function markAsRead(type, id) {
  if (type === 'update') {
    const updateItem = document.querySelector(`[data-update-id="${id}"]`);
    if (updateItem) {
      updateItem.classList.remove('new');
      const newBadge = updateItem.querySelector('.new-badge');
      if (newBadge) {
        newBadge.remove();
      }
    }
  } else if (type === 'inquiry') {
    const inquiryItem = document.querySelector(`[data-inquiry-id="${id}"]`);
    if (inquiryItem) {
      inquiryItem.classList.remove('new');
      const newBadge = inquiryItem.querySelector('.new-badge');
      if (newBadge) {
        newBadge.remove();
      }
    }
  }

  // 로컬 스토리지에 읽음 상태 저장
  const readItems = JSON.parse(localStorage.getItem('readItems') || '[]');
  if (!readItems.includes(id)) {
    readItems.push(id);
    localStorage.setItem('readItems', JSON.stringify(readItems));
  }

  // 캠페인 대시보드의 NEW 알림 업데이트
  updateCampaignNewIndicator();
}

// 캠페인 상세보기 열 때 NEW 알림 제거
function showCampaignDetail(campaignId) {
  const modal = document.getElementById("campaignDetailModal");
  if (modal) {
    modal.style.display = "block";

    // 모든 업데이트를 읽음 처리
    const updateItems = document.querySelectorAll('.update-item.new');
    updateItems.forEach(item => {
      const updateId = item.getAttribute('data-update-id');
      if (updateId) {
        markAsRead('update', updateId);
      }
    });
  }
}

// 캠페인 대시보드의 NEW 인디케이터 업데이트
function updateCampaignNewIndicator() {
  const hasNewUpdates = document.querySelectorAll('.update-item.new').length > 0 || document.querySelectorAll('.inquiry-item.new').length > 0;
  const newIndicators = document.querySelectorAll('.campaign-new-indicator');

  newIndicators.forEach(indicator => {
    if (hasNewUpdates) {
      indicator.style.display = 'block';
    } else {
      indicator.style.display = 'none';
    }
  });
}

// 새 문의 등록 시 NEW 상태 추가
function submitInquiry() {
  const titleInput = document.getElementById('inquiryTitle');
  const contentInput = document.getElementById('inquiryContent');
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    alert('제목과 내용을 모두 입력해주세요.');
    return;
  }

  const inquiryList = document.querySelector('.inquiry-list');
  const currentDate = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });

  const inquiryId = 'inquiry-' + Date.now();

  // 새 문의 아이템 생성 (NEW 상태로)
  const inquiryItem = document.createElement('div');
  inquiryItem.className = 'inquiry-item new';
  inquiryItem.setAttribute('data-inquiry-id', inquiryId);
  inquiryItem.innerHTML = `
    <div class="inquiry-header">
      <span class="inquiry-title">Q. ${title}</span>
      <span class="inquiry-date">${currentDate}</span>
      <span class="inquiry-status pending">답변대기</span>
      <span class="new-badge">NEW</span>
      <span class="expand-icon">▼</span>
    </div>
    <div class="inquiry-content" style="display: none;">
      ${content}
    </div>
  `;

  // 클릭 이벤트 추가
  inquiryItem.onclick = function() { toggleInquiry(this); };

  // 맨 위에 추가
  inquiryList.insertBefore(inquiryItem, inquiryList.firstChild);

  // 입력 필드 초기화
  titleInput.value = '';
  contentInput.value = '';

  // 캠페인 대시보드 NEW 인디케이터 업데이트
  updateCampaignNewIndicator();

  alert('문의가 등록되었습니다. 빠른 시일 내에 답변드리겠습니다.');
}

// 페이지 로드 시 읽음 상태 확인
function initializeReadStatus() {
  const readItems = JSON.parse(localStorage.getItem('readItems') || '[]');

  // 읽은 업데이트 아이템들의 NEW 상태 제거
  readItems.forEach(id => {
    const updateItem = document.querySelector(`[data-update-id="${id}"]`);
    if (updateItem) {
      updateItem.classList.remove('new');
      const newBadge = updateItem.querySelector('.new-badge');
      if (newBadge) {
        newBadge.remove();
      }
    }
  });

  // 캠페인 대시보드 NEW 인디케이터 업데이트
  setTimeout(updateCampaignNewIndicator, 100);
}

// 전역 노출 (inline 핸들러/로더에서 접근 가능)
window.applySearch = applySearch;
window.resetSearch = resetSearch;
window.initCustomerCampaign = initCustomerCampaign;
window.showCampaignDetail = showCampaignDetail;
window.hideCampaignDetail = hideCampaignDetail;
window.downloadManuscriptGuide = downloadManuscriptGuide;
window.showManuscriptUpload = showManuscriptUpload;
window.handleManuscriptUpload = handleManuscriptUpload;
window.searchPostcode = searchPostcode;
window.saveReturnAddress = saveReturnAddress;
window.submitInquiry = submitInquiry;
window.toggleInquiry = toggleInquiry;
window.showCampaignDetail = showCampaignDetail;
window.markAsRead = markAsRead;
window.initializeReadStatus = initializeReadStatus;
window.updateCampaignNewIndicator = updateCampaignNewIndicator;
