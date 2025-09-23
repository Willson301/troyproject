function autoHyphenPhone(value) {
  const v = value.replace(/[^0-9]/g, "");
  if (v.startsWith("02")) {
    if (v.length <= 2) return v;
    if (v.length <= 5) return v.replace(/(\d{2})(\d{0,3})/, "$1-$2");
    return v.replace(/(\d{2})(\d{3,4})(\d{0,4}).*/, "$1-$2-$3");
  }
  if (v.length <= 3) return v;
  if (v.length <= 7) return v.replace(/(\d{3})(\d{0,4})/, "$1-$2");
  return v.replace(/(\d{3})(\d{3,4})(\d{0,4}).*/, "$1-$2-$3");
}

const partnerPhoneInput = document.getElementById("partnerPhone");
if (partnerPhoneInput) {
  partnerPhoneInput.addEventListener("input", (e) => {
    e.target.value = autoHyphenPhone(e.target.value);
  });
}

document
  .getElementById("partner-register-form")
  .addEventListener("submit", async function (e) {
    console.log("파트너 회원가입 폼 제출됨");
    e.preventDefault();

    const pw = document.getElementById("partnerPw").value;
    const pw2 = document.getElementById("partnerPw2").value;
    const code = document.getElementById("partnerCode").value;

    console.log("파트너 코드:", code);
    console.log("파트너 비밀번호 확인:", pw, pw2);

    if (!code) {
      alert("파트너 코드를 입력해주세요.");
      return;
    }
    if (pw !== pw2) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    const userData = {
      username: document.getElementById("partnerId").value,
      password: pw,
      partner_code: code,
      manager_name: document.getElementById("partnerName").value,
      phone: document.getElementById("partnerPhone").value,
      email: document.getElementById("partnerEmail").value,
      messenger_id: document.getElementById("partnerMessenger").value,
    };

    const result = await window.authAPI.signupPartner(userData);
    if (result.success) {
      alert("파트너 가입이 완료되었습니다. 메인으로 이동합니다.");
      window.location.href = "index.html";
    } else {
      alert("가입 실패: " + (result.error || "오류"));
    }
  });
