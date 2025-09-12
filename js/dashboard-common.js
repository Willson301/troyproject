/**
 * 파일: js/dashboard-common.js
 * 목적: 모든 대시보드에서 공통으로 사용하는 함수들
 *       공지사항 컴포넌트 로드, 역할 기반 UI 제어 등
 */

// 현재 사용자 역할 확인
function getCurrentUserRole() {
  // URL 파라미터나 localStorage에서 역할 정보 가져오기
  const urlParams = new URLSearchParams(window.location.search);
  const role =
    urlParams.get("role") || localStorage.getItem("userRole") || "agency";
  return role;
}

// 공지사항 컴포넌트 로드
async function loadNoticeBoard() {
  try {
    // 메인 콘텐츠 숨기기
    hideMainContent();

    // 공지사항 HTML 로드
    const response = await fetch("../html/notice-board-component.html");
    if (!response.ok) {
      throw new Error("공지사항 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    // 메인 콘텐츠 영역에 공지사항 삽입
    const mainContent = document.querySelector(".main-content");
    if (mainContent) {
      mainContent.innerHTML = htmlContent;

      // 공지사항 CSS 로드
      loadNoticeBoardCSS();

      // 공지사항 JS 로드
      loadNoticeBoardJS();

      // 페이지 제목 업데이트
      updatePageTitle(
        "공지사항",
        "Troy 플랫폼의 중요한 소식과 업데이트를 확인하세요"
      );

      // 컴포넌트 초기화
      setTimeout(() => {
        if (window.initNoticeBoardComponent) {
          window.initNoticeBoardComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("공지사항 로드 중 오류:", error);
    alert("공지사항을 불러오는 중 오류가 발생했습니다.");
  }
}

// 서비스 소개 컴포넌트 로드
async function loadServiceInfo() {
  try {
    // 메인 콘텐츠 숨기기
    hideMainContent();

    // 서비스 소개 HTML 로드
    const response = await fetch("../html/components/service-intro.html");
    if (!response.ok) {
      throw new Error("서비스 소개 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    // 메인 콘텐츠 영역에 서비스 소개 삽입
    const mainContent = document.querySelector(".main-content");
    if (mainContent) {
      mainContent.innerHTML = htmlContent;

      // 서비스 소개 CSS 로드
      loadServiceInfoCSS();

      // 서비스 소개 JS 로드
      loadServiceInfoJS();

      // 페이지 제목 업데이트
      updatePageTitle(
        "서비스 소개",
        "믿을 수 있는 실용적 마케팅 플랫폼의 핵심 서비스를 소개합니다"
      );

      // 컴포넌트 초기화
      setTimeout(() => {
        if (window.initServiceIntroComponent) {
          window.initServiceIntroComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("서비스 소개 로드 중 오류:", error);
    alert("서비스 소개를 불러오는 중 오류가 발생했습니다.");
  }
}

// 공지사항 CSS 로드
function loadNoticeBoardCSS() {
  const existingLink = document.querySelector(
    'link[href*="notice-board-component.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/notice-board-component.css";
    document.head.appendChild(link);
  }
}

// 공지사항 JS 로드
function loadNoticeBoardJS() {
  const existingScript = document.querySelector(
    'script[src*="notice-board-component.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/notice-board-component.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 서비스 소개 CSS 로드
function loadServiceInfoCSS() {
  const existingLink = document.querySelector(
    'link[href*="service-intro.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/service-intro.css";
    document.head.appendChild(link);
  }
}

// 서비스 소개 JS 로드
function loadServiceInfoJS() {
  const existingScript = document.querySelector(
    'script[src*="service-intro.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/service-intro.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 회원사 가입승인 컴포넌트 로드
async function loadMemberApproval() {
  try {
    // 회원사 가입승인 HTML 로드
    const response = await fetch("../html/components/member-approval.html");
    if (!response.ok) {
      throw new Error("회원사 가입승인 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    // 메인 콘텐츠 컨테이너에 삽입
    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      // 회원사 가입승인 CSS 로드
      loadMemberApprovalCSS();

      // 회원사 가입승인 JS 로드
      loadMemberApprovalJS();

      // 컴포넌트 초기화
      setTimeout(() => {
        if (window.initMemberApprovalComponent) {
          window.initMemberApprovalComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("회원사 가입승인 로드 중 오류:", error);
    alert("회원사 가입승인을 불러오는 중 오류가 발생했습니다.");
  }
}

// 회원사 가입승인 CSS 로드
function loadMemberApprovalCSS() {
  const existingLink = document.querySelector(
    'link[href*="member-approval.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/member-approval.css";
    document.head.appendChild(link);
  }
}

// 회원사 가입승인 JS 로드
function loadMemberApprovalJS() {
  const existingScript = document.querySelector(
    'script[src*="member-approval.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/member-approval.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 파트너사 관리 컴포넌트 로드
async function loadPartnerManagement() {
  try {
    // 파트너사 관리 HTML 로드
    const response = await fetch("../html/components/partner-management.html");
    if (!response.ok) {
      throw new Error("파트너사 관리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    // 메인 콘텐츠 컨테이너에 삽입
    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      // 파트너사 관리 CSS 로드
      loadPartnerManagementCSS();

      // 파트너사 관리 JS 로드
      loadPartnerManagementJS();

      // 컴포넌트 초기화
      setTimeout(() => {
        if (window.initPartnerManagementComponent) {
          window.initPartnerManagementComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("파트너사 관리 로드 중 오류:", error);
    alert("파트너사 관리를 불러오는 중 오류가 발생했습니다.");
  }
}

// 파트너사 관리 CSS 로드
function loadPartnerManagementCSS() {
  const existingLink = document.querySelector(
    'link[href*="partner-management.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/partner-management.css";
    document.head.appendChild(link);
  }
}

// 파트너사 관리 JS 로드
function loadPartnerManagementJS() {
  const existingScript = document.querySelector(
    'script[src*="partner-management.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/partner-management.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 대행사 관리 컴포넌트 로드
async function loadAgencyManagement() {
  try {
    // 대행사 관리 HTML 로드
    const response = await fetch("../html/components/agency-management.html");
    if (!response.ok) {
      throw new Error("대행사 관리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    // 메인 콘텐츠 컨테이너에 삽입
    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      // 대행사 관리 CSS 로드
      loadAgencyManagementCSS();

      // 대행사 관리 JS 로드
      loadAgencyManagementJS();

      // 컴포넌트 초기화
      setTimeout(() => {
        if (window.initAgencyManagementComponent) {
          window.initAgencyManagementComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("대행사 관리 로드 중 오류:", error);
    alert("대행사 관리를 불러오는 중 오류가 발생했습니다.");
  }
}

// 대행사 관리 CSS 로드
function loadAgencyManagementCSS() {
  const existingLink = document.querySelector(
    'link[href*="agency-management.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/agency-management.css";
    document.head.appendChild(link);
  }
}

// 대행사 관리 JS 로드
function loadAgencyManagementJS() {
  const existingScript = document.querySelector(
    'script[src*="agency-management.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/agency-management.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 고객사 관리 컴포넌트 로드
async function loadCustomerManagement() {
  try {
    // 고객사 관리 HTML 로드
    const response = await fetch("../html/components/customer-management.html");
    if (!response.ok) {
      throw new Error("고객사 관리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    // 메인 콘텐츠 컨테이너에 삽입
    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      // 고객사 관리 CSS 로드
      loadCustomerManagementCSS();

      // 고객사 관리 JS 로드
      loadCustomerManagementJS();

      // 컴포넌트 초기화
      setTimeout(() => {
        if (window.initCustomerManagementComponent) {
          window.initCustomerManagementComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("고객사 관리 로드 중 오류:", error);
    alert("고객사 관리를 불러오는 중 오류가 발생했습니다.");
  }
}

// 고객사 관리 CSS 로드
function loadCustomerManagementCSS() {
  const existingLink = document.querySelector(
    'link[href*="customer-management.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/customer-management.css";
    document.head.appendChild(link);
  }
}

// 고객사 관리 JS 로드
function loadCustomerManagementJS() {
  const existingScript = document.querySelector(
    'script[src*="customer-management.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/customer-management.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 스케줄 관리 컴포넌트 로드
async function loadScheduleManagement() {
  try {
    const response = await fetch("../html/components/schedule-management.html");
    if (!response.ok) {
      throw new Error("스케줄 관리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadScheduleManagementCSS();
      loadScheduleManagementJS();

      setTimeout(() => {
        if (window.initScheduleManagementComponent) {
          window.initScheduleManagementComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("스케줄 관리 로드 중 오류:", error);
    alert("스케줄 관리를 불러오는 중 오류가 발생했습니다.");
  }
}

function loadScheduleManagementCSS() {
  const existingLink = document.querySelector(
    'link[href*="schedule-management.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/schedule-management.css";
    document.head.appendChild(link);
  }
}

function loadScheduleManagementJS() {
  const existingScript = document.querySelector(
    'script[src*="schedule-management.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/schedule-management.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 캠페인 승인/반려 컴포넌트 로드
async function loadCampaignApproval() {
  try {
    const response = await fetch("../html/components/campaign-approval.html");
    if (!response.ok) {
      throw new Error("캠페인 승인/반려 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadCampaignApprovalCSS();
      loadCampaignApprovalJS();

      setTimeout(() => {
        if (window.initCampaignApprovalComponent) {
          window.initCampaignApprovalComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("캠페인 승인/반려 로드 중 오류:", error);
    alert("캠페인 승인/반려를 불러오는 중 오류가 발생했습니다.");
  }
}

function loadCampaignApprovalCSS() {
  const existingLink = document.querySelector(
    'link[href*="campaign-approval.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/campaign-approval.css";
    document.head.appendChild(link);
  }
}

function loadCampaignApprovalJS() {
  const existingScript = document.querySelector(
    'script[src*="campaign-approval.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/campaign-approval.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 완료 마감 관리 컴포넌트 로드
async function loadCompletionManagement() {
  try {
    const response = await fetch(
      "../html/components/completion-management.html"
    );
    if (!response.ok) {
      throw new Error("완료 마감 관리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadCompletionManagementCSS();
      loadCompletionManagementJS();

      setTimeout(() => {
        if (window.initCompletionManagementComponent) {
          window.initCompletionManagementComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("완료 마감 관리 로드 중 오류:", error);
    alert("완료 마감 관리를 불러오는 중 오류가 발생했습니다.");
  }
}

function loadCompletionManagementCSS() {
  const existingLink = document.querySelector(
    'link[href*="completion-management.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/completion-management.css";
    document.head.appendChild(link);
  }
}

function loadCompletionManagementJS() {
  const existingScript = document.querySelector(
    'script[src*="completion-management.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/completion-management.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 결제내역 관리 컴포넌트 로드
async function loadPaymentHistory() {
  try {
    const response = await fetch("../html/components/payment-history.html");
    if (!response.ok) {
      throw new Error("결제내역 관리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadPaymentHistoryCSS();
      loadPaymentHistoryJS();

      setTimeout(() => {
        if (window.initPaymentHistoryComponent) {
          window.initPaymentHistoryComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("결제내역 관리 로드 중 오류:", error);
    alert("결제내역 관리를 불러오는 중 오류가 발생했습니다.");
  }
}

function loadPaymentHistoryCSS() {
  const existingLink = document.querySelector(
    'link[href*="payment-history.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/payment-history.css";
    document.head.appendChild(link);
  }
}

function loadPaymentHistoryJS() {
  const existingScript = document.querySelector(
    'script[src*="payment-history.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/payment-history.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 1:1 문의 처리 컴포넌트 로드
async function loadSupportBoard() {
  try {
    const response = await fetch("../html/components/support-board.html");
    if (!response.ok) {
      throw new Error("1:1 문의 처리 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadSupportBoardCSS();
      loadSupportBoardJS();

      setTimeout(() => {
        if (window.initSupportBoardComponent) {
          window.initSupportBoardComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("1:1 문의 처리 로드 중 오류:", error);
    alert("1:1 문의 처리를 불러오는 중 오류가 발생했습니다.");
  }
}

function loadSupportBoardCSS() {
  const existingLink = document.querySelector(
    'link[href*="support-board.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/support-board.css";
    document.head.appendChild(link);
  }
}

function loadSupportBoardJS() {
  const existingScript = document.querySelector(
    'script[src*="support-board.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/support-board.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 파트너사 정산 컴포넌트 로드
async function loadPartnerSettlement() {
  try {
    const response = await fetch("../html/components/partner-settlement.html");
    if (!response.ok) {
      throw new Error("파트너사 정산 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadPartnerSettlementCSS();
      loadPartnerSettlementJS();

      setTimeout(() => {
        if (window.initPartnerSettlementComponent) {
          window.initPartnerSettlementComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("파트너사 정산 로드 중 오류:", error);
    alert("파트너사 정산을 불러오는 중 오류가 발생했습니다.");
  }
}

function loadPartnerSettlementCSS() {
  const existingLink = document.querySelector(
    'link[href*="partner-settlement.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/partner-settlement.css";
    document.head.appendChild(link);
  }
}

function loadPartnerSettlementJS() {
  const existingScript = document.querySelector(
    'script[src*="partner-settlement.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/partner-settlement.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 매출 내역 컴포넌트 로드
async function loadRevenueHistory() {
  try {
    const response = await fetch("../html/components/revenue-history.html");
    if (!response.ok) {
      throw new Error("매출 내역 컴포넌트를 로드할 수 없습니다.");
    }

    const htmlContent = await response.text();

    const mainContentContainer = document.getElementById(
      "main-content-container"
    );
    if (mainContentContainer) {
      mainContentContainer.innerHTML = htmlContent;

      loadRevenueHistoryCSS();
      loadRevenueHistoryJS();

      setTimeout(() => {
        if (window.initRevenueHistoryComponent) {
          window.initRevenueHistoryComponent();
        }
      }, 100);
    }
  } catch (error) {
    console.error("매출 내역 로드 중 오류:", error);
    alert("매출 내역을 불러오는 중 오류가 발생했습니다.");
  }
}

function loadRevenueHistoryCSS() {
  const existingLink = document.querySelector(
    'link[href*="revenue-history.css"]'
  );
  if (!existingLink) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "../css/revenue-history.css";
    document.head.appendChild(link);
  }
}

function loadRevenueHistoryJS() {
  const existingScript = document.querySelector(
    'script[src*="revenue-history.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "../js/components/revenue-history.js";
    script.defer = true;
    document.head.appendChild(script);
  }
}

// 메인 콘텐츠 숨기기
function hideMainContent() {
  const elementsToHide = [
    ".stats-grid",
    ".search-section",
    ".campaign-list",
    ".dashboard-content",
  ];

  elementsToHide.forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.style.display = "none";
    }
  });
}

// 메인 콘텐츠 표시
function showMainContent() {
  const elementsToShow = [
    ".stats-grid",
    ".search-section",
    ".campaign-list",
    ".dashboard-content",
  ];

  elementsToShow.forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.style.display = "";
    }
  });
}

// 페이지 제목 업데이트
function updatePageTitle(title, subtitle) {
  const pageTitle = document.querySelector(".page-title");
  const pageSubtitle = document.querySelector(".page-subtitle");

  if (pageTitle) pageTitle.textContent = title;
  if (pageSubtitle) pageSubtitle.textContent = subtitle;
}

// 대시보드로 돌아가기
function goToDashboard() {
  // 메인 콘텐츠 표시
  showMainContent();

  // 페이지 제목 복원
  const userRole = getCurrentUserRole();
  const roleNames = {
    admin: "관리자 대시보드",
    agency: "대행사 대시보드",
    partner: "파트너사 대시보드",
    client: "고객사 대시보드",
  };

  const defaultSubtitles = {
    admin: "캠페인 현황을 한눈에 확인하고 관리하세요",
    agency: "캠페인 현황을 한눈에 확인하고 관리하세요",
    partner: "파트너사 대시보드에서 업무를 관리하세요",
    client: "고객사 대시보드에서 캠페인을 확인하세요",
  };

  updatePageTitle(
    roleNames[userRole] || "대시보드",
    defaultSubtitles[userRole] || "대시보드에 오신 것을 환영합니다"
  );
}

// 역할 기반 메뉴 표시/숨김
function toggleRoleBasedMenus() {
  const userRole = getCurrentUserRole();

  // 관리자 전용 메뉴
  const adminMenus = document.querySelectorAll('[data-role="admin"]');
  adminMenus.forEach((menu) => {
    menu.style.display = userRole === "admin" ? "block" : "none";
  });

  // 대행사 전용 메뉴
  const agencyMenus = document.querySelectorAll('[data-role="agency"]');
  agencyMenus.forEach((menu) => {
    menu.style.display = userRole === "agency" ? "block" : "none";
  });

  // 파트너사 전용 메뉴
  const partnerMenus = document.querySelectorAll('[data-role="partner"]');
  partnerMenus.forEach((menu) => {
    menu.style.display = userRole === "partner" ? "block" : "none";
  });

  // 고객사 전용 메뉴
  const clientMenus = document.querySelectorAll('[data-role="client"]');
  clientMenus.forEach((menu) => {
    menu.style.display = userRole === "client" ? "block" : "none";
  });
}

// 대시보드 초기화
function initDashboard() {
  // 역할 기반 메뉴 설정
  toggleRoleBasedMenus();

  // 사용자 역할에 따른 초기 설정
  const userRole = getCurrentUserRole();
  console.log("현재 사용자 역할:", userRole);
}

// DOM 로드 완료 시 초기화
document.addEventListener("DOMContentLoaded", function () {
  initDashboard();
});
