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

  // 실제로는 서버에 전송해야 함
  console.log("세금계산서 정보 저장:", formData);
  alert("세금계산서 발급정보가 저장되었습니다.");
}

function closeUserInfoModal() {
  document.getElementById("userInfoModal").style.display = "none";
}

function initCustomerMyInfo() {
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

  // 저장 버튼 클릭 이벤트
  const saveBtn = document.querySelector(".save-btn");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      const formData = {
        name: document.querySelector(".contact-form input[type='text']").value,
        email: document.querySelector(".contact-form input[type='email']")
          .value,
        phone: document.querySelector(".contact-form input[type='tel']").value,
        doNotDisturb: document.getElementById("doNotDisturb").checked,
      };

      // 실제로는 서버에 전송해야 함
      console.log("담당자 정보 저장:", formData);
      alert("담당자 정보가 저장되었습니다.");
    });
  }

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
window.saveTaxInfo = saveTaxInfo;
window.closeUserInfoModal = closeUserInfoModal;
window.initCustomerMyInfo = initCustomerMyInfo;
