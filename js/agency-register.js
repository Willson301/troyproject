// 자동 하이픈 유틸
function autoHyphenBizno(value) {
  const v = value.replace(/[^0-9]/g, "");
  if (v.length <= 3) return v;
  if (v.length <= 5) return v.replace(/(\d{3})(\d{1,2})/, "$1-$2");
  return v.replace(/(\d{3})(\d{2})(\d{0,5}).*/, "$1-$2-$3");
}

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

const bizInput = document.getElementById("businessNumber");
if (bizInput) {
  bizInput.addEventListener("input", (e) => {
    e.target.value = autoHyphenBizno(e.target.value);
  });
}

const phoneInput = document.getElementById("agencyPhone");
if (phoneInput) {
  phoneInput.addEventListener("input", (e) => {
    e.target.value = autoHyphenPhone(e.target.value);
  });
}

document
  .getElementById("agency-register-form")
  .addEventListener("submit", async function (e) {
    console.log("대행사 회원가입 폼 제출됨");
    e.preventDefault();

    const pw = document.getElementById("agencyPw").value;
    const pw2 = document.getElementById("agencyPw2").value;

    console.log("대행사 비밀번호 확인:", pw, pw2);

    if (pw !== pw2) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    const userData = {
      username: document.getElementById("agencyId").value,
      password: pw,
      agency_name: document.getElementById("agencyName").value,
      business_number: document.getElementById("businessNumber").value,
      manager_name: document.getElementById("agencyContact").value,
      phone: document.getElementById("agencyPhone").value,
      email: document.getElementById("agencyEmail").value,
      website_url: document.getElementById("agencyWebsite").value,
    };

    const result = await window.authAPI.signupAgency(userData);
    if (result.success) {
      alert("광고대행사 가입이 완료되었습니다. 메인으로 이동합니다.");
      window.location.href = "index.html";
    } else {
      alert("가입 실패: " + (result.error || "오류"));
    }
  });
