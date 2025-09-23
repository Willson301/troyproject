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
function showServiceInfo() {
  const modal = document.getElementById("serviceModal");
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function hideServiceInfo() {
  const modal = document.getElementById("serviceModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

function switchService(serviceName) {
  // 탭 활성화 상태 변경
  document.querySelectorAll(".service-tab").forEach((tab) => {
    tab.classList.remove("active");
  });
  event.target.classList.add("active");

  // 콘텐츠 섹션 변경
  document.querySelectorAll(".service-content-section").forEach((section) => {
    section.style.display = "none";
  });
  document.getElementById(serviceName).style.display = "block";
}

// 나의 정보 인라인 뷰
function showMyInfo() {
  // 메인 콘텐츠 숨기기
  document.querySelector(".stats-grid").style.display = "none";
  document.querySelector(".search-section").style.display = "none";
  document.querySelector(".campaign-list").style.display = "none";

  // 나의 정보 섹션 표시
  document.getElementById("myInfoSection").style.display = "block";

  // 페이지 제목 변경
  document.querySelector(".page-title").textContent = "관리자 계정 정보";
  document.querySelector(".page-subtitle").textContent =
    "관리자 계정 정보를 확인하고 관리하세요";
}

function hideMyInfo() {
  // 메인 콘텐츠 표시
  document.querySelector(".stats-grid").style.display = "grid";
  document.querySelector(".search-section").style.display = "block";
  document.querySelector(".campaign-list").style.display = "block";

  // 나의 정보 섹션 숨기기
  document.getElementById("myInfoSection").style.display = "none";

  // 페이지 제목 복원
  document.querySelector(".page-title").textContent = "관리자 대시보드";
  document.querySelector(".page-subtitle").textContent =
    "캠페인 현황을 한눈에 확인하고 관리하세요";
}

// 모달 외부 클릭 시 닫기
window.onclick = function (event) {
  const serviceModal = document.getElementById("serviceModal");
  if (event.target == serviceModal) {
    hideServiceInfo();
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
    window.location.href = "/";
  });

  // 액션 버튼들
  document.querySelectorAll(".action-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      alert("이 기능은 준비 중입니다.");
    });
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      if (confirm("정말 삭제하시겠습니까?")) {
        alert("삭제 기능은 준비 중입니다.");
      }
    });
  });

  // 메뉴 아이템 클릭
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("click", function () {
      document
        .querySelectorAll(".menu-item")
        .forEach((i) => i.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // 새 캠페인 등록 버튼
  document
    .querySelector(".new-campaign-btn")
    .addEventListener("click", function () {
      alert("새로운 캠페인 등록 기능은 준비 중입니다.");
    });

  // 기본으로 전체 보기
  filterCampaigns("all");
});

// 파트너사 코드 발급 UI 로더
async function loadPartnerCodeIssuer() {
  console.log("loadPartnerCodeIssuer 함수 호출됨");
  const container = document.getElementById("main-content-container");
  console.log("container:", container);
  if (!container) {
    console.error("main-content-container를 찾을 수 없습니다!");
    return;
  }

  container.innerHTML = `
    <div class="partner-code-issuer">
      <h2 class="page-title">파트너사 코드 발급</h2>
      <p class="page-subtitle">랜덤 코드를 생성하여 파트너 가입에 사용할 수 있습니다.</p>

      <div class="card" style="padding:16px; margin-top:12px;">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <input id="partner-code-input" class="input" placeholder="생성된 코드가 표시됩니다" style="flex:1; min-width:260px;" readonly />
          <button id="generate-code-btn" class="btn" type="button">코드 생성</button>
          <button id="copy-code-btn" class="btn" type="button">복사</button>
        </div>
        <div style="margin-top:12px; display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <input id="memo-input" class="input" placeholder="메모 (선택)" style="flex:1; min-width:260px;" />
          <button id="save-code-btn" class="btn" type="button">발급 저장</button>
        </div>
        <p style="margin-top:8px; font-size:12px; color:#6b7280;">발급된 코드는 파트너 회원가입 페이지의 "파트너 코드" 입력란에 그대로 사용하세요.</p>
      </div>

      <div class="card" style="padding:16px; margin-top:16px;">
        <h3 style="margin-bottom:8px;">최근 발급 코드</h3>
        <div id="issued-code-list" style="font-size:14px; color:#374151;">(로컬에 임시 저장됩니다)</div>
      </div>
    </div>
  `;

  const codeInput = document.getElementById("partner-code-input");
  const listEl = document.getElementById("issued-code-list");

  function generateCode() {
    // 랜덤 코드 생성 (4-3-3 형태)
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `${result.slice(0, 4)}-${result.slice(4, 7)}-${result.slice(7, 10)}`;
  }

  async function renderList() {
    try {
      // 토큰 확인
      const token = localStorage.getItem("troy_token");
      if (!token) {
        console.log("토큰이 없어서 로컬 스토리지를 사용합니다.");
        throw new Error("No token");
      }

      // Supabase에서 코드 목록 조회
      const response = await fetch("/api/admin/partner-codes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const result = await response.json();
        const data = result.codes || [];

        if (!data.length) {
          listEl.textContent = "아직 발급된 코드가 없습니다.";
          return;
        }

        listEl.innerHTML = data
          .map(
            (
              i
            ) => `<div style="display:flex; gap:8px; align-items:center; margin:6px 0;">
              <code style="background:#f3f4f6; padding:4px 6px; border-radius:4px;">${
                i.code
              }</code>
              <span style="color:#6b7280;">${
                i.memo ? i.memo + " · " : ""
              }${new Date(i.created_at).toLocaleString()}</span>
              <span style="color:${
                i.is_used ? "#ef4444" : "#10b981"
              }; font-size:12px;">
                ${i.is_used ? "사용됨" : "사용가능"}
              </span>
            </div>`
          )
          .join("");
      } else if (response.status === 401 || response.status === 403) {
        console.log("인증 실패 - 로컬 스토리지를 사용합니다.");
        throw new Error("Auth failed");
      } else {
        console.log("API 호출 실패 - 로컬 스토리지를 사용합니다.");
        throw new Error("API failed");
      }
    } catch (error) {
      console.log("로컬 스토리지에서 코드 목록을 로드합니다.");
      // 로컬 스토리지 사용
      const data = JSON.parse(
        localStorage.getItem("troy_partner_codes") || "[]"
      );
      if (!data.length) {
        listEl.textContent = "아직 발급된 코드가 없습니다.";
        return;
      }
      listEl.innerHTML = data
        .slice()
        .reverse()
        .map(
          (
            i
          ) => `<div style="display:flex; gap:8px; align-items:center; margin:6px 0;">
              <code style="background:#f3f4f6; padding:4px 6px; border-radius:4px;">${
                i.code
              }</code>
              <span style="color:#6b7280;">${
                i.memo ? i.memo + " · " : ""
              }${new Date(i.ts).toLocaleString()}</span>
            </div>`
        )
        .join("");
    }
  }

  document.getElementById("generate-code-btn").onclick = () => {
    const code = generateCode();
    codeInput.value = code;
  };

  document.getElementById("copy-code-btn").onclick = async () => {
    if (!codeInput.value) return alert("먼저 코드를 생성하세요.");
    try {
      await navigator.clipboard.writeText(codeInput.value);
      alert("복사되었습니다.");
    } catch {
      alert("복사 실패");
    }
  };

  document.getElementById("save-code-btn").onclick = async () => {
    if (!codeInput.value) return alert("먼저 코드를 생성하세요.");

    const memo = document.getElementById("memo-input").value.trim();
    const token = localStorage.getItem("troy_token");

    try {
      // 토큰이 있으면 Supabase에 저장 시도
      if (token) {
        const response = await fetch("/api/admin/partner-codes", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            code: codeInput.value,
            memo: memo || null,
          }),
        });

        if (response.ok) {
          const result = await response.json();

          // 로컬 스토리지에도 저장 (백업용)
          const data = JSON.parse(
            localStorage.getItem("troy_partner_codes") || "[]"
          );
          data.push({
            code: codeInput.value,
            memo,
            ts: Date.now(),
            id: result.code.id, // Supabase ID 추가
          });
          localStorage.setItem("troy_partner_codes", JSON.stringify(data));

          alert("코드가 Supabase에 저장되었습니다.");
          await renderList();

          // 입력 필드 초기화
          codeInput.value = "";
          document.getElementById("memo-input").value = "";
          return;
        } else if (response.status === 401 || response.status === 403) {
          console.log("인증 실패 - 로컬에만 저장합니다.");
        } else {
          console.log("API 저장 실패 - 로컬에만 저장합니다.");
        }
      }

      // 토큰이 없거나 API 저장 실패 시 로컬에만 저장
      const data = JSON.parse(
        localStorage.getItem("troy_partner_codes") || "[]"
      );
      data.push({
        code: codeInput.value,
        memo,
        ts: Date.now(),
        id: "local_" + Date.now(), // 로컬 ID
      });
      localStorage.setItem("troy_partner_codes", JSON.stringify(data));

      alert("코드가 로컬에 저장되었습니다.");
      await renderList();

      // 입력 필드 초기화
      codeInput.value = "";
      document.getElementById("memo-input").value = "";
    } catch (error) {
      console.error("Code save error:", error);
      alert("저장 실패: " + error.message);
    }
  };

  await renderList();
}

// 공지사항 관리 UI 로더
async function loadNoticeBoard() {
  console.log("loadNoticeBoard 함수 호출됨");
  const container = document.getElementById("main-content-container");
  console.log("container:", container);
  if (!container) {
    console.error("main-content-container를 찾을 수 없습니다!");
    return;
  }

  // 기존 공지사항 컴포넌트를 로드
  try {
    const response = await fetch("/html/notice-board-component.html");
    const html = await response.text();
    container.innerHTML = html;

    // 공지사항 컴포넌트 JS 파일 로드
    if (
      !document.querySelector('script[src="/js/notice-board-component.js"]')
    ) {
      const script = document.createElement("script");
      script.src = "/js/notice-board-component.js";
      script.onload = () => {
        console.log("notice-board-component.js 로드 완료");
        // 관리자 권한 설정
        localStorage.setItem("userRole", "admin");

        // 컴포넌트 초기화
        if (window.initNoticeBoardComponent) {
          console.log("initNoticeBoardComponent 함수 호출 시도");
          window.initNoticeBoardComponent();
        } else {
          console.error("initNoticeBoardComponent 함수를 찾을 수 없습니다!");
        }
      };
      document.head.appendChild(script);
    } else {
      // 이미 로드된 경우
      localStorage.setItem("userRole", "admin");
      if (window.initNoticeBoardComponent) {
        window.initNoticeBoardComponent();
      }
    }
  } catch (error) {
    console.error("Failed to load notice board component:", error);
    container.innerHTML = `
      <div class="notice-board-manager">
        <h2 class="page-title">공지사항 관리</h2>
        <p class="page-subtitle">공지사항을 생성, 수정, 삭제할 수 있습니다.</p>
        <button class="btn btn-primary" onclick="showAddNoticeModal()" style="margin-bottom: 20px;">
          공지사항 등록
        </button>
        <div id="noticeList">
          공지사항을 불러오는 중...
        </div>
      </div>
    `;
  }
}

// 관리자 전용 등록 버튼 추가
function addAdminNoticeButton() {
  // 검색 섹션을 찾아서 등록 버튼 추가
  const searchSection = document.querySelector(".search-section");
  if (searchSection) {
    const adminButton = document.createElement("button");
    adminButton.className = "btn btn-primary";
    adminButton.textContent = "공지사항 등록";
    adminButton.onclick = showAddNoticeModal;
    adminButton.style.cssText =
      "margin-left: 10px; padding: 8px 16px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer;";

    searchSection.appendChild(adminButton);
  } else {
    // 검색 섹션이 없으면 페이지 상단에 등록 버튼 추가
    const container = document.querySelector(".notice-board-component");
    if (container) {
      const headerDiv = document.createElement("div");
      headerDiv.style.cssText = "margin-bottom: 20px; text-align: right;";
      headerDiv.innerHTML = `
        <button class="btn btn-primary" onclick="showAddNoticeModal()" style="padding: 8px 16px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer;">
          공지사항 등록
        </button>
      `;
      container.insertBefore(headerDiv, container.firstChild);
    }
  }
}

// 공지사항 등록 모달 표시
function showAddNoticeModal() {
  const modal = document.createElement("div");
  modal.id = "addNoticeModal";
  modal.className = "modal";
  modal.style.cssText =
    "display: block; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.5);";

  modal.innerHTML = `
    <div class="modal-content" style="background-color: white; margin: 5% auto; padding: 20px; border-radius: 8px; max-width: 800px; max-height: 80vh; overflow-y: auto;">
      <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px;">
        <h3>새 공지사항 등록</h3>
        <span class="close" onclick="closeAddNoticeModal()" style="font-size: 24px; cursor: pointer; color: #6b7280;">&times;</span>
      </div>
      <form id="addNoticeForm">
        <div style="margin-bottom: 16px;">
          <label class="label" for="addTitle" style="display: block; margin-bottom: 4px; font-weight: 500;">제목</label>
          <input class="input" id="addTitle" placeholder="공지사항 제목" required style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 6px;" />
        </div>
        
        <div style="margin-bottom: 16px;">
          <label class="label" for="addCategory" style="display: block; margin-bottom: 4px; font-weight: 500;">카테고리</label>
          <select class="input" id="addCategory" required style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 6px;">
            <option value="">카테고리를 선택하세요</option>
            <option value="system">시스템</option>
            <option value="service">서비스</option>
            <option value="update">업데이트</option>
            <option value="event">이벤트</option>
            <option value="maintenance">점검</option>
          </select>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label class="label" for="addAudience" style="display: block; margin-bottom: 4px; font-weight: 500;">대상</label>
          <select class="input" id="addAudience" required style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 6px;">
            <option value="">대상을 선택하세요</option>
            <option value="all">전체</option>
            <option value="advertiser">광고주</option>
            <option value="agency">대행사</option>
            <option value="partner">파트너사</option>
          </select>
        </div>
        
        <div style="margin-bottom: 16px;">
          <label class="label" for="addContent" style="display: block; margin-bottom: 4px; font-weight: 500;">내용</label>
          <textarea class="input" id="addContent" placeholder="공지사항 내용" rows="10" required style="width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 6px; resize: vertical;"></textarea>
        </div>
        
        <div style="margin-bottom: 16px; display: flex; gap: 16px; align-items: center;">
          <label style="display: flex; align-items: center; gap: 8px;">
            <input type="checkbox" id="addImportant" />
            <span>중요 공지</span>
          </label>
        </div>
        
        <div style="display: flex; gap: 8px; justify-content: flex-end;">
          <button type="button" class="btn" onclick="closeAddNoticeModal()" style="padding: 8px 16px; background: #6b7280; color: white; border: none; border-radius: 6px; cursor: pointer;">취소</button>
          <button type="submit" class="btn" style="padding: 8px 16px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer;">등록</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  // 폼 제출 이벤트 리스너
  document.getElementById("addNoticeForm").onsubmit = async (e) => {
    e.preventDefault();
    await saveNewNotice();
  };
}

// 공지사항 등록 모달 닫기
function closeAddNoticeModal() {
  const modal = document.getElementById("addNoticeModal");
  if (modal) {
    modal.remove();
  }
}

// 새 공지사항 저장
async function saveNewNotice() {
  const data = {
    title: document.getElementById("addTitle").value,
    content: document.getElementById("addContent").value,
    category: document.getElementById("addCategory").value,
    target_audience: document.getElementById("addAudience").value,
    is_important: document.getElementById("addImportant").checked,
  };

  try {
    const response = await fetch("/api/admin/notices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("troy_token")}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "공지사항 등록에 실패했습니다.");
    }

    const result = await response.json();
    alert(result.message);

    closeAddNoticeModal();

    // 공지사항 목록 새로고침 (공지사항 컴포넌트가 로드되어 있다면)
    if (window.loadNoticesForPage) {
      window.loadNoticesForPage(window.currentPage || 1);
    }
  } catch (error) {
    console.error("Save notice error:", error);
    alert("등록 실패: " + error.message);
  }
}
