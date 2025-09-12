function switchService(targetId) {
  const sections = document.querySelectorAll(".service-content-section");
  sections.forEach((sec) => (sec.style.display = "none"));

  const target = document.getElementById(targetId);
  if (target) target.style.display = "block";

  const tabs = [
    ["tab-influencer", "influencer"],
    ["tab-campaign", "campaign"],
    ["tab-analytics", "analytics"],
  ];

  tabs.forEach(([tabId, id]) => {
    const tab = document.getElementById(tabId);
    if (!tab) return;
    if (id === targetId) {
      tab.classList.add("active");
      tab.style.color = "#374151";
      tab.style.borderBottom = "2px solid #3b82f6";
    } else {
      tab.classList.remove("active");
      tab.style.color = "#9ca3af";
      tab.style.borderBottom = "2px solid transparent";
    }
  });
}

// 컴포넌트 초기화 함수
function initServiceIntroComponent() {
  console.log("Initializing Service Intro Component");

  // 탭 전환 기능이 이미 HTML의 onclick으로 연결되어 있으므로
  // 추가 초기화가 필요하면 여기에 작성
}

// 동적으로 로드된 경우를 위한 초기화 함수
window.initServiceIntroComponent = initServiceIntroComponent;
