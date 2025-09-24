function toggleTaxEdit() {
  console.log("toggleTaxEdit 함수 호출됨");

  const inputs = [
    "companyName",
    "businessNumber",
    "ceoName",
    "businessAddress",
    "businessType",
    "businessCategory",
    "taxEmail"
  ];

  const editBtn = document.getElementById("taxEditBtn");
  const saveBtn = document.getElementById("taxSaveBtn");

  // 편집 모드로 전환
  inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
      input.removeAttribute("readonly");
      input.style.setProperty("background", "white", "important");
    }
  });

  if (editBtn) editBtn.style.display = "none";
  if (saveBtn) saveBtn.style.display = "block";

  console.log("세금계산서 편집 모드 활성화 완료");
}

function saveTaxInfo() {
  const formData = {
    companyName: document.getElementById("companyName").value,
    businessNumber: document.getElementById("businessNumber").value,
    ceoName: document.getElementById("ceoName").value,
    businessAddress: document.getElementById("businessAddress").value,
    businessType: document.getElementById("businessType").value,
    businessCategory: document.getElementById("businessCategory").value,
    taxEmail: document.getElementById("taxEmail").value,
  };

  // 유효성 검사
  if (!formData.companyName || !formData.businessNumber || !formData.ceoName) {
    alert("상호/법인명, 사업자등록번호, 대표자 성명은 필수 입력 항목입니다.");
    return;
  }

  // 실제로는 서버에 전송해야 함
  console.log("세금계산서 정보 저장:", formData);
  alert("세금계산서 발급정보가 저장되었습니다.");

  // 편집 모드 종료
  const inputs = [
    "companyName",
    "businessNumber",
    "ceoName",
    "businessAddress",
    "businessType",
    "businessCategory",
    "taxEmail"
  ];

  const editBtn = document.getElementById("taxEditBtn");
  const saveBtn = document.getElementById("taxSaveBtn");

  inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
      input.setAttribute("readonly", "readonly");
      input.style.setProperty("background", "#f8fafc", "important");
    }
  });

  if (editBtn) editBtn.style.display = "block";
  if (saveBtn) saveBtn.style.display = "none";
}

function toggleBankEdit() {
  console.log("toggleBankEdit 함수 호출됨");

  const bankNameInput = document.getElementById("bankName");
  const accountHolderInput = document.getElementById("accountHolder");
  const accountNumberInput = document.getElementById("accountNumber");
  const editBtn = document.getElementById("bankEditBtn");
  const saveBtn = document.getElementById("bankSaveBtn");

  console.log("요소들:", {
    bankNameInput,
    accountHolderInput,
    accountNumberInput,
    editBtn,
    saveBtn
  });

  if (!bankNameInput || !accountHolderInput || !accountNumberInput) {
    console.error("입력 필드를 찾을 수 없습니다");
    return;
  }

  // 편집 모드로 전환
  bankNameInput.removeAttribute("readonly");
  accountHolderInput.removeAttribute("readonly");
  accountNumberInput.removeAttribute("readonly");

  bankNameInput.style.setProperty("background", "white", "important");
  accountHolderInput.style.setProperty("background", "white", "important");
  accountNumberInput.style.setProperty("background", "white", "important");

  if (editBtn) editBtn.style.display = "none";
  if (saveBtn) saveBtn.style.display = "block";

  console.log("편집 모드 활성화 완료");
}

function saveBankInfo() {
  const bankName = document.getElementById("bankName").value;
  const accountHolder = document.getElementById("accountHolder").value;
  const accountNumber = document.getElementById("accountNumber").value;

  if (!bankName || !accountHolder || !accountNumber) {
    alert("은행명, 예금주, 계좌번호를 모두 입력해주세요.");
    return;
  }

  const bankData = {
    bankName: bankName,
    accountHolder: accountHolder,
    accountNumber: accountNumber,
  };

  // 실제로는 서버에 전송해야 함
  console.log("계좌정보 저장:", bankData);
  alert("계좌정보가 저장되었습니다.");

  // 편집 모드 종료
  const bankNameInput = document.getElementById("bankName");
  const accountHolderInput = document.getElementById("accountHolder");
  const accountNumberInput = document.getElementById("accountNumber");
  const editBtn = document.getElementById("bankEditBtn");
  const saveBtn = document.getElementById("bankSaveBtn");

  bankNameInput.setAttribute("readonly", "readonly");
  accountHolderInput.setAttribute("readonly", "readonly");
  accountNumberInput.setAttribute("readonly", "readonly");

  bankNameInput.style.setProperty("background", "#f8fafc", "important");
  accountHolderInput.style.setProperty("background", "#f8fafc", "important");
  accountNumberInput.style.setProperty("background", "#f8fafc", "important");

  editBtn.style.display = "block";
  saveBtn.style.display = "none";
}

function closeUserInfoModal() {
  document.getElementById("userInfoModal").style.display = "none";
}

function toggleContactEdit() {
  console.log("toggleContactEdit 함수 호출됨");

  const inputs = ["contactName", "contactEmail", "contactPhone"];
  const editBtn = document.getElementById("contactEditBtn");
  const saveBtn = document.getElementById("contactSaveBtn");

  // 편집 모드로 전환
  inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
      input.removeAttribute("readonly");
      input.style.setProperty("background", "white", "important");
    }
  });

  if (editBtn) editBtn.style.display = "none";
  if (saveBtn) saveBtn.style.display = "block";

  console.log("담당자 정보 편집 모드 활성화 완료");
}

function saveContactInfo() {
  const formData = {
    name: document.getElementById("contactName").value,
    email: document.getElementById("contactEmail").value,
    phone: document.getElementById("contactPhone").value,
    doNotDisturb: document.getElementById("doNotDisturb").checked,
  };

  // 유효성 검사
  if (!formData.name || !formData.email || !formData.phone) {
    alert("성함, 이메일, 연락처는 필수 입력 항목입니다.");
    return;
  }

  // 실제로는 서버에 전송해야 함
  console.log("담당자 정보 저장:", formData);
  alert("담당자 정보가 저장되었습니다.");

  // 편집 모드 종료
  const inputs = ["contactName", "contactEmail", "contactPhone"];
  const editBtn = document.getElementById("contactEditBtn");
  const saveBtn = document.getElementById("contactSaveBtn");

  inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    if (input) {
      input.setAttribute("readonly", "readonly");
      input.style.setProperty("background", "#f8fafc", "important");
    }
  });

  if (editBtn) editBtn.style.display = "block";
  if (saveBtn) saveBtn.style.display = "none";
}

function initCustomerMyInfo() {
  console.log("initCustomerMyInfo 함수 호출됨!");

  // 체크박스 토글 기능
  const checkbox = document.getElementById("doNotDisturb");
  if (checkbox) {
    checkbox.addEventListener("change", function () {
      if (this.checked) {
        console.log("방해금지모드 활성화");
      } else {
        console.log("방해금지모드 비활성화");
      }
    });
  }

  // 폼 입력 필드 포커스 효과
  const inputs = document.querySelectorAll(".form-input, .tax-input");
  inputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.borderColor = "#3b82f6";
      this.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.1)";
    });

    input.addEventListener("blur", function () {
      this.style.borderColor = "#e2e8f0";
      this.style.boxShadow = "none";
    });
  });

  // 변경하기 버튼 클릭 이벤트
  const changeBtns = document.querySelectorAll(".btn-secondary");
  changeBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const label = this.parentElement.querySelector(".info-label").textContent;
      alert(`${label} 변경 기능은 준비 중입니다.`);
    });
  });

  // 사업자등록사본 버튼 클릭 이벤트
  const businessDocBtn = document.querySelector(".btn-primary");
  if (businessDocBtn) {
    businessDocBtn.addEventListener("click", function () {
      alert("사업자등록사본 다운로드 기능은 준비 중입니다.");
    });
  }
}

// 전역 노출
window.toggleTaxEdit = toggleTaxEdit;
window.saveTaxInfo = saveTaxInfo;
window.toggleBankEdit = toggleBankEdit;
window.saveBankInfo = saveBankInfo;
window.toggleContactEdit = toggleContactEdit;
window.saveContactInfo = saveContactInfo;
window.closeUserInfoModal = closeUserInfoModal;
window.initCustomerMyInfo = initCustomerMyInfo;
