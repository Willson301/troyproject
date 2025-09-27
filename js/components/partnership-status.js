function goToClientManagement() {
  alert("초대코드 발급 기능은 준비 중입니다.");
}

function onSearch() {
  alert("검색 기능은 준비 중입니다.");
}

function onReset() {
  const input = document.querySelector(".search-input");
  if (input) input.value = "";
}

function initPartnershipStatus() {
  // 필요한 초기화 바인딩 지점
}

window.initPartnershipStatus = initPartnershipStatus;
