// 페이지 로드 확인
console.log("register.js 파일이 로드되었습니다.");

// 폼 요소 확인 및 입력 하이픈 유틸/바인딩
const form = document.getElementById("register-form");
console.log("폼 요소:", form);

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

const bizInput = document.getElementById("bizId");
if (bizInput) {
  bizInput.addEventListener("input", (e) => {
    const formatted = autoHyphenBizno(e.target.value);
    e.target.value = formatted;
  });
}

const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", (e) => {
    const formatted = autoHyphenPhone(e.target.value);
    e.target.value = formatted;
  });
}

if (form) {
  form.addEventListener("submit", async function (e) {
    console.log("회원가입 폼 제출됨");
    e.preventDefault();

    const pw = document.getElementById("pw").value;
    const pw2 = document.getElementById("pw2").value;

    console.log("비밀번호 확인:", pw, pw2);

    if (pw !== pw2) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    const userData = {
      username: document.getElementById("company").value, // 아이디 대신 상호명 사용 시 별도 필드 필요
      password: pw,
      business_number: document.getElementById("bizId").value,
      company_name: document.getElementById("company").value,
      manager_name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      product_url: document.getElementById("url").value,
    };

    const result = await window.authAPI.signupAdvertiser(userData);
    if (result.success) {
      alert("가입이 완료되었습니다. 메인으로 이동합니다.");
      window.location.href = "index.html";
    } else {
      alert("가입 실패: " + (result.error || "오류"));
    }
  });
} else {
  console.error("register-form을 찾을 수 없습니다!");
}
