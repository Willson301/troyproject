function goBackToMain() {
  // 관리자 대시보드 메인으로 돌아가기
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
    alert("반려 처리되었습니다.");
  }
}

function approveCampaign(id) {
  if (confirm(`${id} 캠페인을 승인하시겠습니까?`)) {
    alert("승인 처리되었습니다.");
  }
}

// 캠페인 승인/반려 컴포넌트 초기화
function initCampaignApprovalComponent() {
  console.log("캠페인 승인/반려 컴포넌트 초기화");

  // 필터 기능 초기화
  const statusSelect = document.querySelector("select");
  const periodSelect = document.querySelectorAll("select")[1];

  if (statusSelect) {
    statusSelect.addEventListener("change", function () {
      console.log("상태 필터 변경:", this.value);
      // 실제 구현에서는 여기서 캠페인 목록을 필터링
    });
  }

  if (periodSelect) {
    periodSelect.addEventListener("change", function () {
      console.log("기간 필터 변경:", this.value);
      // 실제 구현에서는 여기서 캠페인 목록을 필터링
    });
  }
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.openDetail = openDetail;
window.openSchedule = openSchedule;
window.requestRevision = requestRevision;
window.rejectCampaign = rejectCampaign;
window.approveCampaign = approveCampaign;
window.initCampaignApprovalComponent = initCampaignApprovalComponent;
