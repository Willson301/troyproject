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

// 완료 마감 관리 컴포넌트 초기화
function initCompletionManagementComponent() {
  console.log("완료 마감 관리 컴포넌트 초기화");

  // 통계 카드 클릭 이벤트
  const statCards = document.querySelectorAll(
    'div[style*="background: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;"]'
  );

  statCards.forEach((card, index) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", function () {
      const statTypes = [
        "총 진행 캠페인",
        "완료 예정",
        "평균 진행률",
        "대기 중 구매평",
      ];
      console.log(`${statTypes[index]} 클릭됨`);
      // 실제 구현에서는 여기서 해당 통계에 맞는 필터링 수행
    });
  });
}

// 전역 등록
window.goBackToMain = goBackToMain;
window.openCompletion = openCompletion;
window.sendReminder = sendReminder;
window.completeCampaign = completeCampaign;
window.initCompletionManagementComponent = initCompletionManagementComponent;
