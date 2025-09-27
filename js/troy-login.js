(function () {
  console.log("Troy login script loaded - Simple version");

  const form = document.querySelector(".form");
  const idInput = document.getElementById("bizId");
  const pwInput = document.getElementById("password");

  function simpleLogin(userId, password) {
    console.log("Simple login attempt - ID:", userId, "Password:", password);

    // 간단한 하드코딩된 로그인
    if (userId === "admin" && password === "1234") {
      console.log("✅ Admin login success");
      window.location.href = "/html/admin-dashboard.html";
      return;
    }

    if (userId === "agency" && password === "1234") {
      console.log("✅ Agency login success");
      window.location.href = "/html/agency-dashboard.html";
      return;
    }

    if (userId === "customer" && password === "1234") {
      console.log("✅ Customer login success");
      window.location.href = "/html/customer-dashboard.html";
      return;
    }

    if (userId === "partner" && password === "1234") {
      console.log("✅ Partner login success");
      window.location.href = "/html/partner-dashboard.html";
      return;
    }

    // 로그인 실패
    console.log("❌ Login failed");
    alert("아이디 또는 비밀번호가 올바르지 않습니다.");
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form submitted");

    const userId = idInput ? idInput.value.trim() : "";
    const password = pwInput ? pwInput.value.trim() : "";

    console.log("Input values:", userId, password);

    if (!userId || !password) {
      alert("아이디와 비밀번호를 입력해주세요.");
      return;
    }

    simpleLogin(userId, password);
  }

  // 이벤트 리스너 등록
  if (form) {
    console.log("Form found, adding event listener");
    form.addEventListener("submit", handleSubmit);
  } else {
    console.log("❌ Form not found");
  }

  // 로그인 버튼에도 이벤트 추가
  const loginBtn = document.querySelector(".btn");
  if (loginBtn) {
    console.log("Login button found");
    loginBtn.addEventListener("click", function(e) {
      e.preventDefault();
      handleSubmit(e);
    });
  } else {
    console.log("❌ Login button not found");
  }

  // 엔터키 지원
  if (pwInput) {
    pwInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit(e);
      }
    });
  }

})();