// 로그인 버튼 클릭 시
document.querySelector(".btn").addEventListener("click", async function () {
  const username = document.getElementById("bizId").value;
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("아이디와 비밀번호를 입력해주세요.");
    return;
  }

  try {
    const result = await window.authAPI.login(username, password);
    if (!result.success) {
      alert("로그인 실패: " + (result.error || "오류"));
      return;
    }
    const userType = result.data.user.userType;
    if (userType === "admin") {
      window.location.replace("admin-dashboard.html");
    } else if (userType === "advertiser") {
      window.location.replace("customer-dashboard.html");
    } else if (userType === "agency") {
      window.location.replace("agency-dashboard.html");
    } else if (userType === "partner") {
      window.location.replace("partner-dashboard.html");
    } else {
      window.location.replace("customer-dashboard.html");
    }
  } catch (e) {
    alert("로그인 중 오류: " + e.message);
  }
});
