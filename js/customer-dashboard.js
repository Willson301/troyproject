// TROY 로고 클릭 시 홈으로 이동 (로그인 상태 유지)
function goToHome() {
  // 이미 로그인된 상태이므로 현재 대시보드 유지
  // 아무 동작 없음
}

// 공지사항 페이지로 이동
function showNoticeBoard() {
  window.location.href = "notice-board.html";
}

// 서비스 소개 페이지로 이동
function showServiceInfo() {
  window.location.href = "service-info.html";
}

// 서비스 소개 로드 함수
function loadServiceInfo() {
  const mainContent = document.querySelector('.main-content');
  
  // 서비스 소개 HTML 로드
  fetch('../html/components/service-intro.html')
    .then(response => response.text())
    .then(html => {
      mainContent.innerHTML = html;
      
      // CSS 파일 로드
      if (!document.querySelector('link[href*="service-intro.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '../css/service-intro.css';
        document.head.appendChild(link);
      }
      
      // JavaScript 파일 로드
      if (!document.querySelector('script[src*="service-intro.js"]')) {
        const script = document.createElement('script');
        script.src = '../js/service-intro.js';
        document.head.appendChild(script);
      }
    })
    .catch(error => {
      console.error('서비스 소개 로드 중 오류:', error);
      mainContent.innerHTML = '<div class="error-message">서비스 소개를 불러오는 중 오류가 발생했습니다.</div>';
    });
}

// 캠페인 로드 함수
function loadCampaigns() {
  console.log("loadCampaigns 함수 시작");
  const campaigns = JSON.parse(localStorage.getItem("troyCampaigns") || "[]");
  console.log("저장된 캠페인 수:", campaigns.length);

  const campaignList = document.querySelector(".campaign-list");
  console.log("campaignList 요소:", campaignList);

  if (!campaignList) {
    console.error("캠페인 리스트 요소를 찾을 수 없습니다!");
    return;
  }

  // 기존 정적 캠페인 항목들 제거 (헤더는 유지)
  const existingItems = campaignList.querySelectorAll(".campaign-item");
  existingItems.forEach((item) => item.remove());

  // 저장된 캠페인들을 동적으로 생성
  campaigns.forEach((campaign) => {
    const campaignItem = createCampaignItem(campaign);
    campaignList.appendChild(campaignItem);
  });

  // 캠페인이 없으면 빈 상태 메시지 표시
  if (campaigns.length === 0) {
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "empty-campaign-message";
    emptyMessage.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <p>등록된 캠페인이 없습니다.</p>
                <p>새로운 캠페인을 등록해보세요!</p>
            </div>
        `;
    campaignList.appendChild(emptyMessage);
  }
}

function createCampaignItem(campaign) {
  const item = document.createElement("div");
  item.className = "campaign-item";

  // 캠페인 타입별 한글 변환
  const getKoreanCampaignType = (type) => {
    const types = {
      product: "제품형",
      delivery: "유입형",
    };
    return types[type] || type;
  };

  // 플랫폼별 한글 변환
  const getKoreanPlatform = (platform) => {
    const platforms = {
      coupang: "쿠팡",
      naver: "네이버",
      amazon: "아마존",
    };
    return platforms[platform] || platform;
  };

  // 미션별 플랫폼 + 서비스명 조합 변환
  const getServiceTag = (platform, mission) => {
    const platformKr = getKoreanPlatform(platform);
    let serviceTag = "";

    switch (mission) {
      case "rocket-review":
        serviceTag = `${platformKr}구매평`;
        break;
      case "rocket-premium-photo":
        serviceTag = `${platformKr}포토구매평`;
        break;
      case "fake-purchase":
        serviceTag = `${platformKr}가구매평`;
        break;
      default:
        serviceTag = `${platformKr}구매평`;
    }

    return serviceTag;
  };

  // 상태별 한글 및 색상 변환
  const getStatusInfo = (status) => {
    const statuses = {
      pending: { text: "승인대기", color: "#f39c12" },
      approved: { text: "승인완료", color: "#27ae60" },
      in_progress: { text: "진행중", color: "#3498db" },
      completed: { text: "완료", color: "#95a5a6" },
    };
    return statuses[status] || { text: status, color: "#666" };
  };

  const statusInfo = getStatusInfo(campaign.status);
  const platformKr = getKoreanPlatform(campaign.platform);
  const campaignTypeKr = getKoreanCampaignType(campaign.campaignType);
  const serviceTagKr = getServiceTag(campaign.platform, campaign.mission);

  item.innerHTML = `
        <div class="campaign-image">
            ${
              campaign.mainImage
                ? `<img src="${campaign.mainImage.src}" alt="제품 이미지" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">`
                : '<div style="width: 60px; height: 60px; background: #f5f5f5; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #999;">이미지</div>'
            }
        </div>
        <div class="campaign-info">
            <h3>${campaign.brandName} ${campaign.productTitle}</h3>
            <div class="campaign-id">CU${campaign.id}</div>
            <div class="campaign-tags">
                <span class="tag">${platformKr}</span>
                <span class="tag">${campaignTypeKr}</span>
                <span class="tag">${serviceTagKr}</span>
            </div>
        </div>
        <div class="campaign-status" style="color: ${statusInfo.color};">
            ${statusInfo.text}
        </div>
        <div class="campaign-status">0/${campaign.quantity}</div>
        <div class="campaign-status">${formatDateRange(
          campaign.startDate,
          campaign.endDate
        )}</div>
        <div class="campaign-actions">
            <button class="action-btn" onclick="viewCampaignDetails('${
              campaign.id
            }')">상세보기</button>
            <button class="action-btn secondary" onclick="manageCampaign('${
              campaign.id
            }')">관리</button>
        </div>
    `;

  return item;
}

function formatDateRange(startDate, endDate) {
  if (!startDate || !endDate) return "날짜 미설정";

  const start = new Date(startDate).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  const end = new Date(endDate).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });

  return `${start} ~ ${end}`;
}

function viewCampaignDetails(campaignId) {
  const campaigns = JSON.parse(localStorage.getItem("troyCampaigns") || "[]");
  const campaign = campaigns.find((c) => c.id == campaignId);

  if (campaign) {
    alert(
      `캠페인 상세 정보:\n\n제품: ${campaign.productTitle}\n브랜드: ${
        campaign.brandName
      }\n수량: ${campaign.quantity}개\n견적: ₩${
        campaign.estimate?.totalAmount?.toLocaleString() || "0"
      }`
    );
  }
}

function manageCampaign(campaignId) {
  alert(`캠페인 ${campaignId} 관리 기능은 준비 중입니다.`);
}

// 테스트용 캠페인 데이터 생성
function createTestCampaign() {
  // 기존 데이터 지우고 새로 생성 (개발용)
  localStorage.removeItem("troyCampaigns");

  const existingCampaigns = JSON.parse(
    localStorage.getItem("troyCampaigns") || "[]"
  );

  // 이미 테스트 데이터가 있으면 추가하지 않음
  if (existingCampaigns.length > 0) return;

  const testCampaign = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    productUrl: "https://www.coupang.com/vp/products/test",
    productTitle: "퀵드라이 남자팬티 기능성 항균 남성드로즈 고탄력 사각팬티",
    productPrice: "15,800",
    brandName: "버드하모니",
    productCategory: "패션의류/잡화>남성패션>속옷/잠옷>팬티",
    mainImage: {
      src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjZjVmNWY1Ii8+Cjx0ZXh0IHg9IjMwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7snbTrr7jspIw8L3RleHQ+Cjwvc3ZnPgo=",
      name: "test-image",
      type: "image",
    },
    campaignType: "product",
    platform: "coupang",
    mission: "rocket-review",
    quantity: "150",
    startDate: "2024-09-01",
    endDate: "2024-09-30",
    keywords: "남자팬티, 기능성, 항균",
    hashtagKeywords: "#남자팬티 #기능성 #항균",
    selectedOptions: {
      reviewScript: "provide",
      slotAdded: true,
      taxInvoice: false,
    },
    estimate: {
      totalAmount: 1880000,
      productCost: 1580000,
      campaignCost: 300000,
      photoCost: 0,
      slotCost: 0,
      taxIncluded: false,
    },
    status: "pending",
    requirements: "테스트 캠페인입니다.",
  };

  const campaigns = [testCampaign];
  localStorage.setItem("troyCampaigns", JSON.stringify(campaigns));
  console.log("테스트 캠페인 데이터 생성됨:", testCampaign);
}

// 캠페인 등록 모달 열기
function openCampaignModal() {
  const modal = document.getElementById('campaignModal');
  const modalBody = document.getElementById('campaignModalBody');

  // campaign-create.html의 body 내용 로드
  fetch('../html/campaign-create.html')
    .then(response => response.text())
    .then(html => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const bodyContent = doc.body.innerHTML;
      modalBody.innerHTML = bodyContent;

      // CSS 파일 로드
      if (!document.querySelector('link[href*="campaign-create.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '../css/campaign-create.css';
        document.head.appendChild(link);
      }

      // JS 기능들을 직접 정의하고 실행
      setTimeout(() => {
        initializeCampaignCreateFunctions();
        modal.style.display = 'block';
      }, 100);
    })
    .catch(error => {
      console.error('캠페인 등록 모달 로드 중 오류:', error);
      alert('캠페인 등록 화면을 불러오는 중 오류가 발생했습니다.');
    });
}

// 캠페인 등록 모달 닫기
function closeCampaignModal() {
  const modal = document.getElementById('campaignModal');
  modal.style.display = 'none';
}

// 모달 외부 클릭 방지 (X 버튼으로만 닫을 수 있음)
window.onclick = function(event) {
  const modal = document.getElementById('campaignModal');
  // 외부 클릭해도 모달이 닫히지 않도록 주석 처리
  // if (event.target === modal) {
  //   modal.style.display = 'none';
  // }
}

// 캠페인 생성 모달용 JavaScript 함수들
function initializeCampaignCreateFunctions() {
  // 전역 변수들
  window.selectedCampaignType = "";
  window.selectedPlatform = "";
  window.selectedMission = "";

  // 플랫폼 선택
  window.selectPlatform = function(card, platform) {
    document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    window.selectedPlatform = platform;
  };

  // 캠페인 타입 선택
  window.selectCampaignType = function(card, type) {
    document.querySelectorAll('.campaign-type-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    window.selectedCampaignType = type;
  };

  // 미션 선택
  window.selectMission = function(card, mission) {
    document.querySelectorAll('.campaign-type-grid .campaign-type-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    window.selectedMission = mission;

    // 모든 안내문 숨김
    document.querySelectorAll('.rocket-review-notice, .rocket-premium-photo-notice, .fake-purchase-notice').forEach(notice => {
      notice.style.display = 'none';
    });

    // 선택된 미션에 따라 안내문 표시
    switch(mission) {
      case 'rocket-review':
        const rocketNotice = document.getElementById('rocketReviewNotice');
        if (rocketNotice) rocketNotice.style.display = 'block';
        break;
      case 'rocket-premium-photo':
        const premiumNotice = document.getElementById('rocketPremiumPhotoNotice');
        if (premiumNotice) premiumNotice.style.display = 'block';
        break;
      case 'fake-purchase':
        const fakeNotice = document.getElementById('fakePurchaseNotice');
        if (fakeNotice) fakeNotice.style.display = 'block';
        break;
    }
  };

  // 수량 조정
  window.adjustQuantity = function(inputId, amount) {
    const input = document.getElementById(inputId);
    if (input) {
      const currentValue = parseInt(input.value) || 0;
      const newValue = Math.max(50, currentValue + amount);
      input.value = newValue;
    }
  };

  // 제품 가격 조정
  window.adjustProductPrice = function(amount) {
    const input = document.getElementById('productPrice');
    if (input) {
      const currentValue = parseInt(input.value.replace(/,/g, '')) || 0;
      const newValue = Math.max(0, currentValue + amount);
      input.value = newValue.toLocaleString();
    }
  };

  // 이미지 업로드 처리
  const imageInput = document.getElementById('imageInput');
  const imageUpload = document.getElementById('imageUpload');

  if (imageInput) {
    imageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          imageUpload.innerHTML = `<img src="${e.target.result}" style="max-width: 100%; max-height: 200px; object-fit: contain;">`;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 폼 제출 처리
  const campaignForm = document.getElementById('campaignForm');
  if (campaignForm) {
    campaignForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('캠페인이 등록되었습니다!');
      closeCampaignModal();
    });
  }

  // 대시보드로 돌아가기 버튼 숨김 처리
  const backBtn = document.querySelector('.back-btn');
  if (backBtn) {
    backBtn.style.display = 'none';
  }

  console.log('캠페인 생성 함수들이 초기화되었습니다.');
}

// 이벤트 리스너
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM 로드 완료");

  try {
    // 테스트용 캠페인 데이터 생성 (개발 단계에서만)
    console.log("테스트 캠페인 생성 시작");
    createTestCampaign();

    // 기본값으로 캠페인 현황 대시보드 로드
    console.log("캠페인 현황 대시보드 로드 시작");
    loadCustomerCampaign();
    console.log("캠페인 현황 대시보드 로드 완료");
  } catch (error) {
    console.error("에러 발생:", error);
  }

  // 로그아웃 기능
  const logoutBtn = document.querySelector(".logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      window.location.href = "/";
    });
  }

  // 메뉴 아이템 클릭 이벤트
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("click", function () {
      document
        .querySelectorAll(".menu-item")
        .forEach((i) => i.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // 액션 버튼 클릭 이벤트
  document.querySelectorAll(".action-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      alert("이 기능은 준비 중입니다.");
    });
  });

  // 채팅 상담 버튼
  document.querySelector(".chat-button").addEventListener("click", function () {
    alert("채팅 상담 기능은 준비 중입니다.");
  });
});
